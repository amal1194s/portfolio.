'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

export function CinemaHUD() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  // Exact Framer ScrollProgress spring physics: stiffness 220, damping 40, mass 0.3
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.3 });
  const [pct, setPct] = useState(0);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setPct(Math.round(Math.max(0, Math.min(1, v)) * 100));
    });
  }, [scrollYProgress]);

  if (reduced) return null;

  return (
    <>
      {/* Top signal-red progress bar */}
      <motion.div
        style={{ scaleX: progress, transformOrigin: '0% 50%' }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[75] h-[2px] bg-accent shadow-[0_0_12px_rgba(225,6,0,0.9)]"
        aria-hidden="true"
      />

      {/* Signature Framer vertical glowing scroll line on right edge */}
      <div
        className="pointer-events-none fixed top-1/2 right-3 z-[45] hidden h-40 w-[2px] -translate-y-1/2 overflow-hidden bg-white/[0.08] md:block"
        aria-hidden="true"
      >
        <motion.div
          style={{ scaleY: progress, transformOrigin: '50% 0%' }}
          className="h-full w-full bg-accent shadow-[0_0_12px_rgba(225,6,0,0.95)]"
        />
      </div>

      {/* Subtle corner reel readout */}
      <div
        className="pointer-events-none fixed right-5 bottom-5 z-[45] hidden items-center gap-2.5 border border-line bg-[#050505]/75 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-text/80 uppercase backdrop-blur-sm md:flex tabular-nums"
        aria-hidden="true"
      >
        <motion.span
          animate={{ opacity: [1, 0.2, 1] }}
          transition={{ duration: 1, repeat: Infinity, ease: [0.45, 0, 0.55, 1] }}
          className="h-1.5 w-1.5 rounded-full bg-accent"
        />
        <span>REEL</span>
        <span className="text-text">{String(pct).padStart(3, '0')}%</span>
      </div>
    </>
  );
}
