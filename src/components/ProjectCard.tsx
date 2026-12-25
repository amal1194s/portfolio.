'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '@/lib/data';
import { NOIR_EASE } from '@/lib/motion';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  tone?: 'dark' | 'light';
}

export function ProjectCard({ project, index, tone = 'light' }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [shown, setShown] = useState(false);
  const light = tone === 'light';

  useEffect(() => {
    if (reduced) { setShown(true); return; }
    const el = articleRef.current;
    if (!el) return;
    const check = () => {
      const r = el.getBoundingClientRect();
      if (r.top < (window.innerHeight || 800) * 1.1 && r.bottom > -100) {
        setShown(true);
        return true;
      }
      return false;
    };
    if (check()) return;
    const onScroll = () => {
      if (check()) window.removeEventListener('scroll', onScroll);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduced]);

  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);

  const rotateX = useSpring(rawRx, { stiffness: 200, damping: 20, mass: 0.5 });
  const rotateY = useSpring(rawRy, { stiffness: 200, damping: 20, mass: 0.5 });
  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${mx}% ${my}%, rgba(225,6,0,0.22), rgba(242,240,235,0.08) 38%, transparent 72%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !cardRef.current) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px * 100);
    my.set(py * 100);
    rawRy.set((px - 0.5) * 12);
    rawRx.set((0.5 - py) * 12);
  };

  const handleLeave = () => {
    setHovered(false);
    rawRx.set(0);
    rawRy.set(0);
  };

  return (
    <motion.article
      ref={articleRef}
      initial={reduced ? undefined : { opacity: 0, y: 32 }}
      animate={reduced ? undefined : shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{ duration: 0.78, delay: (index % 2) * 0.09, ease: NOIR_EASE }}
      className={project.featured ? 'lg:col-span-6' : 'lg:col-span-4'}
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={reduced ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`group relative flex h-full flex-col border transition-[border-color,box-shadow] duration-300 ${
          light
            ? 'border-paper-line bg-[#eae7e0] text-[#050505] hover:border-accent hover:shadow-[0_28px_60px_-20px_rgba(5,5,5,0.38)]'
            : 'border-line bg-surface text-text hover:border-accent hover:shadow-[0_28px_70px_-20px_rgba(225,6,0,0.28)]'
        }`}
      >
        {/* Dynamic specular glare */}
        {!reduced && (
          <motion.div
            className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background: glareBg,
            }}
            aria-hidden="true"
          />
        )}

        <Link href={`/work/${project.slug}`} className="flex h-full flex-col" style={{ transformStyle: 'preserve-3d' }}>
          {/* Shutter-reveal photograph frame */}
          <motion.div
            initial={reduced ? undefined : { clipPath: 'inset(0 0 100% 0)' }}
            animate={reduced ? undefined : shown ? { clipPath: 'inset(0 0 0% 0)' } : { clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.92, ease: NOIR_EASE }}
            className={`relative w-full overflow-hidden border-b border-black/15 bg-[#050505] ${
              project.featured ? 'aspect-[16/10]' : 'aspect-[4/3]'
            }`}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover grayscale transition duration-700 ease-out group-hover:scale-110 group-hover:grayscale-0"
            />
            <div className="hero-vignette pointer-events-none absolute inset-0 opacity-45 transition-opacity group-hover:opacity-25" />

            {/* 3D floating badges */}
            <span
              style={reduced ? undefined : { transform: 'translateZ(34px)' }}
              className="absolute top-3.5 left-3.5 z-20 border border-white/25 bg-[#050505]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-text uppercase backdrop-blur-sm"
            >
              FILM {project.index}
            </span>
            <span
              style={reduced ? undefined : { transform: 'translateZ(42px)' }}
              className="absolute top-3.5 right-3.5 z-20 inline-flex h-9 w-9 items-center justify-center bg-[#050505] text-text transition duration-300 group-hover:bg-accent"
            >
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </motion.div>

          {/* Elevated text layer */}
          <div
            style={reduced ? undefined : { transform: 'translateZ(24px)' }}
            className="flex flex-1 flex-col p-6"
          >
            <div
              className={`flex items-center justify-between font-mono text-[11px] tracking-[0.14em] uppercase ${
                light ? 'text-paper-muted' : 'text-muted'
              }`}
            >
              <span>
                <span className="text-accent">{project.index}</span> / {project.year}
              </span>
              <span>{project.role}</span>
            </div>

            <h3
              className={`mt-4 font-display text-[clamp(1.9rem,3.1vw,2.75rem)] leading-[0.92] transition-colors group-hover:text-accent ${
                light ? 'text-[#050505]' : 'text-text'
              }`}
            >
              {project.title}
            </h3>
            <p
              className={`mt-1 font-editorial text-xl ${
                light ? 'text-paper-muted' : 'text-muted'
              }`}
            >
              {project.subtitle}
            </p>
            <p
              className={`mt-3 text-sm leading-relaxed ${
                light ? 'text-[#333330]' : 'text-muted'
              }`}
            >
              {project.summary}
            </p>

            <div
              className={`mt-auto flex flex-wrap items-center justify-between gap-3 border-t pt-5 ${
                light ? 'border-paper-line' : 'border-line'
              }`}
            >
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className={`border px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] uppercase ${
                      light
                        ? 'border-paper-line bg-paper text-[#050505]'
                        : 'border-line bg-bg text-muted'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span
                className={`inline-flex items-center gap-1 font-mono text-[10px] font-medium tracking-[0.14em] uppercase transition-colors group-hover:text-accent ${
                  light ? 'text-[#050505]' : 'text-text'
                }`}
              >
                Open Case <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.article>
  );
}
