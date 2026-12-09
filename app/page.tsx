import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Clock,
  Download,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  BLOG_POSTS,
  EXPERIENCES,
  PROCESS_STEPS,
  PROFILE,
  PROJECTS,
  SERVICE_PILLARS,
  SKILL_GROUPS,
} from "@/data/portfolio";
import { OrbitalShowcase } from "@/components/portfolio/OrbitalShowcase";
import { Launch3DButton } from "@/components/portfolio/Launch3DButton";
import { RecognitionSection } from "@/components/portfolio/RecognitionDialog";
import { SpotlightCard } from "@/components/portfolio/SpotlightCard";

export default function HomePage() {
  const featured = PROJECTS.filter((p) => p.featured);
  const [heroProject, secondProject, thirdProject] = featured;

  return (
    <div className="relative overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section className="relative max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 sm:pt-16 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-7">
            <div
              data-hero-stagger=""
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass text-xs font-tech text-[var(--ink)]"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--emerald)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--emerald)]" />
              </span>
              <span>{PROFILE.availability}</span>
            </div>

            <div className="space-y-4">
              <h1
                data-hero-stagger=""
                className="font-editorial text-[clamp(2.7rem,5.5vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-[var(--ink)] text-balance"
              >
                Building{" "}
                <span className="text-gradient-brand">High-Converting Digital</span>{" "}
                Platforms &amp; Reliable Systems.
              </h1>
              <p
                data-hero-stagger=""
                className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed max-w-2xl"
              >
                I&apos;m <strong className="text-[var(--ink)]">{PROFILE.name}</strong> —{" "}
                {PROFILE.subheadline}
              </p>
            </div>

            {/* Solution Chips */}
            <div data-hero-stagger="" className="flex flex-wrap gap-2">
              {[
                "Custom Web Platforms",
                "Global Multi-Provider Checkout",
                "Live Travel & Booking Portals",
                "Real-Time Marketplaces",
                "Interactive 3D Experiences",
                "Smart Business Automation",
              ].map((chip) => (
                <span
                  key={chip}
                  className="font-tech text-[11px] px-3 py-1 rounded-full bg-[var(--surface-low)] border border-[var(--outline)] text-[var(--ink-muted)] hover:border-[var(--primary)] hover:text-[var(--ink)] transition-colors"
                >
                  {chip}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div data-hero-stagger="" className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/projects"
                className="btn-sheen inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-bold shadow-[0_0_30px_rgba(79,70,229,0.4)]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Launch3DButton label="Live 3D Showcase" />
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--outline)] bg-[var(--surface-low)] text-sm font-bold text-[var(--ink)] hover:border-[var(--primary)] transition-colors"
              >
                <Download className="w-4 h-4 text-[var(--primary)]" />
                <span>Resume / CV</span>
              </Link>
            </div>

            {/* Trust Strip */}
            <div
              data-hero-stagger=""
              className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-tech text-[var(--ink-muted)]"
            >
              <span className="text-[var(--ink)] font-semibold">Aadil Digital Apex</span>
              <span>·</span>
              <span>SafeX ICP Team Lead</span>
              <span>·</span>
              <span className="text-[var(--emerald)] font-semibold">National Grade A+ Distinction</span>
              <span>·</span>
              <a
                href={PROFILE.safexProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--primary)]"
              >
                Featured Skilled Student
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div data-hero-stagger="" className="lg:col-span-5 flex flex-col items-center">
            <OrbitalShowcase />
          </div>
        </div>

        {/* Animated Stat Counters Bar */}
        <dl
          data-r=""
          className="mt-14 glass rounded-2xl p-6 sm:p-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6"
        >
          {PROFILE.stats.map((st) => (
            <div key={st.label} className="space-y-1">
              <dt className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--ink)] tabular-nums">
                <span data-to={st.value} data-d={st.decimals}>
                  {st.value}
                </span>
                <span className="text-[var(--cyan)]">{st.suffix}</span>
              </dt>
              <dd className="font-tech text-[11px] text-[var(--ink-muted)] leading-snug">
                {st.label}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 2. INFINITE CAPABILITIES MARQUEE RIBBON */}
      <section
        aria-label="Core solution domains"
        className="border-y border-[var(--outline)] bg-[var(--surface-card)]/65 py-5"
      >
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

      {/* 3. SELECTED WORK */}
      <section
        id="projects"
        className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-20"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12" data-r="">
          <div className="space-y-3">
            <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
              Selected Production Work
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--ink)]">
              Case studies in digital product delivery.
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--outline)] bg-[var(--surface-low)] text-sm font-bold text-[var(--ink)] hover:border-[var(--primary)] transition-colors shrink-0"
          >
            <span>View All {PROJECTS.length} Projects</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-7">
          {heroProject && (
            <SpotlightCard tilt={false} data-r="" className="rounded-3xl p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div
                  className="lg:col-span-6 rounded-2xl p-7 sm:p-9 min-h-[280px] flex flex-col justify-between relative overflow-hidden border border-[var(--outline)]"
                  style={{
                    background: `linear-gradient(135deg, ${heroProject.accentFrom}28 0%, ${heroProject.accentTo}18 55%, var(--surface) 100%)`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-tech text-xs px-3 py-1 rounded-full bg-[var(--surface)]/90 border border-[var(--outline)] text-[var(--cyan)]">
                      01 · FEATURED FLAGSHIP
                    </span>
                    <span className="font-tech text-xs text-[var(--ink-muted)]">
                      {heroProject.year}
                    </span>
                  </div>
                  <div className="my-6 space-y-2">
                    <p className="font-tech text-xs uppercase tracking-widest text-[var(--primary)]">
                      {heroProject.clientOrContext}
                    </p>
                    <h3 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--ink)]">
                      {heroProject.title}
                    </h3>
                    <p className="text-sm text-[var(--ink-muted)]">{heroProject.subtitle}</p>
                  </div>
                  <div className="font-tech text-xs font-semibold text-[var(--emerald)]">
                    {heroProject.impactMetric}
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <p className="text-base text-[var(--ink-muted)] leading-relaxed">
                    {heroProject.summary}
                  </p>
                  <ul className="space-y-2.5 text-sm text-[var(--ink-muted)]">
                    {heroProject.highlights.slice(0, 3).map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[var(--emerald)] shrink-0 mt-1" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {heroProject.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="font-tech text-[11px] px-2.5 py-1 rounded-full bg-[var(--surface)] border border-[var(--outline)] text-[var(--ink-muted)]"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                  <div className="pt-3 border-t border-[var(--outline)] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-4">
                      {heroProject.liveUrl && (
                        <a
                          href={heroProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--cyan)] hover:underline"
                        >
                          Live App
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                      <Link
                        href={`/projects/${heroProject.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--primary)] hover:underline"
                      >
                        Read Full Case Study
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
                    >
                      Request Similar Build →
                    </Link>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7" data-stagger-group="">
            {[
              { p: secondProject, span: "lg:col-span-7", num: "02" },
              { p: thirdProject, span: "lg:col-span-5", num: "03" },
            ].map(
              ({ p, span, num }) =>
                p && (
                  <SpotlightCard
                    key={p.slug}
                    data-stagger-item=""
                    className={`${span} rounded-3xl p-6 sm:p-7`}
                  >
                    <div className="flex flex-col justify-between h-full gap-6">
                      <div className="space-y-4">
                        <div
                          className="rounded-2xl p-6 border border-[var(--outline)]"
                          style={{
                            background: `linear-gradient(135deg, ${p.accentFrom}22 0%, ${p.accentTo}16 100%)`,
                          }}
                        >
                          <div className="flex items-center justify-between mb-4">
                            <span className="font-tech text-[11px] text-[var(--primary)]">
                              {num} · {p.category.toUpperCase()}
                            </span>
                            <span className="font-tech text-[11px] text-[var(--ink-muted)]">
                              {p.year}
                            </span>
                          </div>
                          <h3 className="font-editorial text-3xl font-semibold text-[var(--ink)]">
                            {p.title}
                          </h3>
                          <p className="text-xs text-[var(--ink-muted)] mt-1">{p.subtitle}</p>
                        </div>
                        <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                          {p.summary}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {p.capabilities.map((t) => (
                            <span
                              key={t}
                              className="font-tech text-[11px] px-2.5 py-1 rounded-full bg-[var(--surface)] border border-[var(--outline)] text-[var(--ink-muted)]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="pt-4 border-t border-[var(--outline)] flex items-center justify-between gap-3">
                        <span className="font-tech text-[11px] font-semibold text-[var(--emerald)]">
                          {p.impactMetric}
                        </span>
                        <div className="flex items-center gap-3 shrink-0">
                          {p.liveUrl && (
                            <a
                              href={p.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-bold text-[var(--cyan)] hover:underline"
                            >
                              Live
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <Link
                            href={`/projects/${p.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[var(--primary)] hover:underline"
                          >
                            Case Study
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                )
            )}
          </div>
        </div>
      </section>

      {/* 4. LIVE 3D SHOWCASE BANNER */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pb-20">
        <div
          data-r=""
          className="relative rounded-3xl p-8 sm:p-12 overflow-hidden border border-[#4F46E5]/30 bg-gradient-to-br from-[#191736] via-[#1b1a3d] to-[#0f2442] text-white shadow-[0_24px_60px_rgba(30,27,75,0.22)]"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[#1FB5FF]/22 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 -bottom-24 w-80 h-80 rounded-full bg-[#4F46E5]/28 blur-3xl" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-2 font-tech text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
                <Sparkles className="w-3.5 h-3.5" />
                Interactive Spatial Showcase
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold leading-tight">
                Step Inside the 3D Project Cylinder.
              </h2>
              <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
                Descend through an interactive 3D gallery of all 8 production client platforms with
                responsive motion effects, instant click-to-inspect previews, and optional ambient
                sound — loaded on demand so browsing stays effortless.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Launch3DButton
                label="Launch Live 3D Demo →"
                className="btn-sheen inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#0EA5E9] hover:opacity-95 text-white text-sm font-bold shadow-[0_0_40px_rgba(31,181,255,0.38)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. CAPABILITIES BENTO & EXPERTISE MATRIX */}
      <section
        id="skills"
        className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-20 border-t border-[var(--outline)]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12" data-r="">
          <div className="space-y-3">
            <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
              What I Deliver
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--ink)]">
              End-to-end digital pillars.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--outline)] bg-[var(--surface-low)] text-xs font-bold text-[var(--ink)] hover:border-[var(--primary)]"
            >
              Services &amp; Packages
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/skills"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--outline)] bg-[var(--surface-low)] text-xs font-bold text-[var(--ink)] hover:border-[var(--primary)]"
            >
              Full Expertise Overview
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12" data-stagger-group="">
          {SERVICE_PILLARS.map((pillar) => (
            <SpotlightCard key={pillar.number} data-stagger-item="" className="rounded-2xl p-6">
              <div className="flex flex-col justify-between h-full gap-5">
                <div className="space-y-3">
                  <div
                    className="h-1 w-14 rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${pillar.accentFrom}, ${pillar.accentTo})`,
                    }}
                  />
                  <span className="block font-tech text-xs text-[var(--primary)]">
                    {pillar.number}
                  </span>
                  <h3 className="font-editorial text-2xl font-semibold text-[var(--ink)]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <ul className="space-y-1.5 pt-3 border-t border-[var(--outline)] font-tech text-[11px] text-[var(--ink-muted)]">
                  {pillar.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: pillar.accentTo }}
                      />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-stagger-group="">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} data-stagger-item="" className="glass rounded-2xl p-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-bold text-lg text-[var(--ink)]">{group.title}</h3>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5">{group.tagline}</p>
                </div>
                <span
                  className="w-3 h-3 rounded-full shrink-0 mt-1.5"
                  style={{
                    backgroundColor: group.accent,
                    boxShadow: `0 0 16px ${group.accent}`,
                  }}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-tech text-xs px-3 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--outline)] text-[var(--ink)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. EXPERIENCE HIGHLIGHT */}
      <section
        id="experience"
        className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-20 border-t border-[var(--outline)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4" data-r="">
            <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
              Experience &amp; Leadership
            </span>
            <h2 className="font-editorial text-4xl font-semibold text-[var(--ink)]">
              Roles, leadership &amp; delivery.
            </h2>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
              Shipping production web systems remotely while leading the SafeX Solution student
              chapter at Islamia College University, Peshawar.
            </p>
            <div className="flex flex-wrap gap-4 pt-1">
              <Link
                href="/experience"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--primary)] hover:underline"
              >
                Full Career Timeline
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                Interactive Resume
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-[var(--outline)] border-y border-[var(--outline)]">
            {EXPERIENCES.map((exp) => (
              <div
                key={`${exp.organization}-${exp.role}`}
                data-r=""
                className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
              >
                <div className="sm:col-span-3 space-y-1">
                  <span className="block font-tech text-xs text-[var(--primary)]">
                    {exp.period}
                  </span>
                  <span className="block font-tech text-[11px] text-[var(--ink-muted)]">
                    {exp.location}
                  </span>
                </div>
                <div className="sm:col-span-9 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-[var(--ink)]">{exp.role}</h3>
                    <span className="font-tech text-xs px-2.5 py-0.5 rounded-full bg-[var(--surface-card)] border border-[var(--outline)] text-[var(--ink-muted)]">
                      {exp.organization}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{exp.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PROCESS + "SECURE BY DEFAULT" CARD */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-20 border-t border-[var(--outline)] space-y-12">
        <div className="space-y-8" data-r="">
          <div className="space-y-2">
            <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--emerald)]">
              Simple &amp; Transparent
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
              How we go from idea to live release.
            </h2>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4" data-stagger-group="">
            {PROCESS_STEPS.map((s) => (
              <li
                key={s.step}
                data-stagger-item=""
                className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-lg bg-[#4F46E5]/15 text-[var(--primary)] font-tech text-xs font-bold flex items-center justify-center">
                      {s.step}
                    </span>
                    <span className="font-tech text-[10px] px-2 py-0.5 rounded-full border border-[var(--outline)] text-[var(--ink-muted)]">
                      {s.badge}
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-[var(--ink)]">{s.title}</h3>
                  <p className="text-xs text-[var(--ink-muted)] leading-relaxed">{s.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div
          data-r=""
          className="glass rounded-3xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 font-tech text-xs uppercase tracking-widest text-[var(--emerald)]">
              <ShieldCheck className="w-4 h-4" />
              Security &amp; Quality Standards
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
              Secure by default, from day one.
            </h2>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
              Every platform I deliver ships with tamper-proof server-side pricing, cryptographic
              payment verification, role-based access safety, automated quality checks, and hardened
              browser security protections before going live.
            </p>
          </div>
          <div className="lg:col-span-6 rounded-2xl border border-[var(--outline)] bg-[var(--surface)] p-5 space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--outline)] font-tech text-xs">
              <span className="inline-flex items-center gap-2 text-[var(--ink)]">
                <ShieldCheck className="w-3.5 h-3.5 text-[var(--cyan)]" />
                Release Pipeline
              </span>
              <span className="px-2 py-0.5 rounded bg-[var(--surface-card)] text-[var(--emerald)]">
                All Checks Passed
              </span>
            </div>
            <ol className="space-y-2.5 text-xs">
              {[
                ["Clean Architecture", "Maintainable, well-structured foundation built to scale."],
                ["Payment & Fraud Safety", "Cryptographic confirmation & duplicate-charge prevention."],
                ["Automated Verification", "Real-world booking and checkout scenarios verified end to end."],
                ["Speed & Search Readiness", "Fast mobile loads, preserved links & local search visibility."],
                ["Smooth Live Launch", "Zero-downtime rollout with full client ownership handover."],
              ].map(([title, desc]) => (
                <li key={title} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[var(--emerald)]/15 text-[var(--emerald)] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </span>
                  <div>
                    <strong className="text-[var(--ink)]">{title}</strong>
                    <span className="block text-[var(--ink-muted)]">{desc}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 8. RECOGNITION & CREDENTIALS */}
      <RecognitionSection />

      {/* 9. LATEST INSIGHTS */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-20 border-t border-[var(--outline)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10" data-r="">
          <div className="space-y-2">
            <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
              Insights &amp; Journal
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
              Lessons from live client platforms.
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--outline)] bg-[var(--surface-low)] text-sm font-bold text-[var(--ink)] hover:border-[var(--primary)] shrink-0"
          >
            All Articles
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-stagger-group="">
          {BLOG_POSTS.map((post) => (
            <SpotlightCard key={post.slug} data-stagger-item="" className="rounded-2xl p-6">
              <div className="flex flex-col justify-between h-full gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-tech text-[11px]">
                    <span className="text-[var(--primary)]">{post.category}</span>
                    <span className="inline-flex items-center gap-1 text-[var(--ink-muted)]">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl font-semibold text-[var(--ink)] leading-snug">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-[var(--primary)] transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--primary)] hover:underline pt-3 border-t border-[var(--outline)]"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Read Article →
                </Link>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* 10. CLOSING CTA */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-4 pb-6">
        <div
          data-r=""
          className="glass rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--cyan)]">
              Ready When You Are
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
              Have a project or partnership in mind?
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-muted)]">
              Share what you&apos;re building and receive a clear plan, timeline, and written
              estimate within one working day.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/contact"
              className="btn-sheen inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-bold shadow-[0_0_32px_rgba(79,70,229,0.42)]"
            >
              <span>Book a Call or Request Estimate</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl border border-[var(--outline)] bg-[var(--surface)] text-sm font-bold text-[var(--ink)] hover:border-[var(--primary)] transition-colors"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
