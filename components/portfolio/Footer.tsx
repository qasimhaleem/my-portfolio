"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Download, Mail, Phone, Sparkles } from "lucide-react";
import { GitHubIcon } from "./GitHubIcon";
import { PROFILE, PROJECTS } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--outline)] bg-[var(--surface-low)]/60">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-10">
        <div className="glass rounded-3xl p-7 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#1FB5FF] text-white inline-flex items-center justify-center font-tech text-sm font-bold">
                {PROFILE.initials}
              </span>
              <div>
                <p className="font-bold text-base text-[var(--ink)]">{PROFILE.name}</p>
                <p className="font-tech text-xs text-[var(--primary)]">
                  {PROFILE.role}
                </p>
              </div>
            </div>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed max-w-md">
              Architecting production Next.js 16, React 19, TypeScript, Node.js, and Laravel 13
              platforms — multi-gateway payments, live aviation APIs, real-time auctions, and AI web apps.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={PROFILE.cvUrl}
                download
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-bold transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Download CV (PDF)
              </a>
              <button
                type="button"
                onClick={() => window.__openAiAgent?.()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[var(--outline)] bg-[var(--surface)] text-xs font-semibold text-[var(--ink)] hover:border-[var(--cyan)] transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-[var(--cyan)]" />
                Ask Qasim AI
              </button>
            </div>
          </div>

          {/* Featured Work Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-tech text-xs uppercase tracking-[0.16em] text-[var(--primary)]">
              Flagship Work
            </h4>
            <ul className="space-y-2 text-sm text-[var(--ink-muted)]">
              {PROJECTS.slice(0, 5).map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="hover:text-[var(--ink)] transition-colors inline-flex items-center gap-1"
                  >
                    {p.title}
                    <ArrowUpRight className="w-3 h-3 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-tech text-xs uppercase tracking-[0.16em] text-[var(--primary)]">
              Explore
            </h4>
            <ul className="space-y-2 text-sm text-[var(--ink-muted)]">
              <li><Link href="/" className="hover:text-[var(--ink)]">Home</Link></li>
              <li><Link href="/projects" className="hover:text-[var(--ink)]">All Projects</Link></li>
              <li><Link href="/about" className="hover:text-[var(--ink)]">About &amp; Resume</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--ink)]">Book a Call</Link></li>
              <li>
                <button
                  type="button"
                  onClick={() => window.__open3DDemo?.()}
                  className="hover:text-[var(--cyan)] transition-colors"
                >
                  Live 3D Showcase
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-tech text-xs uppercase tracking-[0.16em] text-[var(--primary)]">
              Connect
            </h4>
            <ul className="space-y-2.5 text-sm text-[var(--ink-muted)]">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 hover:text-[var(--ink)] break-all"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0 text-[var(--cyan)]" />
                  Email
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[var(--ink)]"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0 text-[#10B981]" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[var(--ink)]"
                >
                  <GitHubIcon className="w-3.5 h-3.5 shrink-0 text-[var(--primary)]" />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.safexProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--ink)]"
                >
                  SafeX Profile
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* SafeX-style Monumental Brand Wordmark */}
        <div
          aria-hidden="true"
          className="mt-10 select-none text-center font-editorial font-bold tracking-[-0.04em] leading-[0.86] text-[clamp(4.2rem,15vw,13rem)] text-transparent bg-clip-text bg-gradient-to-b from-[var(--ink)]/20 via-[var(--primary)]/18 to-transparent"
        >
          QASIM
        </div>

        <div className="mt-6 pt-6 border-t border-[var(--outline)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--ink-muted)] font-tech">
          <p>© {new Date().getFullYear()} {PROFILE.name}. Built with Next.js 16, GSAP, Lenis &amp; Three.js.</p>
          <p>{PROFILE.location} · {PROFILE.timezone}</p>
        </div>
      </div>
    </footer>
  );
}
