"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Box,
  Briefcase,
  ChevronDown,
  Download,
  FileText,
  Layers,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  User,
  X,
} from "lucide-react";
import {
  BLOG_POSTS,
  PROFILE,
  PROJECTS,
  SERVICE_PILLARS,
  SKILL_GROUPS,
} from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";
import { BrandLogo } from "./BrandLogo";

type MenuKey = "work" | "services" | "profile" | null;

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  const handleEnter = (key: MenuKey) => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpenMenu(key);
  };

  const handleLeave = () => {
    closeTimer.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 130);
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const projMatches = PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.capabilities.some((s) => s.toLowerCase().includes(q))
    ).map((p) => ({
      type: "Project",
      title: p.title,
      sub: p.subtitle,
      href: `/projects/${p.slug}`,
    }));

    const skillMatches = SKILL_GROUPS.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.items.some((i) => i.toLowerCase().includes(q))
    ).map((g) => ({
      type: "Expertise",
      title: g.title,
      sub: g.items.slice(0, 3).join(" · "),
      href: "/skills",
    }));

    const blogMatches = BLOG_POSTS.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.tags.some((t) => t.toLowerCase().includes(q))
    ).map((b) => ({
      type: "Journal",
      title: b.title,
      sub: b.category,
      href: `/blog/${b.slug}`,
    }));

    return [...projMatches, ...blogMatches, ...skillMatches].slice(0, 7);
  }, [query]);

  const isWorkActive = pathname.startsWith("/projects");
  const isServicesActive =
    pathname.startsWith("/services") || pathname.startsWith("/skills");
  const isProfileActive =
    pathname.startsWith("/about") ||
    pathname.startsWith("/experience") ||
    pathname.startsWith("/resume") ||
    pathname.startsWith("/blog");

  return (
    <header className="sticky top-3 z-50 w-full px-3 sm:px-6 lg:px-8 pointer-events-none">
      <div className="max-w-[1360px] mx-auto pointer-events-auto relative">
        {/* Floating Rounded Pill Glass Navbar */}
        <div className="glass rounded-[22px] lg:rounded-full px-4 sm:px-5 lg:px-6 h-[68px] flex items-center justify-between gap-3">
          {/* Minimalist Q Logo + QASiM Lockup */}
          <Link
            href="/"
            className="inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-full pr-2 shrink-0"
          >
            <BrandLogo
              size={38}
              className="shrink-0 shadow-[0_6px_20px_rgba(79,70,229,0.35)] rounded-[11px] group-hover:scale-105 group-hover:-rotate-3 transition-transform duration-300"
            />
            <div className="flex flex-col leading-none">
              <span className="font-editorial text-xl font-bold tracking-tight text-[var(--ink)] flex items-center gap-1.5">
                QASiM
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[var(--emerald)]"
                  title="Available for select 2026 projects"
                />
              </span>
              <span className="font-tech text-[9.5px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mt-0.5">
                Software Engineer
              </span>
            </div>
          </Link>

          {/* Center Navigation with Hover Mega-Dropdowns */}
          <nav
            aria-label="Primary"
            className="hidden xl:flex items-center gap-1.5"
            onMouseLeave={handleLeave}
          >
            <Link
              href="/"
              onMouseEnter={() => handleEnter(null)}
              className={`px-3.5 py-2 rounded-full text-sm transition-colors ${
                pathname === "/"
                  ? "bg-[var(--surface-card)] font-bold text-[var(--primary)]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-card)]/60"
              }`}
            >
              Home
            </Link>

            {/* WORK Hover Dropdown Trigger */}
            <div
              className="relative"
              onMouseEnter={() => handleEnter("work")}
            >
              <Link
                href="/projects"
                aria-expanded={openMenu === "work"}
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm transition-colors ${
                  isWorkActive || openMenu === "work"
                    ? "bg-[var(--surface-card)] font-bold text-[var(--primary)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-card)]/60"
                }`}
              >
                <span>Work</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === "work" ? "rotate-180" : ""
                  }`}
                />
              </Link>

              {/* WORK Mega-Dropdown Panel */}
              <div
                onMouseEnter={() => handleEnter("work")}
                className={`absolute left-1/2 -translate-x-1/2 top-full pt-3.5 w-[580px] transition-all duration-200 origin-top ${
                  openMenu === "work"
                    ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                    : "opacity-0 -translate-y-2 scale-[0.98] pointer-events-none"
                }`}
              >
                <div className="glass rounded-3xl p-5 grid grid-cols-12 gap-4">
                  <div className="col-span-7 space-y-1.5">
                    <p className="font-tech text-[10px] uppercase tracking-[0.18em] text-[var(--primary)] px-2.5 pb-1">
                      Flagship Case Studies
                    </p>
                    {PROJECTS.slice(0, 4).map((p) => (
                      <Link
                        key={p.slug}
                        href={`/projects/${p.slug}`}
                        onClick={() => setOpenMenu(null)}
                        className="group/item flex items-start gap-3 p-2.5 rounded-xl hover:bg-[var(--surface-card)] transition-colors"
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0"
                          style={{ background: p.accentTo }}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-[var(--ink)] group-hover/item:text-[var(--primary)] transition-colors">
                              {p.title}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all text-[var(--primary)]" />
                          </div>
                          <p className="text-xs text-[var(--ink-muted)] truncate">
                            {p.subtitle}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="col-span-5 flex flex-col justify-between gap-3">
                    <div className="rounded-2xl p-4 bg-gradient-to-br from-[#191736] via-[#211d4a] to-[#0f2442] text-white space-y-2.5 border border-[#4F46E5]/30">
                      <span className="inline-flex items-center gap-1.5 font-tech text-[10px] uppercase tracking-wider text-[#38BDF8]">
                        <Box className="w-3.5 h-3.5" />
                        Interactive
                      </span>
                      <p className="font-editorial text-xl font-semibold leading-snug">
                        3D Project Cylinder
                      </p>
                      <p className="text-[11px] text-white/75 leading-relaxed">
                        Explore all {PROJECTS.length} live platforms in an interactive 3D reel.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          window.__open3DDemo?.();
                        }}
                        className="w-full mt-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold transition-colors"
                      >
                        Launch 3D Reel
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <Link
                      href="/projects"
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-[var(--outline)] bg-[var(--surface)] text-xs font-bold text-[var(--ink)] hover:border-[var(--primary)] transition-colors"
                    >
                      <span>View All {PROJECTS.length} Projects</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--primary)]" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* SERVICES Hover Dropdown Trigger */}
            <div
              className="relative"
              onMouseEnter={() => handleEnter("services")}
            >
              <Link
                href="/services"
                aria-expanded={openMenu === "services"}
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm transition-colors ${
                  isServicesActive || openMenu === "services"
                    ? "bg-[var(--surface-card)] font-bold text-[var(--primary)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-card)]/60"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === "services" ? "rotate-180" : ""
                  }`}
                />
              </Link>

              {/* SERVICES Mega-Dropdown Panel */}
              <div
                onMouseEnter={() => handleEnter("services")}
                className={`absolute left-1/2 -translate-x-1/2 top-full pt-3.5 w-[520px] transition-all duration-200 origin-top ${
                  openMenu === "services"
                    ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                    : "opacity-0 -translate-y-2 scale-[0.98] pointer-events-none"
                }`}
              >
                <div className="glass rounded-3xl p-5 space-y-4">
                  <div className="grid grid-cols-2 gap-2.5">
                    {SERVICE_PILLARS.map((pillar) => (
                      <Link
                        key={pillar.number}
                        href="/services"
                        onClick={() => setOpenMenu(null)}
                        className="group/item p-3 rounded-2xl border border-transparent hover:border-[var(--outline)] hover:bg-[var(--surface-card)] transition-all space-y-1"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-tech text-[10px] text-[var(--primary)]">
                            {pillar.number}
                          </span>
                          <span
                            className="w-6 h-1 rounded-full"
                            style={{
                              background: `linear-gradient(90deg, ${pillar.accentFrom}, ${pillar.accentTo})`,
                            }}
                          />
                        </div>
                        <p className="text-sm font-bold text-[var(--ink)] group-hover/item:text-[var(--primary)] transition-colors">
                          {pillar.title}
                        </p>
                        <p className="text-[11px] text-[var(--ink-muted)] line-clamp-2">
                          {pillar.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                  <div className="pt-3 border-t border-[var(--outline)] flex items-center justify-between gap-2">
                    <Link
                      href="/skills"
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ink)] hover:text-[var(--primary)]"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[var(--cyan)]" />
                      Core Expertise Matrix
                    </Link>
                    <Link
                      href="/services"
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[var(--primary)] hover:underline"
                    >
                      Packages &amp; FAQ
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* PROFILE Hover Dropdown Trigger */}
            <div
              className="relative"
              onMouseEnter={() => handleEnter("profile")}
            >
              <Link
                href="/about"
                aria-expanded={openMenu === "profile"}
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm transition-colors ${
                  isProfileActive || openMenu === "profile"
                    ? "bg-[var(--surface-card)] font-bold text-[var(--primary)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-card)]/60"
                }`}
              >
                <span>Profile</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === "profile" ? "rotate-180" : ""
                  }`}
                />
              </Link>

              {/* PROFILE Dropdown Panel */}
              <div
                onMouseEnter={() => handleEnter("profile")}
                className={`absolute left-1/2 -translate-x-1/2 top-full pt-3.5 w-[290px] transition-all duration-200 origin-top ${
                  openMenu === "profile"
                    ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                    : "opacity-0 -translate-y-2 scale-[0.98] pointer-events-none"
                }`}
              >
                <div className="glass rounded-3xl p-3 space-y-1">
                  {[
                    { href: "/about", label: "About Me", desc: "Story, education & credentials", Icon: User },
                    { href: "/experience", label: "Experience", desc: "Career timeline & SafeX leadership", Icon: Briefcase },
                    { href: "/resume", label: "Interactive Resume", desc: "Print-ready CV & download", Icon: FileText },
                    { href: "/blog", label: "Insights & Journal", desc: "Lessons from live platforms", Icon: BookOpen },
                  ].map(({ href, label, desc, Icon }) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setOpenMenu(null)}
                      className="group/item flex items-center gap-3 p-2.5 rounded-2xl hover:bg-[var(--surface-card)] transition-colors"
                    >
                      <span className="w-8 h-8 rounded-xl bg-[var(--surface)] border border-[var(--outline)] flex items-center justify-center text-[var(--primary)] shrink-0 group-hover/item:border-[var(--primary)] transition-colors">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[var(--ink)]">{label}</p>
                        <p className="text-[11px] text-[var(--ink-muted)] truncate">{desc}</p>
                      </div>
                    </Link>
                  ))}
                  <div className="pt-2 mt-1 border-t border-[var(--outline)]">
                    <a
                      href={PROFILE.cvUrl}
                      download
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--outline)] hover:border-[var(--primary)] text-xs font-bold text-[var(--ink)] transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 text-[var(--primary)]" />
                      Download Official CV (PDF)
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              onMouseEnter={() => handleEnter(null)}
              className={`px-3.5 py-2 rounded-full text-sm transition-colors ${
                pathname === "/contact"
                  ? "bg-[var(--surface-card)] font-bold text-[var(--primary)]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-card)]/60"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Controls: Rounded Search, 3D Pill, Theme Toggle & CTA */}
          <div className="flex items-center gap-2">
            {/* Compact Instant Search */}
            <div className="relative hidden md:block w-44 lg:w-52">
              <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-[var(--outline)] bg-[var(--surface)]/85 focus-within:border-[var(--primary)] transition-colors">
                <Search className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
                  placeholder="Search…"
                  aria-label="Search portfolio"
                  className="w-full bg-transparent text-xs text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
                />
              </div>
              {searchFocused && query.trim().length > 0 && (
                <div
                  role="listbox"
                  className="absolute right-0 w-72 mt-2.5 rounded-2xl glass p-2 z-50"
                >
                  {results.length === 0 ? (
                    <p className="px-3 py-2 text-xs text-[var(--ink-muted)]">
                      No match for &ldquo;{query}&rdquo;
                    </p>
                  ) : (
                    results.map((r, idx) => (
                      <button
                        key={`${r.href}-${idx}`}
                        type="button"
                        onMouseDown={() => {
                          setQuery("");
                          router.push(r.href);
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl hover:bg-[var(--surface-high)] transition-colors flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[var(--ink)] truncate">
                            {r.title}
                          </span>
                          <span className="font-tech text-[10px] uppercase text-[var(--primary)] shrink-0">
                            {r.type}
                          </span>
                        </div>
                        <span className="text-[11px] text-[var(--ink-muted)] truncate">
                          {r.sub}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => window.__open3DDemo?.()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[var(--outline)] bg-[var(--surface)] text-xs font-semibold text-[var(--ink)] hover:border-[var(--cyan)] transition-colors"
            >
              <Layers className="w-3.5 h-3.5 text-[var(--cyan)]" />
              <span>3D</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark or light theme"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--outline)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--primary)] transition-all hover:rotate-12"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-[#C3C0FF]" />
              ) : (
                <Moon className="w-4 h-4 text-[#3525CD]" />
              )}
            </button>

            <Link
              href="/contact"
              className="btn-sheen hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs sm:text-sm font-bold shadow-[0_6px_22px_rgba(79,70,229,0.38)]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--outline)] bg-[var(--surface)] text-[var(--ink)]"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Rounded Mobile / Tablet Floating Drawer */}
        {mobileOpen && (
          <div className="xl:hidden mt-2.5 glass rounded-3xl p-5 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { href: "/", label: "Home" },
                { href: "/projects", label: "Work" },
                { href: "/services", label: "Services" },
                { href: "/skills", label: "Expertise" },
                { href: "/experience", label: "Experience" },
                { href: "/about", label: "About" },
                { href: "/blog", label: "Journal" },
                { href: "/resume", label: "Resume" },
                { href: "/contact", label: "Contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                    (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href))
                      ? "border-[var(--primary)] bg-[var(--surface-card)] text-[var(--primary)]"
                      : "border-transparent text-[var(--ink)] hover:bg-[var(--surface-card)]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap gap-2.5 pt-3 border-t border-[var(--outline)]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  window.__open3DDemo?.();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[var(--outline)] text-xs font-semibold text-[var(--ink)]"
              >
                <Box className="w-3.5 h-3.5 text-[var(--cyan)]" />
                Launch 3D Showcase
              </button>
              <a
                href={PROFILE.cvUrl}
                download
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#4F46E5] text-white text-xs font-semibold"
              >
                <Download className="w-3.5 h-3.5" />
                Download CV
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
