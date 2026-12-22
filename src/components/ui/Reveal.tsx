'use client';

import { motion, useReducedMotion } from 'motion/react';
import { NOIR_EASE, VIEWPORT_ONCE } from '@/lib/motion';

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
        initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.35 }}
        whileInView={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.9, delay, ease: NOIR_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.72, delay, ease: NOIR_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
