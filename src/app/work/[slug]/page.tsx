import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/data';
import { Reveal } from '@/components/ui/Reveal';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: `${project.title} — Amal Krishna A S`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <div className="min-h-screen bg-bg pt-28 pb-24 sm:pt-36">
      <div className="noir-container">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 border border-line bg-surface px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-text uppercase transition hover:border-accent hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to work
        </Link>

        {/* Header */}
        <div className="mt-10 border-b border-line pb-10">
          <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
            <span className="text-accent">CASE STUDY {project.index}</span> · {project.year} ·{' '}
            {project.role}
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.8rem,8.5vw,7.5rem)] leading-[0.88] text-text">
            {project.title}
            <span className="text-accent">.</span>
          </h1>
          <p className="mt-4 font-editorial text-[clamp(1.4rem,2.8vw,2.2rem)] text-muted">
            {project.subtitle}
          </p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-6 border-b border-line py-8 sm:grid-cols-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">Role</p>
            <p className="mt-2 text-sm font-medium text-text">{project.role}</p>
          </div>
          {project.metrics.map((m) => (
            <div key={m.label}>
              <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                {m.label}
              </p>
              <p className="mt-2 font-display text-2xl text-text">{m.value}</p>
            </div>
          ))}
        </div>

        {/* Visual with shutter reveal */}
        <Reveal shutter className="mt-10">
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-line bg-surface">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover"
            />
            <div className="hero-vignette pointer-events-none absolute inset-0 opacity-45" />
          </div>
        </Reveal>

        {/* Body */}
        <div className="mt-16 space-y-14">
          <div className="grid gap-6 border-t border-line pt-8 lg:grid-cols-12">
            <span className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase lg:col-span-4">
              01 / Overview
            </span>
            <p className="text-lg leading-relaxed text-text/90 sm:text-xl lg:col-span-8">
              {project.description}
            </p>
          </div>

          <div className="grid gap-6 border-t border-line pt-8 lg:grid-cols-12">
            <span className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase lg:col-span-4">
              02 / The Challenge
            </span>
            <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-8">
              {project.challenge}
            </p>
          </div>

          <div className="grid gap-6 border-t border-line pt-8 lg:grid-cols-12">
            <span className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase lg:col-span-4">
              03 / Engineering Highlights
            </span>
            <div className="space-y-4 lg:col-span-8">
              {project.highlights.map((item, i) => (
                <div
                  key={i}
                  className="flex gap-5 border-b border-line pb-4 last:border-b-0 last:pb-0"
                >
                  <span className="font-mono text-xs text-accent">0{i + 1}</span>
                  <p className="text-base leading-relaxed text-text/90">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 border-t border-line pt-8 lg:grid-cols-12">
            <span className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase lg:col-span-4">
              04 / Stack
            </span>
            <div className="flex flex-wrap gap-2 lg:col-span-8">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-line bg-surface px-3.5 py-1.5 font-mono text-xs tracking-[0.08em] text-text uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-20 grid gap-6 border-t border-line pt-10 md:grid-cols-2">
          <div className="flex flex-col justify-between border border-line bg-surface p-7">
            <span className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
              Source Code
            </span>
            <div className="mt-6">
              <p className="font-display text-2xl text-text">Explore on GitHub</p>
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 bg-accent px-5 py-2.5 font-mono text-xs tracking-[0.12em] text-text uppercase transition hover:bg-[#ff1b15]"
              >
                Open GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <Link
            href={`/work/${nextProject.slug}`}
            className="group flex flex-col justify-between border border-line bg-surface p-7 transition hover:border-accent"
          >
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
              <span>Next Project</span>
              <span className="text-accent">{nextProject.index}</span>
            </div>
            <div className="mt-6 flex items-end justify-between gap-4">
              <div>
                <p className="font-display text-3xl text-text transition group-hover:text-accent">
                  {nextProject.title}
                </p>
                <p className="mt-1 font-editorial text-lg text-muted">{nextProject.subtitle}</p>
              </div>
              <ArrowRight className="h-6 w-6 shrink-0 text-muted transition group-hover:translate-x-1.5 group-hover:text-accent" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
