'use client';

import { motion, useReducedMotion } from 'motion/react';
import { VIEWPORT_ONCE } from '@/lib/motion';

// Exact Framer NoirOverrides EASE
const EASE_NOIR = [0.76, 0, 0.24, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  shutter?: boolean;
}

export function Reveal({ children, className = '', delay = 0, shutter = false }: RevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  if (shutter) {
    // Matches Framer's withClipReveal: bottom->top wipe + slow 1.6s zoom-out (1.25 -> 1)
    return (
      <motion.div
        initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.25 }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.6, delay, ease: EASE_NOIR }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 36, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.9, delay, ease: EASE_NOIR }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
