import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Cpu } from "lucide-react";
import { GitHubIcon } from "@/components/portfolio/GitHubIcon";
import { PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PROJECTS[idx];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <article className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-12">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 font-tech text-xs text-[var(--ink-muted)] hover:text-[var(--primary)] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to all projects
      </Link>

      {/* Editorial Hero Card */}
      <header
        className="rounded-3xl p-8 sm:p-12 border border-[var(--outline)] relative overflow-hidden space-y-6"
        style={{
          background: `linear-gradient(135deg, ${project.accentFrom}28 0%, ${project.accentTo}18 55%, var(--surface-low) 100%)`,
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-tech text-xs uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-[var(--surface)]/85 border border-[var(--outline)] text-[var(--primary)]">
            {project.category} · {project.year}
          </span>
          <span className="font-tech text-xs text-[#10B981]">{project.impactMetric}</span>
        </div>

        <div className="space-y-3">
          <p className="font-tech text-xs text-[var(--ink-muted)]">{project.clientOrContext}</p>
          <h1 className="font-editorial text-5xl sm:text-6xl font-bold text-[var(--ink)] leading-tight">
            {project.title}
          </h1>
          <p className="text-lg sm:text-xl text-[var(--ink-muted)] max-w-3xl">
            {project.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-tech text-xs px-3 py-1.5 rounded-full bg-[var(--surface)]/90 border border-[var(--outline)] text-[var(--ink)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-bold transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
              View GitHub Profile
            </a>
          )}
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--outline)] bg-[var(--surface)] text-xs font-bold text-[var(--ink)] hover:border-[var(--primary)]"
          >
            Build Something Similar
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Overview & Engineering Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <section className="lg:col-span-7 space-y-6">
          <div className="surface-card rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="font-editorial text-3xl font-semibold text-[var(--ink)]">
              Executive Summary
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
              {project.summary}
            </p>
          </div>

          <div className="surface-card rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="font-editorial text-3xl font-semibold text-[var(--ink)]">
              Key Engineering Deliverables
            </h2>
            <ul className="space-y-3.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[var(--ink-muted)]">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-1" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <aside className="lg:col-span-5 space-y-6">
          <div className="glass rounded-2xl p-6 space-y-4">
            <div className="inline-flex items-center gap-2 font-tech text-xs uppercase tracking-widest text-[var(--cyan)]">
              <Cpu className="w-4 h-4" />
              Architecture &amp; Reliability Notes
            </div>
            <ul className="space-y-3 text-sm text-[var(--ink-muted)] leading-relaxed">
              {project.architecture.map((note) => (
                <li
                  key={note}
                  className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--outline)]"
                >
                  {note}
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card rounded-2xl p-6 space-y-3">
            <span className="font-tech text-[11px] uppercase tracking-wider text-[var(--primary)]">
              Next Case Study
            </span>
            <h3 className="font-editorial text-2xl font-semibold text-[var(--ink)]">
              {nextProject.title}
            </h3>
            <p className="text-xs text-[var(--ink-muted)]">{nextProject.subtitle}</p>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--primary)] hover:underline pt-1"
            >
              Read Next Case Study
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
