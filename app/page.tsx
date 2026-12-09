import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  GitBranch,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { GitHubIcon } from "@/components/portfolio/GitHubIcon";
import {
  EXPERIENCES,
  PROCESS_STEPS,
  PROFILE,
  PROJECTS,
  SERVICE_PILLARS,
  SKILL_GROUPS,
} from "@/data/portfolio";
import { OrbitalShowcase } from "@/components/portfolio/OrbitalShowcase";
import { AskAiButton, Launch3DButton } from "@/components/portfolio/Launch3DButton";
import { RecognitionSection } from "@/components/portfolio/RecognitionDialog";

export default function HomePage() {
  const featured = PROJECTS.filter((p) => p.featured);
  const [heroProject, secondProject, thirdProject] = featured;

  return (
    <div className="relative overflow-x-clip">
      {/* =================================================================
          1. HERO SECTION (Aether Editorial 12-Col + SafeX Counters & Orbit)
          ================================================================= */}
      <section className="relative max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 sm:pt-16 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Editorial Intro (7 cols) */}
          <div className="lg:col-span-7 space-y-7">
            <div
              data-hero-stagger=""
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass text-xs font-tech text-[var(--ink)]"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]" />
              </span>
              <span>{PROFILE.availability}</span>
            </div>

            <div className="space-y-4">
              <h1
                data-hero-stagger=""
                className="font-editorial text-[clamp(2.7rem,5.5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-[var(--ink)] text-balance"
              >
                Architecting{" "}
                <span className="text-gradient-brand">Resilient Full-Stack</span>{" "}
                Platforms &amp; Expressive Interfaces.
              </h1>
              <p
                data-hero-stagger=""
                className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed max-w-2xl"
              >
                I&apos;m <strong className="text-[var(--ink)]">{PROFILE.name}</strong> —{" "}
                {PROFILE.subheadline}
              </p>
            </div>

            {/* Skill Chips */}
            <div data-hero-stagger="" className="flex flex-wrap gap-2">
              {[
                "Next.js 16 & React 19",
                "TypeScript",
                "Laravel 13 & PHP 8.3+",
                "Stripe · PayPal · PixelPay",
                "Duffel Air API v2",
                "Socket.io & Gemini AI",
              ].map((chip) => (
                <span
                  key={chip}
                  className="font-tech text-[11px] px-3 py-1 rounded-full bg-[var(--surface-low)] border border-[var(--outline)] text-[var(--ink-muted)]"
                >
                  {chip}
                </span>
              ))}
            </div>

            {/* Primary & Interactive CTAs */}
            <div data-hero-stagger="" className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-bold transition-all shadow-[0_0_32px_rgba(79,70,229,0.45)]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Launch3DButton label="Live 3D Showcase" />
              <a
                href={PROFILE.cvUrl}
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--outline)] bg-[var(--surface-low)] text-sm font-bold text-[var(--ink)] hover:border-[var(--primary)] transition-colors"
              >
                <Download className="w-4 h-4 text-[var(--primary)]" />
                <span>CV (PDF)</span>
              </a>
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
              <span className="text-[#10B981]">NAVTTC MERN Grade A+</span>
              <span>·</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--primary)]"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                github.com/qasimhaleem
              </a>
            </div>
          </div>

          {/* Right SafeX-Inspired Orbital Visual (5 cols) */}
          <div data-hero-stagger="" className="lg:col-span-5 flex flex-col items-center">
            <OrbitalShowcase />
          </div>
        </div>

        {/* Animated Stat Counters Bar (SafeX-style) */}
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

      {/* =================================================================
          2. INFINITE TECH MARQUEE RIBBON (SafeX Style)
          ================================================================= */}
      <section
        aria-label="Core technology stack"
        className="border-y border-[var(--outline)] bg-[var(--surface-low)]/60 py-5"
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

      {/* =================================================================
          3. SELECTED WORK (Aether Editorial Asymmetric Grid)
          ================================================================= */}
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
              Case studies in full-stack architecture.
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
          {/* Featured Project 1 — Full-Width 12-Col Editorial Split */}
          {heroProject && (
            <article
              data-r=""
              className="surface-card rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div
                className="lg:col-span-6 rounded-2xl p-7 sm:p-9 min-h-[280px] flex flex-col justify-between relative overflow-hidden border border-[var(--outline)]"
                style={{
                  background: `linear-gradient(135deg, ${heroProject.accentFrom}30 0%, ${heroProject.accentTo}20 50%, var(--surface) 100%)`,
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-tech text-xs px-3 py-1 rounded-full bg-[var(--surface)]/85 border border-[var(--outline)] text-[var(--cyan)]">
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
                <div className="font-tech text-xs text-[#10B981]">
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
                      <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-1" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {heroProject.stack.slice(0, 7).map((s) => (
                    <span
                      key={s}
                      className="font-tech text-[11px] px-2.5 py-1 rounded-full bg-[var(--surface)] border border-[var(--outline)] text-[var(--ink-muted)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="pt-3 border-t border-[var(--outline)] flex items-center justify-between">
                  <Link
                    href={`/projects/${heroProject.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--primary)] hover:underline"
                  >
                    Read Full Case Study
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <AskAiButton
                    prefill="Tell me about AeroDesk architecture"
                    label="Ask AI about AeroDesk"
                  />
                </div>
              </div>
            </article>
          )}

          {/* Featured Projects 2 & 3 — Asymmetric 7 + 5 Split (Aether Stitch) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            {[
              { p: secondProject, span: "lg:col-span-7", num: "02" },
              { p: thirdProject, span: "lg:col-span-5", num: "03" },
            ].map(
              ({ p, span, num }) =>
                p && (
                  <article
                    key={p.slug}
                    data-r=""
                    className={`${span} surface-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6`}
                  >
                    <div className="space-y-4">
                      <div
                        className="rounded-2xl p-6 border border-[var(--outline)]"
                        style={{
                          background: `linear-gradient(135deg, ${p.accentFrom}25 0%, ${p.accentTo}18 100%)`,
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
                        {p.stack.slice(0, 6).map((t) => (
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
                      <span className="font-tech text-[11px] text-[#10B981]">
                        {p.impactMetric}
                      </span>
                      <Link
                        href={`/projects/${p.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[var(--primary)] hover:underline shrink-0"
                      >
                        Case Study
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                )
            )}
          </div>
        </div>
      </section>

      {/* =================================================================
          4. LIVE 3D SHOWCASE BANNER (SafeX-Inspired Interactive Feature)
          ================================================================= */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pb-20">
        <div
          data-r=""
          className="relative rounded-3xl p-8 sm:p-12 overflow-hidden border border-[#4F46E5]/35 bg-gradient-to-br from-[#131224] via-[#171630] to-[#0d192c] text-white"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[#1FB5FF]/20 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 -bottom-24 w-80 h-80 rounded-full bg-[#4F46E5]/25 blur-3xl" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-2 font-tech text-xs uppercase tracking-[0.18em] text-[#1FB5FF]">
                <Sparkles className="w-3.5 h-3.5" />
                Interactive WebGL Experience
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold leading-tight">
                Step Inside the 3D Project Cylinder.
              </h2>
              <p className="text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
                Built with Three.js, procedural 2D-to-3D CanvasTextures, custom GLSL velocity
                shaders, raycasting card selection, and optional Web Audio ambient sound —
                lazy-loaded on demand so your browsing stays instant.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Launch3DButton
                label="Launch Live 3D Demo →"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#0EA5E9] hover:opacity-95 text-white text-sm font-bold shadow-[0_0_40px_rgba(31,181,255,0.4)] transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          5. CAPABILITIES BENTO & SKILLS MATRIX (SafeX + Aether)
          ================================================================= */}
      <section
        id="skills"
        className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-20 border-t border-[var(--outline)]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12" data-r="">
          <div className="space-y-3">
            <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
              What I Build &amp; Core Stack
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--ink)]">
              End-to-end engineering pillars.
            </h2>
          </div>
          <p className="text-sm text-[var(--ink-muted)] max-w-md">
            From pixel-accurate glassmorphic frontends to cryptographic payment webhooks, real-time
            WebSockets, and edge cloud deployments.
          </p>
        </div>

        {/* 4 Service Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {SERVICE_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              data-r=""
              className="surface-card rounded-2xl p-6 flex flex-col justify-between gap-5 relative overflow-hidden"
            >
              <div
                className="h-1 w-14 rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${pillar.accentFrom}, ${pillar.accentTo})`,
                }}
              />
              <div className="space-y-2.5">
                <span className="font-tech text-xs text-[var(--primary)]">{pillar.number}</span>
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
            </article>
          ))}
        </div>

        {/* Technical Skills Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              data-r=""
              className="glass rounded-2xl p-6 space-y-4"
            >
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

      {/* =================================================================
          6. EXPERIENCE HIGHLIGHT (Aether Clean Editorial Timeline)
          ================================================================= */}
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
              engineering chapter at Islamia College University, Peshawar.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--primary)] hover:underline pt-1"
            >
              Full Resume &amp; Education
              <ArrowUpRight className="w-4 h-4" />
            </Link>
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
                    <span className="font-tech text-xs px-2.5 py-0.5 rounded-full bg-[var(--surface-low)] border border-[var(--outline)] text-[var(--ink-muted)]">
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

      {/* =================================================================
          7. PROCESS + "SECURE BY DEFAULT" CARD (SafeX Signature Pair)
          ================================================================= */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-20 border-t border-[var(--outline)] space-y-12">
        {/* 5-Step Process */}
        <div className="space-y-8" data-r="">
          <div className="space-y-2">
            <span className="font-tech text-xs uppercase tracking-[0.18em] text-[#10B981]">
              Simple &amp; Transparent
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
              How we go from idea to live release.
            </h2>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PROCESS_STEPS.map((s) => (
              <li
                key={s.step}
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

        {/* SafeX-Style "Secure by Default, From First Commit" Card */}
        <div
          data-r=""
          className="glass rounded-3xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 font-tech text-xs uppercase tracking-widest text-[#10B981]">
              <ShieldCheck className="w-4 h-4" />
              Security &amp; Engineering Hygiene
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
              Secure by default, from the first commit.
            </h2>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
              Every system I ship incorporates server-side pricing validation, timing-safe
              HMAC-SHA256/512 webhook verification, RBAC/JWT rotation, automated Pest/PHPUnit tests,
              and hardened HTTP security headers before hitting production.
            </p>
          </div>
          <div className="lg:col-span-6 rounded-2xl border border-[var(--outline)] bg-[var(--surface)] p-5 space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--outline)] font-tech text-xs">
              <span className="inline-flex items-center gap-2 text-[var(--ink)]">
                <GitBranch className="w-3.5 h-3.5 text-[#1FB5FF]" />
                main
              </span>
              <code className="px-2 py-0.5 rounded bg-[var(--surface-low)] text-[var(--primary)]">
                a3f9c1e · verified
              </code>
            </div>
            <ol className="space-y-2.5 text-xs">
              {[
                ["Typed Architecture", "Strict TypeScript / PHP 8.3+ contracts from day one."],
                ["HMAC & Webhook Safety", "Timing-safe cryptographic proofs & idempotency keys."],
                ["Automated Testing", "Pest & PHPUnit feature tests mocking API edge cases."],
                ["SEO & Security Headers", "CSP, JSON-LD Schema, 301 redirects & Lighthouse 90+."],
                ["Zero-Downtime Deploy", "Shipped cleanly to Vercel, Wasmer Edge, or VPS."],
              ].map(([title, desc]) => (
                <li key={title} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#10B981]/18 text-[#10B981] flex items-center justify-center shrink-0 mt-0.5">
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

      {/* =================================================================
          8. RECOGNITION & CREDENTIALS (<dialog> Modal)
          ================================================================= */}
      <RecognitionSection />

      {/* =================================================================
          9. CLOSING PROJECT ESTIMATE CTA (SafeX-Style)
          ================================================================= */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 pb-6">
        <div
          data-r=""
          className="glass rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--cyan)]">
              Ready When You Are
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
              Have a project or engineering role in mind?
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-muted)]">
              Share what you&apos;re building and get a clear technical plan, timeline, and written
              estimate within one working day.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-bold shadow-[0_0_32px_rgba(79,70,229,0.45)] transition-colors"
            >
              <span>Book a Call or Request Estimate</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <AskAiButton prefill="How can I hire Muhammad Qasim?" label="Chat with Qasim AI" />
          </div>
        </div>
      </section>
    </div>
  );
}
