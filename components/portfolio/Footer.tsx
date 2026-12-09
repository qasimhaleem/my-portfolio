"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Download, Mail, Phone, Sparkles } from "lucide-react";
import { InteractiveWordmark } from "./InteractiveWordmark";
import { PROFILE, PROJECTS } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--outline)] bg-[var(--surface-card)]/60">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-10">
        <div className="glass rounded-3xl p-7 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#1FB5FF] text-white inline-flex items-center justify-center font-tech text-sm font-bold shadow-[0_0_24px_rgba(79,70,229,0.35)]">
                {PROFILE.initials}
              </span>
              <div>
                <p className="font-bold text-base text-[var(--ink)]">{PROFILE.name}</p>
                <p className="font-tech text-xs text-[var(--primary)]">{PROFILE.role}</p>
              </div>
            </div>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed max-w-md">
              Building high-converting web platforms, multi-provider global checkouts, live travel
              portals, real-time marketplaces, and intelligent customer experiences worldwide.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={PROFILE.cvUrl}
                download
                className="btn-sheen inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-bold"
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
                    className="hover:text-[var(--primary)] transition-colors inline-flex items-center gap-1"
                  >
                    {p.title}
                    <ArrowUpRight className="w-3 h-3 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* All Pages Navigation */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-tech text-xs uppercase tracking-[0.16em] text-[var(--primary)]">
              Pages
            </h4>
            <ul className="space-y-2 text-sm text-[var(--ink-muted)]">
              <li><Link href="/projects" className="hover:text-[var(--primary)] transition-colors">Projects</Link></li>
              <li><Link href="/services" className="hover:text-[var(--primary)] transition-colors">Services</Link></li>
              <li><Link href="/experience" className="hover:text-[var(--primary)] transition-colors">Experience</Link></li>
              <li><Link href="/skills" className="hover:text-[var(--primary)] transition-colors">Expertise</Link></li>
              <li><Link href="/blog" className="hover:text-[var(--primary)] transition-colors">Journal</Link></li>
              <li><Link href="/resume" className="hover:text-[var(--primary)] transition-colors">Resume</Link></li>
              <li><Link href="/about" className="hover:text-[var(--primary)] transition-colors">About</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--primary)] transition-colors">Book a Call</Link></li>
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
                  <Phone className="w-3.5 h-3.5 shrink-0 text-[var(--emerald)]" />
                  WhatsApp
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
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 hover:text-[var(--primary)]"
                >
                  Book a Call
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Interactive Kinetic Particle Wordmark (SafeX Stipple Dispersion Style) */}
        <InteractiveWordmark text="QASiM" />

        <div className="mt-4 pt-6 border-t border-[var(--outline)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--ink-muted)] font-tech">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <p>
            {PROFILE.location} · {PROFILE.timezone}
          </p>
        </div>
      </div>
    </footer>
  );
}
