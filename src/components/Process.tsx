'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { processSteps } from '@/lib/data';
import { SectionHeading } from './ui/SectionHeading';

function StackedStepCard({
  step,
  index,
  total,
}: {
  step: (typeof processSteps)[number];
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0.45, 1], [1, index < total - 1 ? 0.93 : 1]);
  const opacity = useTransform(scrollYProgress, [0.5, 1], [1, index < total - 1 ? 0.55 : 1]);
  const ghostX = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <div
      ref={ref}
      className="sticky"
      style={{ top: `calc(5.5rem + ${index * 1.4}rem)` }}
    >
      <motion.div
        style={reduced ? undefined : { scale, opacity }}
        className="group relative overflow-hidden border border-line bg-[#0e0e0e] p-8 shadow-[0_30px_80px_-25px_rgba(0,0,0,0.9)] transition-colors duration-300 hover:border-accent sm:p-12"
      >
        {/* Parallax oversized ghost numeral */}
        <motion.span
          style={reduced ? undefined : { x: ghostX }}
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 -bottom-10 font-display text-[11rem] leading-none text-white/[0.045] transition-colors duration-500 group-hover:text-accent/20 sm:text-[18rem]"
        >
          {step.index}
        </motion.span>

        <div className="relative z-10 grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs tracking-[0.18em] text-accent">
              STEP {step.index} / 0{total}
            </span>
            <h3 className="mt-3 font-display text-[clamp(2.4rem,5vw,4.3rem)] leading-[0.9] text-text">
              {step.title}{' '}
              <span className="font-editorial text-[0.92em] text-accent">{step.accent}</span>
            </h3>
          </div>

          <p className="text-base leading-relaxed text-muted lg:col-span-5">{step.detail}</p>

          <div className="lg:col-span-2 lg:text-right">
            <span className="inline-block border border-line bg-bg px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-text uppercase">
              {step.deliverable}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function Process() {
  return (
    <section id="process" className="scroll-mt-14 border-b border-line bg-[#080808] py-28 sm:py-36">
      <div className="noir-container">
        <div className="mb-10 flex items-center justify-between border-b border-line pb-4 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
          <span>07 — PROCESS</span>
          <span>(07 / 11)</span>
        </div>

        <SectionHeading label="HOW I BUILD" lead="FROM IDEA TO" accent="rollout." />

        {/* Stacking scroll-linked cinema deck */}
        <div className="mt-14 space-y-12 pb-16 sm:space-y-16">
          {processSteps.map((step, idx) => (
            <StackedStepCard
              key={step.index}
              step={step}
              index={idx}
              total={processSteps.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
