'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';

// Exact glyph set & easing from Framer NoirOverrides.tsx
const GLYPHS = '!<>-_\\/[]{}—=+*^?#01';
const EASE_NOIR = [0.76, 0, 0.24, 1] as const;

function DecodeLabel({ text, light }: { text: string; light?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const ranRef = useRef(false);

  useEffect(() => {
    if (!inView || reduced || ranRef.current) return;
    ranRef.current = true;

    const frames = 20;
    let frame = 0;
    const id = window.setInterval(() => {
      frame++;
      const reveal = Math.floor((text.length * frame) / frames);
      setDisplay(
        text
          .split('')
          .map((c, j) =>
            j < reveal || c === ' ' || c === '/' || c === '—'
              ? c
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          )
          .join('')
      );
      if (frame >= frames) {
        window.clearInterval(id);
        setDisplay(text);
      }
    }, 32);

    const safety = window.setTimeout(() => {
      window.clearInterval(id);
      setDisplay(text);
    }, 760);

    return () => {
      window.clearInterval(id);
      window.clearTimeout(safety);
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
  typewriter?: boolean;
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
  const inView = useInView(containerRef, { once: true, margin: '100px 0px 100px 0px' });
  const reduced = useReducedMotion();
  const light = tone === 'light';
  const [shown, setShown] = useState(false);
  const [typedCount, setTypedCount] = useState(999);
  const [showCaret, setShowCaret] = useState(false);
  const typedOnce = useRef(false);

  const fullText = [lead, accent, tail].filter(Boolean).join(' ');

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const check = () => {
      const r = el.getBoundingClientRect();
      if (r.top < (window.innerHeight || 800) * 1.05 && r.bottom > -100) {
        setShown(true);
        return true;
      }
      return false;
    };
    if (check() || inView) {
      setShown(true);
      return;
    }
    const onScroll = () => {
      if (check()) window.removeEventListener('scroll', onScroll);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [inView]);

  useEffect(() => {
    if (!shown || reduced || typedOnce.current) return;
    typedOnce.current = true;
    setTypedCount(0);
    setShowCaret(true);

    let ci = 0;
    let timer: number;
    const step = () => {
      ci++;
      setTypedCount(ci);
      if (ci >= fullText.length) {
        timer = window.setTimeout(() => setShowCaret(false), 1800);
        return;
      }
      timer = window.setTimeout(step, 34 + Math.random() * 28);
    };
    timer = window.setTimeout(step, 120);

    // Guarantee full reveal never gets stuck
    const safety = window.setTimeout(() => {
      window.clearTimeout(timer);
      setTypedCount(fullText.length);
      setShowCaret(false);
    }, 2800);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(safety);
    };
  }, [shown, reduced, fullText.length]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], [14, -14]);

  // Slice visible segments while preserving exact Anton + Instrument Serif italic styling
  const leadEnd = lead.length;
  const accentStart = accent ? leadEnd + 1 : leadEnd;
  const accentEnd = accent ? accentStart + accent.length : leadEnd;
  const tailStart = tail ? accentEnd + 1 : accentEnd;

  const visLead = lead.slice(0, Math.min(typedCount, leadEnd));
  const visAccent =
    accent && typedCount > accentStart ? accent.slice(0, Math.min(typedCount - accentStart, accent.length)) : '';
  const visTail =
    tail && typedCount > tailStart ? tail.slice(0, Math.min(typedCount - tailStart, tail.length)) : '';

  const caretEl = showCaret && !reduced && (
    <span
      className="nc-caret ml-1 inline-block h-[0.82em] w-[0.07em] bg-accent align-[-0.06em]"
      aria-hidden="true"
    />
  );

  return (
    <div ref={containerRef} className={className}>
      <DecodeLabel text={label} light={light} />

      <motion.h2
        style={reduced ? undefined : { y: yParallax }}
        initial={reduced ? undefined : { opacity: 0, y: 24 }}
        animate={reduced ? undefined : shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.85, ease: EASE_NOIR }}
        className={`mt-4 min-h-[1em] font-display text-[clamp(3rem,8vw,6.8rem)] leading-[0.88] ${
          light ? 'text-[#050505]' : 'text-text'
        }`}
      >
        <span>{reduced ? lead : visLead}</span>
        {accent && (reduced || visAccent) && (
          <>
            {' '}
            <span
              className={`font-editorial text-[0.95em] ${
                accentRed ? 'text-accent' : light ? 'text-[#050505]' : 'text-text'
              }`}
            >
              {reduced ? accent : visAccent}
            </span>
          </>
        )}
        {tail && (reduced || visTail) && <span> {reduced ? tail : visTail}</span>}
        {caretEl}
      </motion.h2>
    </div>
  );
}
