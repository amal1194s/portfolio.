'use client';

import { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profile, siteMeta } from '@/lib/data';
import { NOIR_EASE } from '@/lib/motion';
import { useLiveClock } from '@/hooks/useLiveClock';
import { MagneticButton } from './ui/MagneticButton';

const NoirWebGLHero = dynamic(() => import('./NoirWebGLHero'), {
  ssr: false,
  loading: () => null,
});

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const clock = useLiveClock(profile.timezone);
  const [spot, setSpot] = useState({ x: '62%', y: '44%' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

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
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#050505] pt-[74px] pb-8"
    >
      {/* Full-bleed animated red liquid wave background */}
      <motion.div
        style={reduced ? undefined : { scale: bgScale }}
        animate={
          reduced
            ? undefined
            : {
                x: [-22, 22, -22],
                y: [-14, 14, -14],
                scale: [1.12, 1.22, 1.12],
                rotate: [-1.8, 1.8, -1.8],
              }
        }
        transition={
          reduced
            ? undefined
            : { duration: 14, repeat: Infinity, ease: 'easeInOut' }
        }
        className="pointer-events-none absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={profile.heroImage}
          alt=""
          className="h-full w-full object-cover object-center opacity-80"
        />
      </motion.div>

      {/* Real-time Three.js GLSL gravitational lens + 3D orbital scene */}
      <NoirWebGLHero />
      <div className="noir-spot pointer-events-none absolute inset-0 opacity-85" aria-hidden="true" />
      <div className="hero-vignette pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="noir-container relative z-10 flex flex-1 flex-col justify-between">
        {/* Top Cover HUD: Eyebrow | Live Clock | REC — LIVE SIGNAL */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line py-4 font-mono text-[11px] tracking-[0.16em] uppercase">
          <span className="text-muted">{profile.eyebrow}</span>
          <span className="text-text tabular-nums">
            {profile.cityLabel} — <span className="text-accent">{clock}</span>
          </span>
          <span className="hidden items-center gap-2 text-text sm:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" />
            REC — LIVE SIGNAL
          </span>
        </div>

        {/* Center Monumental Typography */}
        <motion.div
          style={reduced ? undefined : { y: titleY }}
          className="my-auto py-10 sm:py-12"
        >
          <motion.p
            initial={reduced ? undefined : { opacity: 0, y: 14 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: NOIR_EASE }}
            className="mb-3 font-sans text-[clamp(1.25rem,3vw,2.35rem)] font-light tracking-[-0.02em] text-text/90"
          >
            FULL-STACK{' '}
            <span className="font-editorial text-[1.12em] text-accent">developer</span>{' '}
            <span className="text-muted">&amp;</span> AI{' '}
            <span className="font-editorial text-[1.12em] text-text">engineer</span>
          </motion.p>

          <div className="overflow-hidden py-1">
            <motion.h1
              initial={reduced ? undefined : { y: '108%' }}
              animate={reduced ? undefined : { y: '0%' }}
              transition={{ duration: 0.88, delay: 0.16, ease: NOIR_EASE }}
              className="font-display text-[clamp(4.2rem,14.5vw,13.5rem)] leading-[0.84] text-text"
            >
              {profile.name}
              <span className="text-accent">.</span>
              <span className="block text-[clamp(2.4rem,6.5vw,6.2rem)] leading-[0.9] text-text/90">
                KRISHNA <span className="font-editorial text-[0.9em] text-accent">a s</span>
              </span>
            </motion.h1>
          </div>

          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 18 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: NOIR_EASE }}
            className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end"
          >
            <p className="max-w-lg text-[15px] leading-relaxed text-text/80 sm:text-base lg:col-span-6">
              {profile.intro}
            </p>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-6 lg:justify-end">
              <MagneticButton
                href="/#work"
                className="inline-flex items-center gap-2.5 bg-accent px-6 py-3.5 font-mono text-xs font-medium tracking-[0.14em] text-text uppercase transition hover:bg-[#ff1b15]"
              >
                Selected Works
                <ArrowDown className="h-3.5 w-3.5" />
              </MagneticButton>
              <MagneticButton
                href="/#contact"
                className="inline-flex items-center gap-2.5 border border-line bg-[#050505]/70 px-6 py-3.5 font-mono text-xs font-medium tracking-[0.14em] text-text uppercase backdrop-blur-sm transition hover:border-text"
              >
                Start a Talk
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Cover Rail */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4 font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
          <span>
            {profile.degree} — {profile.college}
          </span>
          <div className="flex items-center gap-6">
            <a href="#work" className="inline-flex items-center gap-1.5 text-text transition hover:text-accent">
              Scroll <ArrowDown className="h-3 w-3" />
            </a>
            <span className="hidden sm:inline">EST. 2024 — ©{siteMeta.year}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
