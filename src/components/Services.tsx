import { ArrowUpRight } from 'lucide-react';
import { serviceRows } from '@/lib/data';
import { SectionHeading } from './ui/SectionHeading';
import { Reveal } from './ui/Reveal';

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-14 border-b border-paper-line bg-paper py-28 text-[#050505] sm:py-36"
    >
      <div className="noir-container">
        <div className="mb-10 flex items-center justify-between border-b border-paper-line pb-4 font-mono text-[11px] tracking-[0.18em] text-paper-muted uppercase">
          <span>05 — SERVICES</span>
          <span>(05 / 11)</span>
        </div>

        <SectionHeading label="WHAT I DO" lead="CRAFT &" accent="capabilities." tone="light" />

        <div className="mt-14 border-t border-paper-line">
          {serviceRows.map((row, idx) => (
            <Reveal key={row.index} delay={idx * 0.04}>
              <div className="group grid gap-4 border-b border-paper-line px-2 py-8 transition-colors duration-300 hover:bg-[#050505] hover:text-text sm:px-6 lg:grid-cols-12 lg:items-center">
                <div className="flex items-baseline gap-5 lg:col-span-5">
                  <span className="font-mono text-xs text-accent">{row.index}</span>
                  <h3 className="font-display text-[clamp(1.9rem,3.6vw,3.1rem)] leading-none transition-transform duration-300 group-hover:translate-x-2">
                    {row.title}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-paper-muted transition-colors group-hover:text-muted lg:col-span-5">
                  {row.summary}
                </p>

                <div className="flex items-center justify-between gap-4 lg:col-span-2 lg:justify-end">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-paper-muted uppercase transition-colors group-hover:text-accent">
                    {row.tags.join(' · ')}
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
