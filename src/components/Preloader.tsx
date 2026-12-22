'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { profile, siteMeta } from '@/lib/data';
import { NOIR_EASE } from '@/lib/motion';

const SESSION_KEY = 'amal-noir-signal-preloader-v2';

export function Preloader() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduced) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }

    setVisible(true);
    const duration = 920;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setCount(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setVisible(false), 160);
      }
    };

    raf = requestAnimationFrame(tick);
    const cap = window.setTimeout(() => setVisible(false), 1200);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(cap);
    };
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.7, ease: NOIR_EASE }}
          onClick={() => setVisible(false)}
          role="dialog"
          aria-label="Opening title sequence, click to skip"
          className="scanlines fixed inset-0 z-[95] flex cursor-pointer flex-col justify-between bg-[#050505] px-6 py-7 text-text sm:px-12"
        >
          {/* Top sequence strip */}
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] uppercase">
            <span className="text-muted">{profile.brandSignal}</span>
            <span className="inline-flex items-center gap-2 text-text">
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
              REC — 01/05
            </span>
          </div>

          {/* Center monumental glitch counter */}
          <div className="my-auto flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: NOIR_EASE }}
              className="font-display text-[clamp(4rem,17vw,13.5rem)] leading-[0.84] text-text"
            >
              {profile.name}
              <span className="text-accent">.</span>{' '}
              <span className="font-editorial text-[0.65em] text-muted">signal</span>
            </motion.p>
            <div className="mt-6 h-px w-full bg-line">
              <div
                className="h-full bg-accent transition-all duration-75"
                style={{ width: `${count}%` }}
              />
            </div>
          </div>

          {/* Bottom counter */}
          <div className="flex items-end justify-between font-mono">
            <div className="text-[11px] tracking-[0.16em] text-muted uppercase">
              <p>Title Sequence — Click to Skip</p>
              <p className="mt-1 text-text/60">©{siteMeta.year}</p>
            </div>
            <p className="font-display text-[clamp(3.2rem,9vw,6.8rem)] leading-none text-text tabular-nums">
              {String(count).padStart(3, '0')}
              <span className="text-accent">%</span>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
