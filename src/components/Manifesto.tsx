'use client';

import { useRef } from 'react';
import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SectionHeading } from './ui/SectionHeading';

interface WordSpec {
  text: string;
  style?: 'red' | 'ink-italic';
}

const MANIFESTO_WORDS: WordSpec[] = [
  { text: 'I' },
  { text: 'LEARN' },
  { text: 'BEST' },
  { text: 'BY' },
  { text: 'BUILDING' },
  { text: 'real', style: 'red' },
  { text: 'things', style: 'red' },
  { text: '—' },
  { text: 'NOT' },
  { text: 'JUST' },
  { text: 'STUDYING' },
  { text: 'THEORY.' },
  { text: 'FROM' },
  { text: 'multi-agent', style: 'red' },
  { text: 'APIS' },
  { text: 'TO' },
  { text: 'LOCAL-FIRST' },
  { text: 'LEDGERS,' },
  { text: 'EVERY' },
  { text: 'SYSTEM' },
  { text: 'TEACHES' },
  { text: 'ME' },
  { text: 'how', style: 'ink-italic' },
  { text: 'software', style: 'ink-italic' },
  { text: 'survives', style: 'ink-italic' },
  { text: 'THE' },
  { text: 'REAL' },
  { text: 'WORLD.' },
];

function ScrollLitWord({
  word,
  index,
  total,
  progress,
}: {
  word: WordSpec;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = Math.min(1, start + 1.6 / total);
  const opacity = useTransform(progress, [start, end], [0.16, 1]);
  const y = useTransform(progress, [start, end], [8, 0]);

  const cls =
    word.style === 'red'
      ? 'font-editorial text-[0.98em] text-accent'
      : word.style === 'ink-italic'
        ? 'font-editorial text-[0.98em] text-[#050505]'
        : 'text-[#050505]';

  return (
    <motion.span style={{ opacity, y }} className={`mr-[0.22em] inline-block ${cls}`}>
      {word.text}
    </motion.span>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.45'],
  });

  return (
    <section className="border-b border-paper-line bg-paper py-28 text-[#050505] sm:py-36">
      <div className="noir-container">
        <div className="mb-12 flex items-center justify-between border-b border-paper-line pb-4 font-mono text-[11px] tracking-[0.18em] text-paper-muted uppercase">
          <span>01 — MANIFESTO</span>
          <span>(01 / 11)</span>
        </div>

        <div ref={ref}>
          <p className="max-w-6xl font-display text-[clamp(2.5rem,6.6vw,5.8rem)] leading-[0.98] tracking-[-0.02em] text-[#050505]">
            {reduced
              ? MANIFESTO_WORDS.map((w, i) => (
                  <span
                    key={i}
                    className={`mr-[0.22em] inline-block ${
                      w.style === 'red'
                        ? 'font-editorial text-[0.98em] text-accent'
                        : w.style === 'ink-italic'
                          ? 'font-editorial text-[0.98em] text-[#050505]'
                          : 'text-[#050505]'
                    }`}
                  >
                    {w.text}
                  </span>
                ))
              : MANIFESTO_WORDS.map((w, i) => (
                  <ScrollLitWord
                    key={`${w.text}-${i}`}
                    word={w}
                    index={i}
                    total={MANIFESTO_WORDS.length}
                    progress={scrollYProgress}
                  />
                ))}
          </p>
        </div>

        <div className="mt-14 grid gap-6 border-t border-paper-line pt-8 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-paper-muted uppercase">
              Principle 01
            </p>
            <p className="mt-2 text-sm font-medium text-[#050505]">
              Measure memory, recall, and latency — never guess.
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-paper-muted uppercase">
              Principle 02
            </p>
            <p className="mt-2 text-sm font-medium text-[#050505]">
              Design clean APIs and testable logic before polish.
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-paper-muted uppercase">
              Principle 03
            </p>
            <p className="mt-2 text-sm font-medium text-[#050505]">
              Ship for actual users and fix what rollout reveals.
            </p>
          </div>
        </div>

        <SectionHeading
          label="END MANIFESTO"
          lead="NO HYPE."
          accent="no noise."
          tone="light"
          className="mt-16"
        />
      </div>
    </section>
  );
}
