import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react";
import {
  ADDITIONAL_WORK,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";
import { PrintResumeButton } from "@/components/portfolio/PrintResumeButton";

export const metadata: Metadata = {
  title: "Resume / CV",
  description: `Interactive and printable Curriculum Vitae of ${PROFILE.name} — ${PROFILE.role}.`,
};

export default function ResumePage() {
  return (
    <div className="max-w-[1040px] mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-8">
      {/* Action Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
            Curriculum Vitae · 2026
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
            Interactive Resume
          </h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <PrintResumeButton />
          <a
            href={PROFILE.cvUrl}
            download
            className="btn-sheen inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-bold shadow-[0_0_24px_rgba(79,70,229,0.4)]"
          >
            <Download className="w-4 h-4" />
            Download Official PDF
          </a>
        </div>
      </div>

      {/* Printable Resume Sheet */}
      <article className="surface-card rounded-3xl p-7 sm:p-12 space-y-10">
        {/* Top Identity */}
        <header className="pb-6 border-b border-[var(--outline)] space-y-3">
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--ink)]">
            {PROFILE.name}
          </h2>
          <p className="text-base font-bold text-[var(--primary)]">
            {PROFILE.role} · Web Platforms, Global Commerce &amp; Intelligent Systems
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-tech text-[var(--ink-muted)] pt-1">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[var(--cyan)]" />
              {PROFILE.email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[var(--emerald)]" />
              {PROFILE.phone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[var(--primary)]" />
              {PROFILE.location}
            </span>
          </div>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed pt-2">
            {PROFILE.subheadline}
          </p>
        </header>

        {/* Technical Skills */}
        <section className="space-y-3">
          <h3 className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
            Core Capabilities
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {SKILL_GROUPS.map((g) => (
              <div
                key={g.id}
                className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--outline)]"
              >
                <strong className="text-[var(--ink)]">{g.title}:</strong>{" "}
                <span className="text-[var(--ink-muted)]">{g.items.join(", ")}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="space-y-5">
          <h3 className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
            Experience &amp; Leadership
          </h3>
          <div className="space-y-6">
            {EXPERIENCES.map((exp) => (
              <div key={`${exp.organization}-${exp.role}`} className="space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-bold text-base text-[var(--ink)]">
                    {exp.role} — <span className="text-[var(--primary)]">{exp.organization}</span>
                  </h4>
                  <span className="font-tech text-xs text-[var(--ink-muted)]">
                    {exp.location} · {exp.period}
                  </span>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Flagship Projects */}
        <section className="space-y-4">
          <h3 className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
            Production &amp; Client Projects
          </h3>
          <div className="space-y-4">
            {PROJECTS.map((p) => (
              <div key={p.slug} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <Link
                    href={`/projects/${p.slug}`}
                    className="font-bold text-sm sm:text-base text-[var(--ink)] hover:text-[var(--primary)]"
                  >
                    {p.title} — {p.subtitle}
                  </Link>
                  <div className="flex items-center gap-3 font-tech text-[11px]">
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-[var(--cyan)] hover:underline"
                      >
                        Live App
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                    <span className="text-[var(--emerald)]">{p.impactMetric}</span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[var(--ink-muted)]">{p.summary}</p>
                <p className="font-tech text-[11px] text-[var(--ink-muted)]">
                  Highlights: {p.capabilities.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Additional Selected Work */}
        <section className="space-y-3 pt-4 border-t border-[var(--outline)]">
          <h3 className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
            Additional Engineering Work
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-[var(--ink-muted)]">
            {ADDITIONAL_WORK.map((w) => (
              <li key={w.title}>
                <strong className="text-[var(--ink)]">{w.title}:</strong> {w.summary}{" "}
                <a
                  href={w.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--primary)] font-semibold hover:underline"
                >
                  ({w.linkLabel})
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Education & Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-[var(--outline)]">
          <section className="space-y-3">
            <h3 className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
              Education
            </h3>
            {EDUCATION.map((ed) => (
              <div key={ed.degree} className="text-xs sm:text-sm space-y-0.5">
                <p className="font-bold text-[var(--ink)]">{ed.degree}</p>
                <p className="text-[var(--ink-muted)]">
                  {ed.institution} · {ed.period}
                </p>
              </div>
            ))}
          </section>
          <section className="space-y-3">
            <h3 className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
              Certifications &amp; Languages
            </h3>
            <ul className="space-y-1.5 text-xs text-[var(--ink-muted)]">
              {CERTIFICATIONS.map((c) => (
                <li key={c.title}>
                  <strong className="text-[var(--ink)]">{c.title}</strong> ({c.issuer})
                </li>
              ))}
            </ul>
            <p className="font-tech text-[11px] text-[var(--ink-muted)] pt-1">
              Languages: English (Professional) · Urdu (Fluent) · Pashto (Native)
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
