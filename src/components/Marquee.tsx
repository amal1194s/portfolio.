'use client';

import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react';
import { marqueeRowOne, marqueeRowTwo } from '@/lib/data';

export function Marquee() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 300,
  });
  const skewX = useTransform(smoothVelocity, [-3000, 0, 3000], [10, 0, -10], { clamp: true });
  const xParallax1 = useTransform(smoothVelocity, [-1800, 1800], [-18, 18]);
  const xParallax2 = useTransform(smoothVelocity, [-1800, 1800], [18, -18]);

  const row1 = [...marqueeRowOne, ...marqueeRowOne];
  const row2 = [...marqueeRowTwo, ...marqueeRowTwo];

  return (
    <div
      className="marquee-wrapper overflow-hidden border-y border-line bg-[#0a0a0a] py-7 sm:py-9"
      aria-label="Core stack marquee"
    >
      <motion.div
        style={reduced ? undefined : { skewX }}
        className="space-y-3 sm:space-y-4 will-change-transform"
      >
        <motion.div style={reduced ? undefined : { x: xParallax1 }}>
          <div className="marquee-track-left flex items-center gap-8 sm:gap-12">
            {row1.map((item, idx) => (
              <span
                key={`r1-${item}-${idx}`}
                className="inline-flex items-center gap-8 font-display text-[clamp(2.5rem,6.6vw,5.6rem)] leading-none text-text sm:gap-12"
              >
                <span>{item}</span>
                <motion.span
                  animate={reduced ? undefined : { rotate: 360 }}
                  transition={
                    reduced ? undefined : { duration: 12, repeat: Infinity, ease: 'linear' }
                  }
                  className="inline-block font-editorial text-[0.72em] text-accent"
                  aria-hidden="true"
                >
                  ✦
                </motion.span>
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div style={reduced ? undefined : { x: xParallax2 }}>
          <div className="marquee-track-right flex items-center gap-8 sm:gap-12">
            {row2.map((item, idx) => (
              <span
                key={`r2-${item}-${idx}`}
                className="inline-flex items-center gap-8 font-display text-[clamp(2.5rem,6.6vw,5.6rem)] leading-none sm:gap-12"
                style={{
                  color: 'rgba(0,0,0,0)',
                  WebkitTextStroke: '1px rgba(242, 240, 235, 0.36)',
                }}
              >
                <span>{item}</span>
                <motion.span
                  animate={reduced ? undefined : { rotate: -360 }}
                  transition={
                    reduced ? undefined : { duration: 12, repeat: Infinity, ease: 'linear' }
                  }
                  className="inline-block font-editorial text-[0.72em] text-accent"
                  style={{ WebkitTextStroke: '0px' }}
                  aria-hidden="true"
                >
                  ✦
                </motion.span>
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
