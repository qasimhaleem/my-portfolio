"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import { GitHubIcon } from "./GitHubIcon";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

const CATEGORIES: Array<"All" | ProjectItem["category"]> = [
  "All",
  "Real-Time & SaaS",
  "Payments & Commerce",
  "Full-Stack",
  "AI & Utilities",
];

export function ProjectExplorer() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered = useMemo(() => {
    if (active === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === active);
  }, [active]);

  return (
    <div className="space-y-8">
      {/* Category Filter Pills (SafeX-style filterable grid) */}
      <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter projects by category">
        {CATEGORIES.map((cat) => {
          const isOn = active === cat;
          const count =
            cat === "All"
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              aria-pressed={isOn}
              className={`px-4 py-2 rounded-full font-tech text-xs transition-all border ${
                isOn
                  ? "bg-[#4F46E5] border-[#4F46E5] text-white shadow-[0_0_24px_rgba(79,70,229,0.4)]"
                  : "bg-[var(--surface-low)] border-[var(--outline)] text-[var(--ink-muted)] hover:border-[var(--primary)] hover:text-[var(--ink)]"
              }`}
            >
              {cat} <span className="opacity-70 ml-1">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {filtered.map((project, idx) => (
          <article
            key={project.slug}
            className="surface-card rounded-2xl overflow-hidden flex flex-col justify-between group"
          >
            {/* Dynamic Brand Visual Header */}
            <div
              className="relative h-44 p-6 flex flex-col justify-between overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${project.accentFrom}28 0%, ${project.accentTo}18 55%, var(--surface-card) 100%)`,
              }}
            >
              <div
                className="pointer-events-none absolute -right-12 -top-12 w-48 h-48 rounded-full blur-3xl opacity-45 group-hover:opacity-70 transition-opacity"
                style={{
                  background: `radial-gradient(circle, ${project.accentTo}, ${project.accentFrom})`,
                }}
              />
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="font-tech text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--surface)]/80 border border-[var(--outline)] text-[var(--ink)]">
                  {String(idx + 1).padStart(2, "0")} · {project.category}
                </span>
                <span className="font-tech text-[11px] text-[var(--ink-muted)]">
                  {project.year}
                </span>
              </div>
              <div className="relative z-10 flex items-end justify-between gap-3">
                <div>
                  <p className="font-tech text-[11px] text-[var(--primary)]">
                    {project.clientOrContext}
                  </p>
                  <h3 className="font-editorial text-3xl font-semibold text-[var(--ink)] leading-tight">
                    {project.title}
                  </h3>
                </div>
                <Layers className="w-6 h-6 opacity-40 shrink-0 text-[var(--ink)]" />
              </div>
            </div>

            {/* Body */}
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-[var(--ink)]">
                  {project.subtitle}
                </p>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                  {project.summary}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.stack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="font-tech text-[11px] px-2.5 py-1 rounded-full bg-[var(--surface)] border border-[var(--outline)] text-[var(--ink-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 6 && (
                    <span className="font-tech text-[11px] px-2.5 py-1 rounded-full text-[var(--primary)]">
                      +{project.stack.length - 6} more
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--outline)] flex flex-wrap items-center justify-between gap-3">
                <span className="font-tech text-[11px] text-[#10B981]">
                  {project.impactMetric}
                </span>
                <div className="flex items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub`}
                      className="inline-flex items-center gap-1 text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    >
                      <GitHubIcon className="w-3.5 h-3.5" />
                      Code
                    </a>
                  )}
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[var(--primary)] hover:underline"
                  >
                    View Case Study
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
