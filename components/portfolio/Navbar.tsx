"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Box,
  Download,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS, SKILL_GROUPS } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About & Resume" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const projMatches = PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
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
      type: "Skills",
      title: g.title,
      sub: g.items.slice(0, 4).join(" · "),
      href: "/#skills",
    }));

    return [...projMatches, ...skillMatches].slice(0, 6);
  }, [query]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-xl">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          href="/"
          className="inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-lg"
        >
          <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#1FB5FF] text-white inline-flex items-center justify-center font-tech text-xs font-semibold shadow-[0_0_24px_rgba(79,70,229,0.45)] group-hover:scale-105 transition-transform">
            {PROFILE.initials}
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-bold tracking-tight text-[var(--ink)]">
              {PROFILE.name}
            </span>
            <span className="font-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              Full-Stack Engineer
            </span>
          </div>
        </Link>

        {/* SafeX-style Instant Search */}
        <div className="relative hidden md:block w-56 lg:w-64">
          <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-[var(--outline)] bg-[var(--surface-low)]/80 focus-within:border-[var(--primary)] transition-colors">
            <Search className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
              placeholder="Search projects, stack…"
              aria-label="Search portfolio"
              className="w-full bg-transparent text-xs text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
            />
          </div>
          {searchFocused && query.trim().length > 0 && (
            <div
              role="listbox"
              className="absolute left-0 right-0 mt-2 rounded-xl glass p-1.5 z-50"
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
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-[var(--surface-high)] transition-colors flex flex-col gap-0.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[var(--ink)]">{r.title}</span>
                      <span className="font-tech text-[10px] uppercase text-[var(--primary)]">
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

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors ${
                  active
                    ? "font-bold text-[var(--primary)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.__open3DDemo?.()}
            className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--outline)] bg-[var(--surface-low)] text-xs font-semibold text-[var(--ink)] hover:border-[var(--cyan)] transition-colors"
          >
            <Box className="w-3.5 h-3.5 text-[var(--cyan)]" />
            3D Reel
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark or light theme"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--outline)] bg-[var(--surface-low)] text-[var(--ink)] hover:border-[var(--primary)] transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-[#C3C0FF]" />
            ) : (
              <Moon className="w-4 h-4 text-[#3525CD]" />
            )}
          </button>

          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-bold transition-colors shadow-[0_0_24px_rgba(79,70,229,0.35)]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--outline)] bg-[var(--surface-low)] text-[var(--ink)]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--outline)] bg-[var(--surface)] px-5 py-5 space-y-4">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-low)]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-2.5 pt-2 border-t border-[var(--outline)]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                window.__open3DDemo?.();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[var(--outline)] text-xs font-semibold text-[var(--ink)]"
            >
              <Box className="w-3.5 h-3.5 text-[var(--cyan)]" />
              Launch 3D Showcase
            </button>
            <a
              href={PROFILE.cvUrl}
              download
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#4F46E5] text-white text-xs font-semibold"
            >
              <Download className="w-3.5 h-3.5" />
              Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
