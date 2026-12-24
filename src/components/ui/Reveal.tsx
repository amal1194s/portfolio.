'use client';

import { motion, useReducedMotion } from 'motion/react';
import { VIEWPORT_ONCE } from '@/lib/motion';

const CINEMA_EASE = [0.16, 1, 0.3, 1] as const;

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
    return (
      <motion.div
        initial={{ clipPath: 'inset(0 0 100% 0)', scale: 1.06, opacity: 0.4 }}
        whileInView={{ clipPath: 'inset(0 0 0% 0)', scale: 1, opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.95, delay, ease: CINEMA_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.85, delay, ease: CINEMA_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
