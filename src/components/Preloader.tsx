'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { profile, siteMeta } from '@/lib/data';
import { NOIR_EASE } from '@/lib/motion';

const SESSION_KEY = 'amal-noir-preloader-v3';
const WORDS = [
  { text: 'FULL-STACK', italic: false, color: '#f2f0eb' },
  { text: 'developer', italic: true, color: '#e10600' },
  { text: 'AI', italic: false, color: '#f2f0eb' },
  { text: 'engineer', italic: true, color: '#e10600' },
  { text: 'AMAL', italic: false, color: '#f2f0eb' },
];

export function Preloader() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    if (reduced) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage restrictions
    }

    setVisible(true);
    const duration = 1150;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.max(0, Math.min((now - start) / duration, 1));
      setCount(Math.round(p * 100));
      setWordIdx(Math.max(0, Math.min(WORDS.length - 1, Math.floor(p * WORDS.length))));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setVisible(false), 180);
      }
    };

    raf = requestAnimationFrame(tick);
    const safety = window.setTimeout(() => setVisible(false), 1450);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(safety);
    };
  }, [reduced]);

  const current = WORDS[Math.max(0, Math.min(WORDS.length - 1, wordIdx))] ?? WORDS[0];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.72, ease: NOIR_EASE }}
          onClick={() => setVisible(false)}
          role="dialog"
          aria-label="Opening title sequence, click to skip"
          className="scanlines fixed inset-0 z-[95] flex cursor-pointer flex-col justify-between bg-[#050505] px-6 py-7 text-text sm:px-12"
        >
          {/* Red horizontal scan glow */}
          <motion.div
            animate={{ y: ['-10%', '110%'] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-transparent via-accent/15 to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 flex items-center justify-between font-mono text-[11px] tracking-[0.18em] uppercase">
            <span className="text-muted">{profile.brandSignal}</span>
            <span className="inline-flex items-center gap-2 text-text">
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
              REC — 0{Math.min(wordIdx + 1, 5)}/05
            </span>
          </div>

          <div className="relative z-10 my-auto flex items-center justify-center overflow-hidden py-4">
            <motion.p
              key={current.text}
              initial={{ opacity: 0, scale: 1.16, filter: 'blur(14px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.22, ease: NOIR_EASE }}
              style={{ color: current.color }}
              className={`text-center leading-[0.86] ${
                current.italic
                  ? 'font-editorial text-[clamp(4rem,16vw,12rem)]'
                  : 'font-display text-[clamp(4.4rem,18vw,13.5rem)]'
              }`}
            >
              {current.text}
            </motion.p>
          </div>

          <div className="relative z-10 flex items-end justify-between font-mono">
            <div className="text-[11px] tracking-[0.16em] text-muted uppercase">
              <p>Click to skip</p>
              <p className="mt-1 text-text/55">©{siteMeta.year}</p>
            </div>
            <div className="flex flex-1 flex-col items-end gap-3 pl-6">
              <p className="font-display text-[clamp(3rem,8vw,6rem)] leading-none text-text tabular-nums">
                {String(count).padStart(3, '0')}
                <span className="text-accent">%</span>
              </p>
              <div className="h-px w-full max-w-sm bg-line">
                <div
                  className="h-full bg-accent transition-all duration-75"
                  style={{ width: `${count}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
