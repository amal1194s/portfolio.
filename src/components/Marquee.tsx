import { marqueeRowOne, marqueeRowTwo } from '@/lib/data';

export function Marquee() {
  const row1 = [...marqueeRowOne, ...marqueeRowOne];
  const row2 = [...marqueeRowTwo, ...marqueeRowTwo];

  return (
    <div
      className="marquee-wrapper overflow-hidden border-y border-line bg-[#0a0a0a] py-6 sm:py-8"
      aria-label="Core stack marquee"
    >
      <div className="space-y-3 sm:space-y-4">
        <div className="marquee-track-left flex items-center gap-8 sm:gap-12">
          {row1.map((item, idx) => (
            <span
              key={`r1-${item}-${idx}`}
              className="inline-flex items-center gap-8 font-display text-[clamp(2.4rem,6.5vw,5.4rem)] leading-none text-text sm:gap-12"
            >
              <span>{item}</span>
              <span className="font-editorial text-[0.7em] text-accent" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>

        <div className="marquee-track-right flex items-center gap-8 sm:gap-12">
          {row2.map((item, idx) => (
            <span
              key={`r2-${item}-${idx}`}
              className="inline-flex items-center gap-8 font-display text-[clamp(2.4rem,6.5vw,5.4rem)] leading-none text-text/30 sm:gap-12"
            >
              <span>{item}</span>
              <span className="font-editorial text-[0.7em] text-accent" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
