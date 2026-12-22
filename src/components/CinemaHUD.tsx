'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

export function CinemaHUD() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  const [pct, setPct] = useState(0);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setPct(Math.round(Math.max(0, Math.min(1, v)) * 100));
    });
  }, [scrollYProgress]);

  if (reduced) return null;

  return (
    <>
      {/* Razor-thin signal-red film-reel progress bar across top */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[75] h-[2px] bg-accent shadow-[0_0_12px_rgba(225,6,0,0.85)]"
        aria-hidden="true"
      />

      {/* Subtle corner reel readout (desktop) */}
      <div
        className="pointer-events-none fixed right-5 bottom-5 z-[45] hidden items-center gap-2.5 border border-line bg-[#050505]/75 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-text/80 uppercase backdrop-blur-sm md:flex tabular-nums"
        aria-hidden="true"
      >
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
        <span>REEL</span>
        <span className="text-text">{String(pct).padStart(3, '0')}%</span>
      </div>
    </>
  );
}
