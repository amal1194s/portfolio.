'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { stats } from '@/lib/data';

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();
  const [current, setCurrent] = useState(value);
  const ranRef = useRef(false);

  useEffect(() => {
    if (!inView || reduced || ranRef.current) return;
    ranRef.current = true;

    const duration = 1600;
    const startVal = value > 1000 ? value - 24 : 0;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      if (t >= 1) {
        setCurrent(value);
        return;
      }
      setCurrent(Math.round(startVal + (value - startVal) * eased));
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    // Hard safety net so stats ALWAYS settle cleanly on exact value
    const done = window.setTimeout(() => {
      cancelAnimationFrame(raf);
      setCurrent(value);
    }, duration + 80);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(done);
      setCurrent(value);
    };
  }, [inView, reduced, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {current}
      {suffix && <span className="text-accent">{suffix}</span>}
    </span>
  );
}

export function Stats() {
  return (
    <section className="border-b border-line bg-bg py-16 sm:py-20" aria-label="Honest project metrics">
      <div className="noir-container">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="border-l border-line pl-5 transition-colors hover:border-accent sm:pl-6"
            >
              <p className="font-display text-[clamp(3.2rem,6.8vw,5.6rem)] leading-none text-text">
                <AnimatedNumber value={item.value} suffix={item.suffix} />
              </p>
              <p className="mt-3 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
