import { timeline } from '@/lib/data';
import { SectionHeading } from './ui/SectionHeading';
import { Reveal } from './ui/Reveal';

export function Timeline() {
  return (
    <section
      id="timeline"
      className="scroll-mt-14 border-b border-paper-line bg-paper py-28 text-[#050505] sm:py-36"
    >
      <div className="noir-container">
        <div className="mb-10 flex items-center justify-between border-b border-paper-line pb-4 font-mono text-[11px] tracking-[0.18em] text-paper-muted uppercase">
          <span>08 — EXPERIENCE &amp; EDUCATION</span>
          <span>(08 / 11)</span>
        </div>

        <SectionHeading
          label="2024 → NOW — COIMBATORE"
          lead="THE"
          accent="timeline."
          tone="light"
        />

        <div className="relative mt-14 border-l border-paper-line pl-6 sm:ml-4 sm:pl-10">
          {timeline.map((item, idx) => (
            <Reveal key={item.index} delay={idx * 0.06}>
              <div className="group relative border-b border-paper-line py-9 last:border-b-0">
                <span
                  aria-hidden="true"
                  className="absolute top-11 -left-[29px] h-2.5 w-2.5 rounded-full border-2 border-paper bg-[#050505] transition-colors group-hover:bg-accent sm:-left-[45px]"
                />
                <div className="grid gap-4 lg:grid-cols-12 lg:items-baseline">
                  <div className="flex items-baseline gap-4 lg:col-span-3">
                    <span className="font-mono text-[11px] text-accent">{item.index}</span>
                    <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#050505] uppercase tabular-nums">
                      {item.period}
                    </span>
                  </div>

                  <div className="lg:col-span-4">
                    <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[0.94] text-[#050505]">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-editorial text-xl text-paper-muted">{item.org}</p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#333330] sm:text-[15px] lg:col-span-5">
                    {item.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
