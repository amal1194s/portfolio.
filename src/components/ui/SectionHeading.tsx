'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { VIEWPORT_ONCE } from '@/lib/motion';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

function DecodeLabel({ text, light }: { text: string; light?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const ranRef = useRef(false);

  useEffect(() => {
    if (!inView || reduced || ranRef.current) {
      return;
    }
    ranRef.current = true;

    const duration = 520;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      if (progress >= 1) {
        setDisplay(text);
        return;
      }
      const resolved = Math.floor(progress * text.length);
      let next = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === ' ' || ch === '/' || ch === '—' || ch === '·' || ch === '(' || ch === ')') {
          next += ch;
        } else if (i < resolved) {
          next += ch;
        } else {
          next += SCRAMBLE_CHARS[(i * 7 + Math.floor(now / 40)) % SCRAMBLE_CHARS.length];
        }
      }
      setDisplay(next);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    // Hard safety net so text NEVER freezes mid-scramble on fast scrolls
    const doneTimer = window.setTimeout(() => {
      cancelAnimationFrame(raf);
      setDisplay(text);
    }, duration + 80);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(doneTimer);
      setDisplay(text);
    };
  }, [inView, reduced, text]);

  return (
    <span
      ref={ref}
      className={`inline-flex items-center font-mono text-[11px] tracking-[0.18em] uppercase ${
        light ? 'text-paper-muted' : 'text-muted'
      }`}
    >
      <span className="mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
      {display}
    </span>
  );
}

interface SectionHeadingProps {
  label: string;
  lead: string;
  accent?: string;
  tail?: string;
  tone?: 'dark' | 'light';
  accentRed?: boolean;
  className?: string;
}

export function SectionHeading({
  label,
  lead,
  accent,
  tail,
  tone = 'dark',
  accentRed = true,
  className = '',
}: SectionHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const light = tone === 'light';

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], [14, -14]);

  return (
    <div ref={containerRef} className={className}>
      <DecodeLabel text={label} light={light} />

      <motion.h2
        style={reduced ? undefined : { y: yParallax }}
        initial={reduced ? undefined : { opacity: 0, y: 28, filter: 'blur(10px)' }}
        whileInView={reduced ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className={`mt-4 font-display text-[clamp(3rem,8vw,6.8rem)] leading-[0.88] ${
          light ? 'text-[#050505]' : 'text-text'
        }`}
      >
        <span>{lead}</span>
        {accent && (
          <>
            {' '}
            <span
              className={`font-editorial text-[0.95em] ${
                accentRed ? 'text-accent' : light ? 'text-[#050505]' : 'text-text'
              }`}
            >
              {accent}
            </span>
          </>
        )}
        {tail && <span> {tail}</span>}
      </motion.h2>
    </div>
  );
}
