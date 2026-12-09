import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Award, Briefcase, Check, Download, GraduationCap } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  SKILL_GROUPS,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About & Resume",
  description:
    "Full-Stack Software Engineer biography, experience at Aadil Digital Apex and SafeX Solution, NAVTTC Grade A+ certification, education, and downloadable CV.",
};

export default function AboutPage() {
  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-16">
      {/* Header */}
      <header className="glass rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
            About &amp; Curriculum Vitae
          </span>
          <h1 className="font-editorial text-5xl sm:text-6xl font-semibold text-[var(--ink)] leading-tight">
            {PROFILE.name}
          </h1>
          <p className="font-tech text-xs sm:text-sm text-[var(--cyan)]">
            {PROFILE.role} · MERN Stack, Next.js 16, TypeScript &amp; Laravel 13
          </p>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed max-w-2xl">
            {PROFILE.subheadline}
          </p>
        </div>
        <div className="lg:col-span-4 flex flex-col gap-3">
          <a
            href={PROFILE.cvUrl}
            download
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-bold shadow-[0_0_28px_rgba(79,70,229,0.4)] transition-colors"
          >
            <Download className="w-4 h-4" />
            Download Official CV (PDF)
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[var(--outline)] bg-[var(--surface)] text-sm font-bold text-[var(--ink)] hover:border-[var(--primary)]"
          >
            Book a Discovery Call
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* Experience Timeline */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5">
          <Briefcase className="w-5 h-5 text-[var(--primary)]" />
          <h2 className="font-editorial text-4xl font-semibold text-[var(--ink)]">
            Experience &amp; Leadership
          </h2>
        </div>
        <div className="space-y-5">
          {EXPERIENCES.map((exp) => (
            <article
              key={`${exp.organization}-${exp.role}`}
              data-r=""
              className="surface-card rounded-2xl p-6 sm:p-8 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold text-[var(--ink)]">{exp.role}</h3>
                  <p className="text-sm text-[var(--primary)] font-semibold">
                    {exp.organization} ·{" "}
                    <span className="text-[var(--ink-muted)] font-normal">{exp.location}</span>
                  </p>
                </div>
                <span className="font-tech text-xs px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--outline)] text-[var(--ink-muted)]">
                  {exp.period}
                </span>
              </div>
              <p className="text-sm text-[var(--ink-muted)]">{exp.summary}</p>
              <ul className="space-y-2 text-sm text-[var(--ink-muted)]">
                {exp.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-1" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Education & Certifications */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <section className="lg:col-span-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="w-5 h-5 text-[var(--cyan)]" />
            <h2 className="font-editorial text-3xl font-semibold text-[var(--ink)]">
              Education
            </h2>
          </div>
          <div className="space-y-4">
            {EDUCATION.map((ed) => (
              <div key={ed.degree} data-r="" className="surface-card rounded-2xl p-5 space-y-2">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-bold text-base text-[var(--ink)]">{ed.degree}</h3>
                  <span className="font-tech text-xs text-[var(--primary)] shrink-0">
                    {ed.period}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[var(--ink-muted)]">{ed.institution}</p>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">{ed.details}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <Award className="w-5 h-5 text-[#10B981]" />
            <h2 className="font-editorial text-3xl font-semibold text-[var(--ink)]">
              Certifications &amp; Languages
            </h2>
          </div>
          <div className="surface-card rounded-2xl p-6 divide-y divide-[var(--outline)]">
            {CERTIFICATIONS.map((c) => (
              <div key={c.title} className="py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-[var(--ink)]">{c.title}</p>
                  <p className="text-xs text-[var(--ink-muted)]">{c.issuer}</p>
                </div>
                <span className="font-tech text-xs text-[var(--primary)] shrink-0">{c.year}</span>
              </div>
            ))}
          </div>
          <div className="glass rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3 text-xs font-tech">
            <span className="text-[var(--ink-muted)]">LANGUAGES:</span>
            <span className="text-[var(--ink)]">English (Professional) · Urdu (Fluent) · Pashto (Native)</span>
          </div>
        </section>
      </div>

      {/* Skills Matrix */}
      <section className="space-y-5">
        <h2 className="font-editorial text-3xl font-semibold text-[var(--ink)]">
          Full Technical Stack
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SKILL_GROUPS.map((g) => (
            <div key={g.id} className="surface-card rounded-2xl p-5 space-y-3">
              <h3 className="font-bold text-base text-[var(--ink)]">{g.title}</h3>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="font-tech text-[11px] px-2.5 py-1 rounded-lg bg-[var(--surface)] border border-[var(--outline)] text-[var(--ink-muted)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
