'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { recognitions } from '@/lib/data';
import { Reveal } from './ui/Reveal';

function BigCount({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();
  const [val, setVal] = useState(target);
  const ranRef = useRef(false);

  useEffect(() => {
    if (!inView || reduced || ranRef.current) return;
    ranRef.current = true;
    const duration = 900;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      if (p >= 1) {
        setVal(target);
        return;
      }
      setVal(Math.round((1 - Math.pow(1 - p, 3)) * target));
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    const done = window.setTimeout(() => {
      cancelAnimationFrame(raf);
      setVal(target);
    }, duration + 80);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(done);
      setVal(target);
    };
  }, [inView, reduced, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {val}
    </span>
  );
}

export function Recognition() {
  return (
    <section className="border-b border-line bg-bg py-28 sm:py-36">
      <div className="noir-container">
        <div className="mb-12 flex items-center justify-between border-b border-line pb-4 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
          <span>09 — RECOGNITION &amp; CERTIFICATIONS</span>
          <span>(09 / 11)</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Giant editorial numeral */}
          <div className="lg:col-span-4">
            <p className="font-display text-[clamp(8.5rem,20vw,16rem)] leading-[0.82] text-text">
              <BigCount target={10} />
              <span className="text-accent">.</span>
            </p>
            <p className="mt-4 max-w-xs font-mono text-[11px] leading-relaxed tracking-[0.16em] text-muted uppercase">
              Verified certifications, programs &amp; virtual internships (1 NVIDIA + 1 Deloitte +
              1 ServiceNow + 5 Databricks + 2 IBM).
            </p>
          </div>

          {/* Sleek rows */}
          <div className="border-t border-line lg:col-span-8">
            {recognitions.map((row, idx) => (
              <Reveal key={row.index} delay={idx * 0.05}>
                <div className="group grid gap-3 border-b border-line py-7 transition-colors hover:bg-surface/70 sm:grid-cols-12 sm:items-center sm:px-4">
                  <div className="flex items-baseline gap-4 sm:col-span-4">
                    <span className="font-mono text-[11px] text-accent">{row.index}</span>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-text uppercase">
                      {row.issuer}
                    </span>
                  </div>

                  <div className="sm:col-span-6">
                    <h3 className="font-display text-2xl leading-tight text-text transition-colors group-hover:text-accent">
                      {row.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{row.detail}</p>
                  </div>

                  <div className="flex items-baseline justify-between font-mono text-xs sm:col-span-2 sm:flex-col sm:items-end sm:gap-1">
                    <span className="text-accent">×{row.count}</span>
                    <span className="text-muted tabular-nums">{row.year}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
