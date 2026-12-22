'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUp, Check } from 'lucide-react';
import { navLinks, profile, projects, siteMeta } from '@/lib/data';
import { useLiveClock } from '@/hooks/useLiveClock';

export function Footer() {
  const clock = useLiveClock(profile.timezone);
  const [connectEmail, setConnectEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(connectEmail)) return;
    setJoined(true);
    setConnectEmail('');
  };

  return (
    <footer className="bg-[#050505] pt-20 pb-10 text-text">
      <div className="noir-container">
        {/* Top strip: THE SIGNAL / direct email connect */}
        <div className="grid gap-8 border-b border-line pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
              THE SIGNAL — STAY CONNECTED
            </p>
            <h3 className="mt-3 font-display text-[clamp(2.2rem,4.8vw,4rem)] leading-[0.94] text-text">
              DROP YOUR EMAIL FOR{' '}
              <span className="font-editorial text-muted">updates &amp; work.</span>
            </h3>
          </div>

          <div className="lg:col-span-6 lg:flex lg:justify-end">
            {joined ? (
              <div className="inline-flex items-center gap-2 border border-accent bg-accent/15 px-5 py-3 font-mono text-xs tracking-[0.14em] text-text uppercase">
                <Check className="h-4 w-4 text-accent" />
                Noted — preview mode (email directly too)
              </div>
            ) : (
              <form onSubmit={handleJoin} className="flex w-full max-w-md border border-line bg-surface">
                <input
                  type="email"
                  required
                  value={connectEmail}
                  onChange={(e) => setConnectEmail(e.target.value)}
                  placeholder="your@email.com"
                  aria-label="Your email address"
                  className="flex-1 bg-transparent px-4 py-3.5 text-sm text-text placeholder:text-muted focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-accent px-5 py-3.5 font-mono text-[11px] font-medium tracking-[0.14em] text-text uppercase transition hover:bg-[#ff1b15]"
                >
                  Connect <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 3-column link directory */}
        <div className="grid gap-10 border-b border-line py-12 sm:grid-cols-3">
          <div>
            <p className="mb-4 font-mono text-[10px] tracking-[0.18em] text-accent uppercase">
              Navigate
            </p>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted transition hover:text-text">
                    {link.index} — {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 font-mono text-[10px] tracking-[0.18em] text-accent uppercase">
              Projects
            </p>
            <ul className="space-y-2.5 text-sm">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/work/${p.slug}`}
                    className="text-muted transition hover:text-text"
                  >
                    {p.index} — {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 font-mono text-[10px] tracking-[0.18em] text-accent uppercase">
              Elsewhere
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted transition hover:text-text"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted transition hover:text-text"
                >
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all text-muted transition hover:text-text"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="text-muted transition hover:text-text"
                >
                  {profile.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* 4-column studio metadata */}
        <div className="grid grid-cols-2 gap-6 border-b border-line py-8 font-mono text-[11px] sm:grid-cols-4">
          <div>
            <p className="text-muted/70 uppercase">01 — Location</p>
            <p className="mt-1.5 text-text">{profile.cityLabel}, INDIA</p>
          </div>
          <div>
            <p className="text-muted/70 uppercase">02 — Education</p>
            <p className="mt-1.5 text-text">B.E. CS&amp;T · {profile.period}</p>
          </div>
          <div>
            <p className="text-muted/70 uppercase">03 — Availability</p>
            <p className="mt-1.5 text-accent">{profile.badge}</p>
          </div>
          <div>
            <p className="text-muted/70 uppercase">04 — Languages</p>
            <p className="mt-1.5 text-text">ENGLISH · TAMIL</p>
          </div>
        </div>

        {/* Giant wordmark finale */}
        <div className="border-b border-line py-8 sm:py-10">
          <p className="text-center font-display text-[clamp(3.2rem,12vw,11.2rem)] leading-[0.84] tracking-[-0.02em] text-text">
            AMAL <span className="text-accent">KRISHNA</span>
          </p>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col justify-between gap-4 pt-6 font-mono text-[11px] tracking-[0.14em] text-muted uppercase sm:flex-row sm:items-center">
          <p>©{siteMeta.year} {profile.fullName}</p>
          <p className="tabular-nums">
            {profile.cityLabel} — <span className="text-text">{clock}</span> IST
          </p>
          <Link
            href="/#top"
            className="inline-flex items-center gap-1.5 text-text transition hover:text-accent"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
