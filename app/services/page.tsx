import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { ENGAGEMENT_PACKAGES, PROCESS_STEPS, SERVICE_PILLARS } from "@/data/portfolio";
import { SpotlightCard } from "@/components/portfolio/SpotlightCard";
import { FaqAccordion } from "@/components/portfolio/FaqAccordion";

export const metadata: Metadata = {
  title: "Services & Packages",
  description:
    "Custom web platforms, global multi-provider checkouts, live travel & real-time marketplaces, AI assistants, and search-safe website launches.",
};

export default function ServicesPage() {
  return (
    <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-20">
      {/* Header */}
      <header className="space-y-4 max-w-3xl" data-hero-stagger="">
        <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
          Services &amp; Capabilities
        </span>
        <h1 className="font-editorial text-5xl sm:text-6xl font-semibold tracking-tight text-[var(--ink)] leading-[1.04]">
          Production software built for{" "}
          <span className="text-gradient-brand">speed, security &amp; revenue.</span>
        </h1>
        <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed">
          Whether you need a high-converting brand presence, a multi-provider commerce checkout,
          or a dedicated remote software partner, every deliverable is crafted cleanly from day one.
        </p>
      </header>

      {/* 4 Core Service Pillars with 3D Spotlight Tilt */}
      <section className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-stagger-group="">
          {SERVICE_PILLARS.map((pillar) => (
            <SpotlightCard
              key={pillar.number}
              data-stagger-item=""
              className="rounded-3xl p-7 sm:p-8"
            >
              <div className="flex flex-col justify-between h-full gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-tech text-xs px-3 py-1 rounded-full bg-[var(--surface-card)] border border-[var(--outline)] text-[var(--primary)]">
                      PILLAR {pillar.number}
                    </span>
                    <span
                      className="h-2 w-12 rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${pillar.accentFrom}, ${pillar.accentTo})`,
                      }}
                    />
                  </div>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
                    {pillar.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-[var(--outline)] text-sm text-[var(--ink)]">
                  {pillar.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[var(--emerald)] shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Transparent Engagement Models */}
      <section className="space-y-10 pt-10 border-t border-[var(--outline)]">
        <div className="space-y-2" data-r="">
          <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--cyan)]">
            Engagement Models
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
            Flexible ways to work together.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7" data-stagger-group="">
          {ENGAGEMENT_PACKAGES.map((pkg) => (
            <SpotlightCard
              key={pkg.name}
              data-stagger-item=""
              className={`rounded-3xl p-7 flex flex-col justify-between ${
                pkg.featured
                  ? "ring-2 ring-[#4F46E5] bg-[var(--surface-low)]"
                  : ""
              }`}
            >
              <div className="flex flex-col justify-between h-full gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-tech text-[11px] px-3 py-1 rounded-full border ${
                        pkg.featured
                          ? "bg-[#4F46E5] border-[#4F46E5] text-white"
                          : "bg-[var(--surface-card)] border-[var(--outline)] text-[var(--primary)]"
                      }`}
                    >
                      {pkg.badge}
                    </span>
                    <span className="font-tech text-xs text-[var(--ink-muted)]">
                      {pkg.timeline}
                    </span>
                  </div>
                  <h3 className="font-editorial text-3xl font-semibold text-[var(--ink)]">
                    {pkg.name}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                    {pkg.idealFor}
                  </p>
                  <ul className="space-y-2.5 pt-3 border-t border-[var(--outline)] text-xs sm:text-sm text-[var(--ink-muted)]">
                    {pkg.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[var(--emerald)] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className={`btn-sheen w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold ${
                    pkg.featured
                      ? "bg-[#4F46E5] hover:bg-[#4338CA] text-white shadow-[0_0_28px_rgba(79,70,229,0.4)]"
                      : "border border-[var(--outline)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--primary)]"
                  }`}
                >
                  Request Written Scope
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* 5-Step Process */}
      <section className="space-y-8 pt-10 border-t border-[var(--outline)]" data-r="">
        <div className="space-y-2">
          <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--emerald)]">
            Delivery Process
          </span>
          <h2 className="font-editorial text-4xl font-semibold text-[var(--ink)]">
            Clear milestones, zero guesswork.
          </h2>
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {PROCESS_STEPS.map((s) => (
            <li key={s.step} className="surface-card rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-tech text-xs font-bold text-[var(--primary)]">
                  {s.step}
                </span>
                <span className="font-tech text-[10px] px-2 py-0.5 rounded-full border border-[var(--outline)] text-[var(--ink-muted)]">
                  {s.badge}
                </span>
              </div>
              <h3 className="font-bold text-sm text-[var(--ink)]">{s.title}</h3>
              <p className="text-xs text-[var(--ink-muted)] leading-relaxed">{s.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Interactive FAQ */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10 border-t border-[var(--outline)]">
        <div className="lg:col-span-4 space-y-4" data-r="">
          <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
            Common Questions
          </span>
          <h2 className="font-editorial text-4xl font-semibold text-[var(--ink)]">
            Frequently asked questions.
          </h2>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            Have a specific question about payments, timelines, or project scope? Send a quick
            message and get a clear reply within one working day.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--outline)] bg-[var(--surface-low)] text-sm font-bold text-[var(--ink)] hover:border-[var(--primary)] transition-colors"
            >
              Ask a Question
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-8" data-r="">
          <FaqAccordion />
        </div>
      </section>

      {/* Closing CTA */}
      <section className="glass rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6" data-r="">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-tech text-xs uppercase tracking-widest text-[var(--cyan)]">
            <Sparkles className="w-3.5 h-3.5" />
            Ready to Start
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
            Get a free written project plan within 24 hours.
          </h2>
        </div>
        <Link
          href="/contact"
          className="btn-sheen inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-bold shadow-[0_0_32px_rgba(79,70,229,0.4)] shrink-0"
        >
          Book a Discovery Call
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
