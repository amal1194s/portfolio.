'use client';

import { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profile, siteMeta } from '@/lib/data';
import { useLiveClock } from '@/hooks/useLiveClock';
import { MagneticButton } from './ui/MagneticButton';

const NoirWebGLHero = dynamic(() => import('./NoirWebGLHero'), {
  ssr: false,
  loading: () => null,
});

const CINEMA_EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const clock = useLiveClock(profile.timezone);
  const [spot, setSpot] = useState({ x: '50%', y: '48%' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.12]);
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setSpot({
      x: `${((e.clientX - rect.left) / rect.width) * 100}%`,
      y: `${((e.clientY - rect.top) / rect.height) * 100}%`,
    });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMouseMove}
      style={{ '--mx': spot.x, '--my': spot.y } as React.CSSProperties}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#050505] pt-[70px] pb-7"
    >
      {/* Full-bleed red liquid wave photography with continuous Ken-Burns drift + scroll parallax */}
      <motion.div
        style={reduced ? undefined : { y: bgParallaxY }}
        className="pointer-events-none absolute -inset-[8%] will-change-transform"
        aria-hidden="true"
      >
        <motion.div
          animate={
            reduced
              ? undefined
              : {
                  x: [-34, 34, -34],
                  y: [-22, 22, -22],
                  scale: [1.08, 1.2, 1.08],
                  rotate: [-2.4, 2.4, -2.4],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 16, repeat: Infinity, ease: 'easeInOut' }
          }
          className="h-full w-full will-change-transform"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.heroImage}
            alt=""
            className="h-full w-full object-cover object-center opacity-88 saturate-110"
          />
        </motion.div>
      </motion.div>

      {/* Reactive WebGL liquid ripple light veil */}
      <NoirWebGLHero />

      {/* Subtle architectural dark shade + vignette so text pops like cinema */}
      <div
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-[#050505]/70 via-[#050505]/25 to-[#050505]/92"
        aria-hidden="true"
      />
      <div
        className="noir-spot pointer-events-none absolute inset-0 z-[3] opacity-65"
        aria-hidden="true"
      />

      <div className="noir-container relative z-10 flex flex-1 flex-col justify-between">
        {/* Top Cover HUD */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: -12 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: CINEMA_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 py-4 font-mono text-[11px] tracking-[0.16em] uppercase"
        >
          <span className="text-text/75">{profile.eyebrow}</span>
          <span className="text-text tabular-nums">
            {profile.cityLabel} — <span className="text-accent">{clock}</span>
          </span>
          <span className="hidden items-center gap-2 text-text sm:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" />
            REC — LIVE SIGNAL
          </span>
        </motion.div>

        {/* Center Monumental Framer-style Typography Lockup */}
        <motion.div
          style={reduced ? undefined : { y: titleY, scale: titleScale, opacity: titleOpacity }}
          className="my-auto py-8 text-center sm:py-12 will-change-transform"
        >
          <motion.p
            initial={reduced ? undefined : { opacity: 0, y: 20, filter: 'blur(10px)' }}
            animate={reduced ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: 0.14, ease: CINEMA_EASE }}
            className="mb-4 font-sans text-[clamp(1.1rem,2.6vw,2.15rem)] font-light tracking-[0.06em] text-text/95 uppercase"
          >
            FULL-STACK{' '}
            <span className="font-editorial text-[1.22em] tracking-normal text-accent">
              developer
            </span>{' '}
            <span className="text-text/55">&amp;</span> AI{' '}
            <span className="font-editorial text-[1.22em] tracking-normal text-text">
              engineer
            </span>
          </motion.p>

          <div className="overflow-hidden py-2">
            <motion.h1
              initial={reduced ? undefined : { y: '108%', filter: 'blur(12px)' }}
              animate={reduced ? undefined : { y: '0%', filter: 'blur(0px)' }}
              transition={{ duration: 1.05, delay: 0.22, ease: CINEMA_EASE }}
              className="font-display text-[clamp(4.4rem,16.2vw,14.8rem)] leading-[0.82] tracking-[-0.02em] text-text drop-shadow-[0_18px_48px_rgba(0,0,0,0.65)]"
            >
              AMAL
              <span className="text-accent">.</span>
            </motion.h1>
          </div>

          <motion.p
            initial={reduced ? undefined : { opacity: 0, y: 18, filter: 'blur(8px)' }}
            animate={reduced ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: 0.36, ease: CINEMA_EASE }}
            className="mt-1 font-display text-[clamp(1.9rem,5.4vw,4.8rem)] leading-[0.9] tracking-[0.03em] text-text/90"
          >
            KRISHNA <span className="font-editorial text-[0.92em] text-accent">a s</span>
          </motion.p>

          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.48, ease: CINEMA_EASE }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
          >
            <MagneticButton
              href="/#work"
              className="inline-flex items-center gap-2.5 bg-accent px-6 py-3.5 font-mono text-xs font-medium tracking-[0.16em] text-text uppercase shadow-[0_12px_32px_rgba(225,6,0,0.35)] transition hover:bg-[#ff1b15]"
            >
              Selected Works
              <ArrowDown className="h-3.5 w-3.5" />
            </MagneticButton>
            <MagneticButton
              href="/#contact"
              className="inline-flex items-center gap-2.5 border border-white/25 bg-[#050505]/55 px-6 py-3.5 font-mono text-xs font-medium tracking-[0.16em] text-text uppercase backdrop-blur-md transition hover:border-text hover:bg-[#050505]/80"
            >
              Get in Touch
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Bottom Cover Rail */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 14 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.56, ease: CINEMA_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 font-mono text-[11px] tracking-[0.14em] text-text/75 uppercase"
        >
          <span className="max-w-md truncate sm:max-w-none">{profile.intro}</span>
          <div className="flex shrink-0 items-center gap-6">
            <a href="#work" className="inline-flex items-center gap-1.5 text-text transition hover:text-accent">
              Scroll <ArrowDown className="h-3 w-3 animate-bounce" />
            </a>
            <span className="hidden md:inline">B.E. 2024–2028 — ©{siteMeta.year}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
