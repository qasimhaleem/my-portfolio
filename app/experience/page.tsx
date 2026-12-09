import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Briefcase, CheckCircle2, GraduationCap } from "lucide-react";
import { EDUCATION, EXPERIENCES, PROFILE } from "@/data/portfolio";
import { SpotlightCard } from "@/components/portfolio/SpotlightCard";

export const metadata: Metadata = {
  title: "Experience & Career Timeline",
  description:
    "Career timeline of Muhammad Qasim: Software Engineer at Aadil Digital Apex, ICP Team Lead at SafeX Solution, national Grade A+ distinction, and Code Alpha.",
};

export default function ExperiencePage() {
  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-16">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6" data-hero-stagger="">
        <div className="space-y-3 max-w-2xl">
          <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
            Career Chronology
          </span>
          <h1 className="font-editorial text-5xl sm:text-6xl font-semibold tracking-tight text-[var(--ink)]">
            Experience &amp; <span className="text-gradient-brand">Leadership.</span>
          </h1>
          <p className="text-base text-[var(--ink-muted)] leading-relaxed">
            Delivering live client web platforms remotely while mentoring and leading university
            developers in Peshawar.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/resume"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--outline)] bg-[var(--surface-low)] text-sm font-bold text-[var(--ink)] hover:border-[var(--primary)]"
          >
            Interactive Resume
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <a
            href={PROFILE.cvUrl}
            download
            className="btn-sheen inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#4F46E5] text-white text-sm font-bold"
          >
            Download CV PDF
          </a>
        </div>
      </header>

      {/* Vertical Glowing Timeline */}
      <section className="relative pl-6 sm:pl-10 space-y-8 before:content-[''] before:absolute before:left-2 sm:before:left-3 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#4F46E5] before:via-[#1FB5FF] before:to-[#10B981]">
        {EXPERIENCES.map((exp, idx) => (
          <div key={`${exp.organization}-${exp.role}`} className="relative" data-r="">
            <span
              className="absolute -left-[25px] sm:-left-[37px] top-7 w-4 h-4 rounded-full bg-[#4F46E5] ring-4 ring-[var(--bg)] shadow-[0_0_18px_rgba(79,70,229,0.6)]"
              aria-hidden="true"
            />
            <SpotlightCard className="rounded-3xl p-6 sm:p-8">
              <div className="space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-tech text-xs text-[var(--primary)]">
                        {String(idx + 1).padStart(2, "0")} · {exp.period}
                      </span>
                      {exp.badge && (
                        <span className="font-tech text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--emerald)]/15 text-[var(--emerald)] border border-[var(--emerald)]/30">
                          {exp.badge}
                        </span>
                      )}
                    </div>
                    <h2 className="font-editorial text-3xl font-semibold text-[var(--ink)]">
                      {exp.role}
                    </h2>
                    <p className="text-sm font-bold text-[var(--primary)]">
                      {exp.organization}{" "}
                      <span className="font-normal text-[var(--ink-muted)]">· {exp.location}</span>
                    </p>
                  </div>
                  <Briefcase className="w-5 h-5 text-[var(--ink-muted)] shrink-0" />
                </div>

                <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
                  {exp.summary}
                </p>

                <ul className="space-y-2.5 pt-3 border-t border-[var(--outline)]">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-[var(--ink-muted)]">
                      <CheckCircle2 className="w-4 h-4 text-[var(--emerald)] shrink-0 mt-1" />
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>

                {exp.link && (
                  <div className="pt-2">
                    <a
                      href={exp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--cyan)] hover:underline"
                    >
                      View Official SafeX Directory Listing
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </SpotlightCard>
          </div>
        ))}
      </section>

      {/* Education Band */}
      <section className="space-y-6 pt-8 border-t border-[var(--outline)]">
        <div className="flex items-center gap-2.5" data-r="">
          <GraduationCap className="w-5 h-5 text-[var(--cyan)]" />
          <h2 className="font-editorial text-4xl font-semibold text-[var(--ink)]">
            Academic Foundation
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-stagger-group="">
          {EDUCATION.map((ed) => (
            <div key={ed.degree} data-stagger-item="" className="surface-card rounded-2xl p-6 space-y-2.5">
              <span className="font-tech text-xs text-[var(--primary)]">{ed.period}</span>
              <h3 className="font-bold text-lg text-[var(--ink)]">{ed.degree}</h3>
              <p className="text-xs font-semibold text-[var(--ink-muted)]">{ed.institution}</p>
              <p className="text-xs text-[var(--ink-muted)] leading-relaxed">{ed.details}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
