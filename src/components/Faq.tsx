'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { faqs, profile } from '@/lib/data';
import { NOIR_EASE } from '@/lib/motion';
import { SectionHeading } from './ui/SectionHeading';

export function Faq() {
  const [openIndex, setOpenIndex] = useState<string>(faqs[0].index);

  return (
    <section className="border-b border-paper-line bg-paper py-28 text-[#050505] sm:py-36">
      <div className="noir-container">
        <div className="mb-12 flex items-center justify-between border-b border-paper-line pb-4 font-mono text-[11px] tracking-[0.18em] text-paper-muted uppercase">
          <span>10 — QUESTIONS</span>
          <span>(10 / 11)</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Sticky FIG. 10 monochrome photograph */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="overflow-hidden border border-paper-line bg-[#050505]">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={profile.faqImage}
                  alt="Obsidian prism reflecting a signal-red light beam"
                  className="h-full w-full object-cover"
                />
                <div className="hero-vignette pointer-events-none absolute inset-0 opacity-45" />
              </div>
              <div className="flex items-center justify-between px-4 py-3 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                <span>FIG. 10 — AFTER HOURS</span>
                <span className="text-accent">{profile.cityLabel}, IN</span>
              </div>
            </div>
          </div>

          {/* Expandable FAQ Accordion */}
          <div className="lg:col-span-7">
            <SectionHeading label="FAQ" lead="COMMON" accent="questions." tone="light" />

            <div className="mt-12 border-t border-paper-line">
              {faqs.map((faq) => {
                const isOpen = openIndex === faq.index;
                return (
                  <div key={faq.index} className="border-b border-paper-line">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? '' : faq.index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-6 py-7 text-left transition hover:text-accent"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-accent">{faq.index}</span>
                        <span className="font-display text-[clamp(1.45rem,2.6vw,2.15rem)] leading-[1.02]">
                          {faq.question}
                        </span>
                      </div>
                      <span
                        className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-paper-line transition-transform duration-300 ${
                          isOpen ? 'rotate-45 border-accent bg-accent text-text' : ''
                        }`}
                        aria-hidden="true"
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: NOIR_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pb-7 pl-8 text-base leading-relaxed text-[#333330]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
