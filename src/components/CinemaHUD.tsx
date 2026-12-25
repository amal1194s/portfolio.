'use client';

import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

export function CinemaHUD() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  // Exact Framer ScrollProgress spring physics: stiffness 220, damping 40, mass 0.3
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.3 });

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
    </>
  );
}
