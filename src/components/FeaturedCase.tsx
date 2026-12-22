'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/data';
import { SectionHeading } from './ui/SectionHeading';

export function FeaturedCase() {
  const featured = projects[0]; // CulturaSync AI
  const frameRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.18, 1.04, 1.12]);
  const imgY = useTransform(scrollYProgress, [0, 1], [-36, 36]);

  return (
    <section className="border-b border-line bg-bg py-28 sm:py-36">
      <div className="noir-container">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
          <span>04 — FEATURED CASE</span>
          <span>(04 / 11)</span>
        </div>

        <SectionHeading
          label="SPOTLIGHT SYSTEM"
          lead="CULTURASYNC"
          accent="ai"
          tail="ENGINE."
          className="mb-10"
        />

        <div
          ref={frameRef}
          className="relative aspect-[16/9] w-full overflow-hidden border border-line bg-surface"
        >
          <motion.div
            style={reduced ? undefined : { scale: imgScale, y: imgY }}
            className="h-full w-full will-change-transform"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={featured.image}
              alt={featured.title}
              className="h-full w-full object-cover"
            />
          </motion.div>
          <div className="hero-vignette pointer-events-none absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 sm:p-10">
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">
                10 Languages · INT8 CPU · WebSocket Progress
              </p>
              <p className="mt-2 font-display text-[clamp(2rem,4.5vw,3.8rem)] leading-none text-text">
                Under 3 GB RAM on 8 GB laptops
              </p>
            </div>
            <Link
              href={`/work/${featured.slug}`}
              className="inline-flex items-center gap-2 bg-accent px-5 py-3 font-mono text-xs tracking-[0.14em] text-text uppercase transition hover:bg-[#ff1b15]"
            >
              Read Case Study <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-8 border-t border-line pt-8 lg:grid-cols-12">
          <p className="text-lg leading-relaxed text-text/90 lg:col-span-6">
            {featured.description}
          </p>
          <div className="grid grid-cols-3 gap-4 lg:col-span-6">
            {featured.metrics.map((m) => (
              <div key={m.label} className="border-l border-line pl-4">
                <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                  {m.label}
                </p>
                <p className="mt-2 font-display text-3xl text-text sm:text-4xl">{m.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
