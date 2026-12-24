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
    // Bottom->top wipe + slow 1.6s zoom-out (1.25 -> 1); amount: "some" guarantees it never stays hidden
    return (
      <div className={`overflow-hidden ${className}`}>
        <motion.div
          initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.18 }}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.35, delay, ease: EASE_NOIR }}
          className="h-full w-full"
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.8, delay, ease: EASE_NOIR }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
