'use client';

import { useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { profile } from '@/lib/data';
import { MagneticButton } from './ui/MagneticButton';
import { Reveal } from './ui/Reveal';

interface FormState {
  name: string;
  email: string;
  message: string;
}

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [spot, setSpot] = useState({ x: '50%', y: '50%' });
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setSpot({
      x: `${((e.clientX - rect.left) / rect.width) * 100}%`,
      y: `${((e.clientY - rect.top) / rect.height) * 100}%`,
    });
  };

  const validate = () => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      onMouseMove={onMouseMove}
      style={{ '--mx': spot.x, '--my': spot.y } as React.CSSProperties}
      className="noir-spot relative scroll-mt-14 border-b border-line bg-[#050505] py-28 sm:py-36"
    >
      <div className="noir-container relative z-10">
        <div className="mb-12 flex items-center justify-between border-b border-line pb-4 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
          <span>11 — CONTACT</span>
          <span>(11 / 11)</span>
        </div>

        <Reveal>
          <h2 className="font-display text-[clamp(3.2rem,10.5vw,9.6rem)] leading-[0.86] text-text">
            LET&apos;S CREATE
            <br />
            SOMETHING <span className="font-editorial noir-grad text-[0.98em]">unreal</span>
            <span className="text-accent">.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          {/* Left direct info */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <p className="max-w-md text-base leading-relaxed text-muted sm:text-lg">
              Looking for software engineering and AI internships where I can ship dependable
              systems and learn alongside experienced teams.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton
                onClick={copyEmail}
                className="inline-flex items-center gap-2 bg-accent px-6 py-3.5 font-mono text-xs font-medium tracking-[0.14em] text-text uppercase transition hover:bg-[#ff1b15]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Email copied' : 'Copy email'}
              </MagneticButton>
              <MagneticButton
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 border border-line bg-surface px-6 py-3.5 font-mono text-xs font-medium tracking-[0.14em] text-text uppercase transition hover:border-text"
              >
                <Mail className="h-3.5 w-3.5" />
                Send email
              </MagneticButton>
            </div>

            <div className="mt-10 space-y-4 border-t border-line pt-8 text-sm">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                  Direct Email
                </span>
                <a href={`mailto:${profile.email}`} className="text-text hover:text-accent">
                  {profile.email}
                </a>
              </div>
              <div className="flex flex-col gap-1 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                  Phone
                </span>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 text-text hover:text-accent"
                >
                  <Phone className="h-3.5 w-3.5 text-muted" />
                  {profile.phone}
                </a>
              </div>
              <div className="flex flex-col gap-1 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                  GitHub
                </span>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-text hover:text-accent"
                >
                  {profile.socials.githubLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="flex flex-col gap-1 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                  LinkedIn
                </span>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-text hover:text-accent"
                >
                  {profile.socials.linkedinLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right validated form UI */}
          <Reveal delay={0.14} className="lg:col-span-6">
            <div className="border border-line bg-surface/95 p-6 sm:p-9">
              <div className="mb-6 flex items-center justify-between border-b border-line pb-4 font-mono text-[11px] tracking-[0.16em] uppercase">
                <span className="text-muted">Quick Inquiry</span>
                <span className="inline-flex items-center gap-2 text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent nc-caret" />
                  UI Preview
                </span>
              </div>

              {submitted ? (
                <div className="py-12 text-center" role="status" aria-live="polite">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center border border-accent bg-accent/15 text-accent">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-3xl text-text">Signal received.</h3>
                  <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
                    Thanks, <span className="text-text">{form.name}</span>. No backend mailer is
                    wired yet — please reach out at{' '}
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-text underline underline-offset-4 hover:text-accent"
                    >
                      {profile.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', message: '' });
                    }}
                    className="mt-7 border border-line px-5 py-2.5 font-mono text-[11px] tracking-[0.14em] text-text uppercase transition hover:border-accent hover:text-accent"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-[10px] tracking-[0.16em] text-muted uppercase"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full border border-line bg-bg px-4 py-3 text-sm text-text placeholder:text-muted/60 focus:border-accent focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 font-mono text-[11px] text-accent">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-[10px] tracking-[0.16em] text-muted uppercase"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full border border-line bg-bg px-4 py-3 text-sm text-text placeholder:text-muted/60 focus:border-accent focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 font-mono text-[11px] text-accent">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block font-mono text-[10px] tracking-[0.16em] text-muted uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about the internship, project, or role..."
                      className="w-full resize-none border border-line bg-bg px-4 py-3 text-sm text-text placeholder:text-muted/60 focus:border-accent focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 font-mono text-[11px] text-accent">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-accent px-6 py-3.5 font-mono text-xs font-medium tracking-[0.16em] text-text uppercase transition hover:bg-[#ff1b15]"
                  >
                    Transmit Message →
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
