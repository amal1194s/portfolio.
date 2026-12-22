import { projects } from '@/lib/data';
import { SectionHeading } from './ui/SectionHeading';
import { ProjectCard } from './ProjectCard';

export function Projects() {
  return (
    <section
      id="work"
      className="scroll-mt-14 border-b border-paper-line bg-paper py-28 text-[#050505] sm:py-36"
    >
      <div className="noir-container">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-paper-line pb-4 font-mono text-[11px] tracking-[0.18em] text-paper-muted uppercase">
          <span>03 — SELECTED WORKS</span>
          <span>ALL WORK (0{projects.length}) →</span>
        </div>

        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading label="PORTFOLIO INDEX" lead="SELECTED" accent="works." tone="light" />
          <p className="max-w-sm text-sm leading-relaxed text-paper-muted">
            Five real engineering systems spanning multi-agent AI, 10-language video localization,
            grounded RAG citations, a live-deployed lending ledger, and LLM safety workflows.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} tone="light" />
          ))}
        </div>
      </div>
    </section>
  );
}
