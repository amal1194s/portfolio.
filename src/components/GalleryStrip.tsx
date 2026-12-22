'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Expand, X } from 'lucide-react';
import { galleryStills, GalleryStill } from '@/lib/data';
import { NOIR_EASE } from '@/lib/motion';

export function GalleryStrip() {
  const [selected, setSelected] = useState<GalleryStill | null>(null);
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackWrapperRef,
    offset: ['start start', 'end end'],
  });
  const xShift = useTransform(scrollYProgress, [0, 1], ['0%', '-52%']);

  return (
    <section className="border-b border-line bg-[#080808]">
      {/* Desktop scroll-pinned horizontal film-strip */}
      <div ref={trackWrapperRef} className="hidden lg:block lg:h-[220vh]">
        <div className="sticky top-[58px] flex h-[calc(100svh-58px)] flex-col justify-center overflow-hidden">
          <div className="noir-container mb-8 flex items-end justify-between border-b border-line pb-5">
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
                04.5 — GALLERY (STILLS)
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.8rem,5.5vw,4.8rem)] leading-[0.9] text-text">
                FILM STRIP <span className="font-editorial text-muted">frames.</span>
              </h2>
            </div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
              Keep scrolling → Panning reel
            </p>
          </div>

          <motion.div
            style={reduced ? undefined : { x: xShift }}
            className="flex gap-6 pl-[clamp(1.25rem,3.75vw,3rem)] pr-20 will-change-transform"
          >
            {galleryStills.map((still) => (
              <button
                key={still.index}
                type="button"
                onClick={() => setSelected(still)}
                className="group relative w-[430px] shrink-0 overflow-hidden border border-line bg-surface text-left transition-colors hover:border-accent"
              >
                <div className="flex items-center justify-between border-b border-line px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                  <span className="text-accent">{still.index}</span>
                  <span className="inline-flex items-center gap-1 group-hover:text-text">
                    Inspect <Expand className="h-3 w-3" />
                  </span>
                </div>
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={still.image}
                    alt={still.title}
                    className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div className="hero-vignette pointer-events-none absolute inset-0 opacity-50" />
                </div>
                <div className="p-5">
                  <p className="font-display text-2xl text-text">{still.title}</p>
                  <p className="mt-1 text-xs text-muted">{still.caption}</p>
                </div>
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Mobile / tablet natural horizontal swipe */}
      <div className="py-20 lg:hidden">
        <div className="noir-container mb-8 border-b border-line pb-4">
          <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
            04.5 — GALLERY (STILLS)
          </p>
          <h2 className="mt-2 font-display text-4xl text-text">
            FILM STRIP <span className="font-editorial text-muted">frames.</span>
          </h2>
        </div>

        <div className="no-scrollbar flex gap-4 overflow-x-auto px-5 pb-2">
          {galleryStills.map((still) => (
            <button
              key={still.index}
              type="button"
              onClick={() => setSelected(still)}
              className="w-[82vw] max-w-[380px] shrink-0 overflow-hidden border border-line bg-surface text-left"
            >
              <div className="flex items-center justify-between border-b border-line px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                <span className="text-accent">{still.index}</span>
                <Expand className="h-3 w-3" />
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={still.image} alt={still.title} className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <p className="font-display text-2xl text-text">{still.title}</p>
                <p className="mt-1 text-xs text-muted">{still.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[92] flex items-center justify-center bg-black/92 p-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              transition={{ duration: 0.35, ease: NOIR_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl border border-line bg-bg p-4 sm:p-6"
            >
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] tracking-[0.16em] uppercase">
                <span className="text-accent">{selected.index}</span>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-1.5 border border-line px-3 py-1 text-text transition hover:border-accent hover:text-accent"
                >
                  Close <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="aspect-[16/9] w-full overflow-hidden border border-line">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-display text-3xl text-text">{selected.title}</p>
                  <p className="text-sm text-muted">{selected.caption}</p>
                </div>
                <Link
                  href={`/work/${selected.slug}`}
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 font-mono text-xs tracking-[0.14em] text-text uppercase transition hover:bg-[#ff1b15]"
                >
                  Open Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
