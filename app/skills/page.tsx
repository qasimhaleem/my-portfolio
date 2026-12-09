import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { PROFILE, SKILL_GROUPS, SKILL_PROFICIENCIES } from "@/data/portfolio";
import { SpotlightCard } from "@/components/portfolio/SpotlightCard";

export const metadata: Metadata = {
  title: "Expertise & Capabilities",
  description:
    "Core product engineering capabilities of Muhammad Qasim across web platforms, interactive motion, global multi-provider commerce, real-time marketplaces, AI assistants, and search growth.",
};

export default function SkillsPage() {
  return (
    <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-16">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6" data-hero-stagger="">
        <div className="space-y-3 max-w-2xl">
          <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
            Core Capabilities Matrix
          </span>
          <h1 className="font-editorial text-5xl sm:text-6xl font-semibold tracking-tight text-[var(--ink)]">
            Expertise &amp; <span className="text-gradient-brand">Capabilities.</span>
          </h1>
          <p className="text-base text-[var(--ink-muted)] leading-relaxed">
            Proven end-to-end delivery across high-converting web design, interactive motion,
            tamper-proof multi-provider payments, real-time booking platforms, and intelligent AI
            workflows.
          </p>
        </div>
        <Link
          href="/projects"
          className="btn-sheen inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#4F46E5] text-white text-sm font-bold shrink-0"
        >
          See Work in Action
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </header>

      <section className="glass rounded-3xl p-7 sm:p-10 space-y-7" data-r="">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="inline-flex items-center gap-2 font-tech text-xs uppercase tracking-widest text-[var(--cyan)]">
            <Sparkles className="w-4 h-4" />
            Core Delivery Depth
          </div>
          <span className="font-tech text-xs text-[var(--ink-muted)]">
            Production-Verified · 2026
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
          {SKILL_PROFICIENCIES.map((sk) => (
            <div key={sk.name} className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-[var(--ink)]">{sk.name}</p>
                  <p className="font-tech text-[11px] text-[var(--ink-muted)]">{sk.note}</p>
                </div>
                <span className="font-tech text-xs font-semibold text-[var(--primary)] shrink-0">
                  {sk.level}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-[var(--surface-high)] overflow-hidden">
                <div
                  data-bar-width={`${sk.level}%`}
                  className="h-full rounded-full bg-gradient-to-r from-[#4F46E5] via-[#1FB5FF] to-[#10B981]"
                  style={{ width: `${sk.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6" data-stagger-group="">
        {SKILL_GROUPS.map((group) => (
          <SpotlightCard
            key={group.id}
            data-stagger-item=""
            className="rounded-3xl p-7 space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-editorial text-3xl font-semibold text-[var(--ink)]">
                  {group.title}
                </h2>
                <p className="text-sm text-[var(--ink-muted)] mt-1">{group.tagline}</p>
              </div>
              <span
                className="w-3.5 h-3.5 rounded-full shrink-0 mt-2"
                style={{
                  backgroundColor: group.accent,
                  boxShadow: `0 0 18px ${group.accent}`,
                }}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="font-tech text-xs px-3 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--outline)] text-[var(--ink)] hover:border-[var(--primary)] transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </section>

      <section className="rounded-2xl border border-[var(--outline)] bg-[var(--surface-low)] py-5">
        <div className="marquee-wrap">
          <div className="marquee-track">
            {[...PROFILE.marqueeItems, ...PROFILE.marqueeItems].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="font-tech text-xs px-4 py-2 rounded-full border border-[var(--outline)] bg-[var(--surface)] text-[var(--ink-muted)] whitespace-nowrap"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
