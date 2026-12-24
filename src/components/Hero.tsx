'use client';

import { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profile, siteMeta } from '@/lib/data';
import { useLiveClock } from '@/hooks/useLiveClock';
import { MagneticButton } from './ui/MagneticButton';

const NoirWebGLHero = dynamic(() => import('./NoirWebGLHero'), {
  ssr: false,
  loading: () => null,
});

// Exact curves observed in Framer Noir Cinematic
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
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#050505] pt-[70px] pb-7"
    >
      {/* Full-bleed red liquid wave photo with BOTH mouse parallax + scroll parallax + 14s mirror drift */}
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

      {/* Reactive WebGL liquid ripple light veil */}
      <NoirWebGLHero />

      {/* Cinema shade + vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-[#050505]/72 via-[#050505]/22 to-[#050505]/94"
        aria-hidden="true"
      />
      <div
        className="noir-spot pointer-events-none absolute inset-0 z-[3] opacity-65"
        aria-hidden="true"
      />

      <div className="noir-container relative z-10 flex flex-1 flex-col justify-between">
        {/* Top Row: drops in from y:-20 */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: -20 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: CINEMA_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 py-4 font-mono text-[11px] tracking-[0.16em] uppercase"
        >
          <span className="text-text/75">{profile.eyebrow}</span>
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

        {/* Center Monumental Title with continuous gentle 5s float + gradient shimmer + blur-on-scroll */}
        <motion.div
          style={reduced ? undefined : { y: titleY, scale: titleScale, opacity: titleOpacity, filter: titleFilter }}
          className="my-auto py-8 text-center sm:py-12 will-change-transform"
        >
          <motion.div
            animate={reduced ? undefined : { y: [0, -6, 0] }}
            transition={reduced ? undefined : { duration: 5, repeat: Infinity, ease: MIRROR_EASE }}
          >
            <motion.p
              initial={reduced ? undefined : { opacity: 0, y: 30, filter: 'blur(10px)' }}
              animate={reduced ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1, delay: 0.2, ease: CINEMA_EASE }}
              className="mb-4 font-sans text-[clamp(1.1rem,2.7vw,2.2rem)] font-light tracking-[0.06em] uppercase"
            >
              <span className="noir-grad font-medium">FULL-STACK</span>{' '}
              <span className="font-editorial text-[1.24em] tracking-normal text-accent">
                developer
              </span>{' '}
              <span className="text-text/55">&amp;</span>{' '}
              <span className="text-text">AI</span>{' '}
              <span className="font-editorial text-[1.24em] tracking-normal text-text">
                engineer
              </span>
            </motion.p>
          </motion.div>

          <div className="overflow-hidden py-2">
            <motion.h1
              initial={reduced ? undefined : { y: '108%', filter: 'blur(12px)' }}
              animate={reduced ? undefined : { y: '0%', filter: 'blur(0px)' }}
              transition={{ duration: 1.05, delay: 0.28, ease: CINEMA_EASE }}
              className="font-display text-[clamp(4.4rem,16.5vw,15rem)] leading-[0.82] tracking-[-0.02em] text-text drop-shadow-[0_18px_52px_rgba(0,0,0,0.72)]"
            >
              AMAL
              <span className="text-accent">.</span>
            </motion.h1>
          </div>

          <motion.p
            initial={reduced ? undefined : { opacity: 0, y: 20, filter: 'blur(8px)' }}
            animate={reduced ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: 0.42, ease: CINEMA_EASE }}
            className="mt-1 font-display text-[clamp(1.9rem,5.4vw,4.8rem)] leading-[0.9] tracking-[0.03em] text-text/90"
          >
            KRISHNA <span className="font-editorial text-[0.92em] text-accent">a s</span>
          </motion.p>

          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 22 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.54, ease: CINEMA_EASE }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
          >
            <MagneticButton
              href="/#work"
              className="inline-flex items-center gap-2.5 bg-accent px-6 py-3.5 font-mono text-xs font-medium tracking-[0.16em] text-text uppercase shadow-[0_12px_32px_rgba(225,6,0,0.38)] transition hover:bg-[#ff1b15]"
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

        {/* Bottom Row with Framer's animated Scroll text + dropping red Runner line */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 20 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: CINEMA_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 font-mono text-[11px] tracking-[0.14em] text-text/75 uppercase"
        >
          <span className="max-w-md truncate sm:max-w-none">{profile.intro}</span>
          <div className="flex shrink-0 items-center gap-6">
            <a href="#work" className="inline-flex items-center gap-3 text-text transition hover:text-accent">
              <motion.span
                animate={reduced ? undefined : { y: [0, 4, 0] }}
                transition={reduced ? undefined : { duration: 1.4, repeat: Infinity, ease: MIRROR_EASE }}
              >
                Scroll
              </motion.span>
              <span className="relative h-7 w-px overflow-hidden bg-white/20" aria-hidden="true">
                <motion.span
                  animate={reduced ? undefined : { y: [-28, 36] }}
                  transition={reduced ? undefined : { duration: 1.6, repeat: Infinity, ease: MIRROR_EASE }}
                  className="absolute inset-x-0 top-0 h-4 bg-accent"
                />
              </span>
            </a>
            <span className="hidden md:inline">B.E. 2024–2028 — ©{siteMeta.year}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
