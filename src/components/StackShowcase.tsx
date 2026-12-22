import { stackShowcase } from '@/lib/data';
import { Reveal } from './ui/Reveal';

export function StackShowcase() {
  return (
    <section id="arsenal" className="scroll-mt-14 border-b border-line bg-bg py-28 sm:py-36">
      <div className="noir-container">
        <div className="mb-12 flex items-center justify-between border-b border-line pb-4 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
          <span>06 — STACK &amp; ARSENAL</span>
          <span>(06 / 11)</span>
        </div>

        <Reveal>
          <div className="flex flex-wrap items-baseline gap-x-8 gap-y-4">
            {stackShowcase.map((item, idx) => (
              <span
                key={item}
                className="group inline-flex cursor-default items-baseline gap-6 font-display text-[clamp(3.2rem,8.8vw,7.6rem)] leading-[0.88] text-text/90 transition-colors duration-200 hover:text-accent"
              >
                <span>{item}</span>
                {idx < stackShowcase.length - 1 && (
                  <span className="font-editorial text-[0.55em] text-accent" aria-hidden="true">
                    ✦
                  </span>
                )}
              </span>
            ))}
          </div>
        </Reveal>

        <p className="mt-12 max-w-xl font-mono text-[11px] leading-relaxed tracking-[0.12em] text-muted uppercase">
          ALSO: HTML · CSS · JAVASCRIPT · EXPRESS · REST APIS · GIT · LINUX / UBUNTU · WHISPER ·
          FFMPEG · RAGAS · DEEPEVAL
        </p>
      </div>
    </section>
  );
}
