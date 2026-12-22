'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { navLinks, profile, projects } from '@/lib/data';
import { NOIR_EASE } from '@/lib/motion';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const [hoveredIdx, setHoveredIdx] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const previewProject = projects[hoveredIdx % projects.length];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="iris-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Cinema navigation menu"
          initial={{ clipPath: 'circle(0% at calc(100% - 40px) 29px)' }}
          animate={{ clipPath: 'circle(150% at calc(100% - 40px) 29px)' }}
          exit={{ clipPath: 'circle(0% at calc(100% - 40px) 29px)' }}
          transition={{ duration: 0.62, ease: NOIR_EASE }}
          className="fixed inset-0 z-[85] flex flex-col justify-between bg-[#050505] px-6 py-6 text-text sm:px-12"
        >
          {/* Top iris header */}
          <div className="flex items-center justify-between border-b border-line pb-4">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {profile.brandSignal}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 border border-line px-3.5 py-2 font-mono text-[10px] tracking-[0.16em] text-text uppercase transition hover:border-accent hover:text-accent"
              aria-label="Close menu"
            >
              <span>Close</span>
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Center split: big links + Cinema Window preview */}
          <div className="my-auto grid gap-10 py-8 lg:grid-cols-12 lg:items-center">
            <nav className="lg:col-span-7" aria-label="Full-screen sections">
              <ul className="space-y-1">
                {navLinks.map((link, idx) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -28 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.14 + idx * 0.055, duration: 0.45, ease: NOIR_EASE }}
                    onMouseEnter={() => setHoveredIdx(idx)}
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="group flex items-baseline justify-between border-b border-line py-3.5 transition hover:border-accent"
                    >
                      <span className="flex items-baseline gap-5">
                        <span className="font-mono text-xs text-accent">{link.index}</span>
                        <span className="font-display text-[clamp(2.5rem,7vw,5.2rem)] leading-[0.9] text-text transition-transform duration-300 group-hover:translate-x-2 group-hover:text-accent">
                          {link.label}
                        </span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-muted transition group-hover:text-accent" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            {/* Cinema window preview on desktop */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="relative overflow-hidden border border-line bg-surface p-3">
                <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                  <span>Cinema Window</span>
                  <span className="text-accent">FRAME {previewProject.index}</span>
                </div>
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-line bg-bg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previewProject.image}
                    alt={previewProject.title}
                    className="h-full w-full object-cover grayscale transition duration-500 hover:grayscale-0"
                  />
                  <div className="hero-vignette pointer-events-none absolute inset-0" />
                  <p className="absolute bottom-3 left-3 font-display text-2xl text-text">
                    {previewProject.title}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4 font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
            <span>{profile.location}</span>
            <div className="flex items-center gap-5">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-accent"
              >
                GitHub
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-accent"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
