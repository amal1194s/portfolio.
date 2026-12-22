import { SectionHeading } from './ui/SectionHeading';
import { Reveal } from './ui/Reveal';

export function Manifesto() {
  return (
    <section className="border-b border-paper-line bg-paper py-28 text-[#050505] sm:py-36">
      <div className="noir-container">
        <div className="mb-12 flex items-center justify-between border-b border-paper-line pb-4 font-mono text-[11px] tracking-[0.18em] text-paper-muted uppercase">
          <span>01 — MANIFESTO</span>
          <span>(01 / 11)</span>
        </div>

        <Reveal>
          <p className="max-w-6xl font-display text-[clamp(2.8rem,7.2vw,6.4rem)] leading-[0.94] tracking-[-0.02em] text-[#050505]">
            I LEARN BEST BY BUILDING{' '}
            <span className="font-editorial text-[0.98em] text-accent">real things</span> — NOT
            JUST STUDYING THEORY. FROM{' '}
            <span className="font-editorial text-[0.98em] text-accent">multi-agent</span> APIS TO
            LOCAL-FIRST LEDGERS, EVERY SYSTEM TEACHES ME{' '}
            <span className="font-editorial text-[0.98em] text-[#050505]">how software survives</span>{' '}
            THE REAL WORLD.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 border-t border-paper-line pt-8 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-paper-muted uppercase">
              Principle 01
            </p>
            <p className="mt-2 text-sm font-medium text-[#050505]">
              Measure memory, recall, and latency — never guess.
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-paper-muted uppercase">
              Principle 02
            </p>
            <p className="mt-2 text-sm font-medium text-[#050505]">
              Design clean APIs and testable logic before polish.
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-paper-muted uppercase">
              Principle 03
            </p>
            <p className="mt-2 text-sm font-medium text-[#050505]">
              Ship for actual users and fix what rollout reveals.
            </p>
          </div>
        </div>

        <SectionHeading
          label="END MANIFESTO"
          lead="NO HYPE."
          accent="no noise."
          tone="light"
          className="mt-16"
        />
      </div>
    </section>
  );
}
