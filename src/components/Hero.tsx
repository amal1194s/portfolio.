'use client';

import { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { profile, siteMeta } from '@/lib/data';
import { useLiveClock } from '@/hooks/useLiveClock';

const NoirWebGLHero = dynamic(() => import('./NoirWebGLHero'), {
  ssr: false,
  loading: () => null,
});

const CINEMA_EASE = [0.16, 1, 0.3, 1] as const;
const MIRROR_EASE = [0.45, 0, 0.55, 1] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const clock = useLiveClock(profile.timezone);
  const [spot, setSpot] = useState({ x: '50%', y: '48%' });

  // Live mouse parallax (matches Framer's withMouseParallax)
  const rawMx = useMotionValue(0);
  const rawMy = useMotionValue(0);
  const mouseX = useSpring(rawMx, { stiffness: 120, damping: 24, mass: 0.6 });
  const mouseY = useSpring(rawMy, { stiffness: 120, damping: 24, mass: 0.6 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const titleBlurVal = useTransform(scrollYProgress, [0, 1], [0, 6]);
  const titleFilter = useMotionTemplate`blur(${titleBlurVal}px)`;
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setSpot({ x: `${nx * 100}%`, y: `${ny * 100}%` });
    rawMx.set((nx - 0.5) * -32);
    rawMy.set((ny - 0.5) * -22);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMouseMove}
      style={{ '--mx': spot.x, '--my': spot.y } as React.CSSProperties}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#050505] pt-[74px] pb-8"
    >
      {/* Full-bleed red liquid wave photo with mouse parallax + scroll parallax + 14s mirror drift */}
      <motion.div
        style={reduced ? undefined : { y: bgParallaxY, x: mouseX }}
        className="pointer-events-none absolute -inset-[10%] will-change-transform"
        aria-hidden="true"
      >
        <motion.div style={reduced ? undefined : { y: mouseY }} className="h-full w-full">
          <motion.div
            animate={
              reduced
                ? undefined
                : {
                    x: [0, -30, 0],
                    y: [0, 18, 0],
                    scale: [1.06, 1.2, 1.06],
                    rotate: [0, 2.5, 0],
                  }
            }
            transition={
              reduced ? undefined : { duration: 14, repeat: Infinity, ease: MIRROR_EASE }
            }
            className="h-full w-full will-change-transform"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.heroImage}
              alt=""
              className="h-full w-full object-cover object-center opacity-90 saturate-110"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Reactive WebGL liquid crimson ripple light veil */}
      <NoirWebGLHero />

      {/* Cinema shade + vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-[#050505]/70 via-[#050505]/25 to-[#050505]/92"
        aria-hidden="true"
      />
      <div
        className="noir-spot pointer-events-none absolute inset-0 z-[3] opacity-65"
        aria-hidden="true"
      />

      {/* Exact Framer Noir Cover vertical flex: Top Row / Left-Aligned Monumental Title / Bottom Row */}
      <div className="noir-container relative z-10 flex flex-1 flex-col justify-between">
        {/* Top Row */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: -20 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.12, ease: CINEMA_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 py-4 font-mono text-[11px] tracking-[0.16em] uppercase"
        >
          <span className="text-text/80">{profile.eyebrow}</span>
          <span className="text-text tabular-nums">
            {profile.cityLabel} — <span className="text-accent">{clock}</span>
          </span>
          <span className="hidden items-center gap-2 text-text sm:inline-flex">
            <motion.span
              animate={reduced ? undefined : { opacity: [1, 0.2, 1] }}
              transition={reduced ? undefined : { duration: 1, repeat: Infinity, ease: MIRROR_EASE }}
              className="h-1.5 w-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            REC — LIVE SIGNAL
          </span>
        </motion.div>

        {/* Left-Aligned Monumental Title Block (exact Framer Cover composition) */}
        <motion.div
          style={
            reduced
              ? undefined
              : { y: titleY, scale: titleScale, opacity: titleOpacity, filter: titleFilter, transformOrigin: '0% 50%' }
          }
          className="mt-auto mb-10 max-w-6xl will-change-transform sm:mb-14"
        >
          <motion.div
            animate={reduced ? undefined : { y: [0, -6, 0] }}
            transition={reduced ? undefined : { duration: 5, repeat: Infinity, ease: MIRROR_EASE }}
          >
            <motion.h1
              initial={reduced ? undefined : { opacity: 0, y: 30, filter: 'blur(10px)' }}
              animate={reduced ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1, delay: 0.22, ease: CINEMA_EASE }}
              className="font-display text-[clamp(3.3rem,10.5vw,9.6rem)] leading-[0.86] tracking-[-0.02em] text-text drop-shadow-[0_14px_42px_rgba(0,0,0,0.65)]"
            >
              <span className="noir-grad">FULL-STACK</span>{' '}
              <span className="font-editorial text-[0.98em] text-accent">developer</span>
              <br />
              <span className="text-text/95">&amp; AI ENGINEER</span>
            </motion.h1>
          </motion.div>
        </motion.div>

        {/* Bottom Row (align: end, justify: space-between — exact Framer Cover rhythm) */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 20 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: CINEMA_EASE }}
          className="flex flex-col items-start justify-between gap-6 border-t border-white/15 pt-5 sm:flex-row sm:items-end"
        >
          <p className="max-w-md text-[14px] leading-relaxed text-text/80 sm:text-[15px]">
            {profile.intro}
          </p>

          <a
            href="#work"
            className="inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-text uppercase transition hover:text-accent"
          >
            <motion.span
              animate={reduced ? undefined : { y: [0, 4, 0] }}
              transition={reduced ? undefined : { duration: 1.4, repeat: Infinity, ease: MIRROR_EASE }}
            >
              Scroll
            </motion.span>
            <span className="relative h-9 w-px overflow-hidden bg-white/25" aria-hidden="true">
              <motion.span
                animate={reduced ? undefined : { y: [-36, 42] }}
                transition={reduced ? undefined : { duration: 1.6, repeat: Infinity, ease: MIRROR_EASE }}
                className="absolute inset-x-0 top-0 h-5 bg-accent"
              />
            </span>
          </a>

          <span className="font-mono text-[11px] tracking-[0.14em] text-text/75 uppercase tabular-nums">
            B.E. {profile.period} — ©{siteMeta.year}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
