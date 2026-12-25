'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

// Exact Framer NoirOverrides easing
const EASE_NOIR = [0.76, 0, 0.24, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  shutter?: boolean;
}

export function Reveal({ children, className = '', delay = 0, shutter = false }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (reduced) {
      setShown(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const check = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (r.top < vh * 1.05 && r.bottom > -100) {
        setShown(true);
        return true;
      }
      return false;
    };

    if (check()) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) || check()) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0 }
    );
    io.observe(el);

    const onScroll = () => {
      if (check()) {
        io.disconnect();
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reduced]);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  if (shutter) {
    // Observe UNCLIPPED outer div so tall portrait frames NEVER stay hidden at inset(100%)
    return (
      <div ref={ref} className={`overflow-hidden ${className}`}>
        <motion.div
          initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.15 }}
          animate={
            shown
              ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }
              : { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.15 }
          }
          transition={{ duration: 1.25, delay, ease: EASE_NOIR }}
          className="h-full w-full"
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
        animate={
          shown
            ? { opacity: 1, y: 0, filter: 'blur(0px)' }
            : { opacity: 0, y: 24, filter: 'blur(6px)' }
        }
        transition={{ duration: 0.78, delay, ease: EASE_NOIR }}
      >
        {children}
      </motion.div>
    </div>
  );
}
