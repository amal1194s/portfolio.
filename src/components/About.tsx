import Image from 'next/image';
import { Camera } from 'lucide-react';
import { profile } from '@/lib/data';
import { SectionHeading } from './ui/SectionHeading';
import { Reveal } from './ui/Reveal';

export function About() {
  return (
    <section id="about" className="scroll-mt-14 border-b border-line bg-bg py-28 sm:py-36">
      <div className="noir-container">
        <div className="mb-10 flex items-center justify-between border-b border-line pb-4 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
          <span>02 — ABOUT</span>
          <span>(02 / 11)</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Rotated vertical label + cinema portrait frame */}
          <div className="flex gap-5 lg:col-span-5">
            <div className="hidden items-start pt-2 sm:flex">
              <span className="writing-vertical font-mono text-[10px] tracking-[0.22em] text-muted uppercase">
                {profile.cityLabel} · {profile.coordinates}
              </span>
            </div>

            <Reveal shutter className="flex-1">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-line bg-surface">
                {profile.photo ? (
                  <Image
                    src={profile.photo}
                    alt={profile.photoAlt}
                    fill
                    className="object-cover grayscale contrast-110 transition duration-700 hover:grayscale-0"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col justify-between p-6 text-center">
                    <div className="flex w-full items-center justify-between font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                      <span>FIG. 01</span>
                      <span className="text-accent">PORTRAIT SLOT</span>
                    </div>

                    <div className="my-auto flex flex-col items-center gap-4">
                      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-line bg-bg">
                        <Camera className="h-7 w-7 text-muted" strokeWidth={1.3} />
                        <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full bg-accent" />
                      </div>
                      <p className="font-display text-3xl text-text">Portrait Pending</p>
                      <p className="max-w-xs font-mono text-[10px] leading-relaxed tracking-[0.1em] text-muted uppercase">
                        Send your photo anytime — wired straight to{' '}
                        <code className="text-text">profile.photo</code>
                      </p>
                    </div>

                    <div className="flex w-full items-center justify-between border-t border-line pt-3 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                      <span>{profile.fullName}</span>
                      <span>{profile.period}</span>
                    </div>
                  </div>
                )}
                <div className="hero-vignette pointer-events-none absolute inset-0" aria-hidden="true" />
              </div>
            </Reveal>
          </div>

          {/* Narrative copy */}
          <div className="lg:col-span-7">
            <SectionHeading label="PROFILE" lead="BUILDER BY" accent="instinct." />

            <div className="mt-10 space-y-6">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <Reveal key={idx} delay={idx * 0.07}>
                  <p className="max-w-2xl text-base leading-[1.78] text-muted sm:text-[18px]">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.18}>
              <div className="mt-12 grid grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
                    Education
                  </p>
                  <p className="mt-2 text-sm font-medium text-text">{profile.degree}</p>
                  <p className="mt-0.5 text-xs text-muted">{profile.college}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
                    Location
                  </p>
                  <p className="mt-2 text-sm font-medium text-text">{profile.location}</p>
                  <p className="mt-0.5 text-xs text-muted">Open to remote &amp; on-site</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
                    Languages
                  </p>
                  <p className="mt-2 text-sm font-medium text-text">
                    {profile.languages.join(' · ')}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
