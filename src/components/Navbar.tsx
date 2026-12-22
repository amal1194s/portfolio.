'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { navLinks, profile } from '@/lib/data';
import { MobileMenu } from './MobileMenu';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[58px] transition-colors duration-300 ${
          scrolled
            ? 'border-b border-line bg-[#050505]/90 backdrop-blur-md'
            : 'border-b border-line/60 bg-[#050505]/55 backdrop-blur-sm'
        }`}
      >
        <div className="noir-container flex h-full items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.18em] text-text uppercase transition hover:text-accent"
            aria-label={`${profile.fullName} — Home`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span className="truncate">{profile.brandSignal}</span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="noir-nav font-mono text-[11px] tracking-[0.14em] text-muted uppercase"
              >
                <span className="text-accent/85">{link.index}</span>
                <span>{link.label}</span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 border border-line bg-surface/80 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-text uppercase sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" />
              {profile.badge}
            </span>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex items-center gap-2 border border-line bg-surface px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-text uppercase transition hover:border-accent hover:text-accent"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
