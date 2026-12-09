import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/data/portfolio";
import { SpotlightCard } from "@/components/portfolio/SpotlightCard";

export const metadata: Metadata = {
  title: "Insights & Journal",
  description:
    "Practical insights by Muhammad Qasim on tamper-proof global checkouts, instant camera passport scanning, and search-safe website redesigns.",
};

export default function BlogPage() {
  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-12">
      <header className="space-y-3 max-w-2xl" data-hero-stagger="">
        <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
          Insights &amp; Field Notes
        </span>
        <h1 className="font-editorial text-5xl sm:text-6xl font-semibold tracking-tight text-[var(--ink)]">
          Lessons from <span className="text-gradient-brand">Live Client Platforms.</span>
        </h1>
        <p className="text-base text-[var(--ink-muted)] leading-relaxed">
          Practical business and product takeaways distilled from real-world payment checkouts,
          instant travel document scanning, and search-safe website launches.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7" data-stagger-group="">
        {BLOG_POSTS.map((post, idx) => (
          <SpotlightCard
            key={post.slug}
            data-stagger-item=""
            className="rounded-3xl overflow-hidden flex flex-col justify-between"
          >
            <div className="flex flex-col justify-between h-full">
              <div
                className="p-6 space-y-4 border-b border-[var(--outline)]"
                style={{
                  background: `linear-gradient(135deg, ${post.accentFrom}22 0%, ${post.accentTo}14 100%)`,
                }}
              >
                <div className="flex items-center justify-between gap-2 font-tech text-[11px]">
                  <span className="px-2.5 py-1 rounded-full bg-[var(--surface)]/85 border border-[var(--outline)] text-[var(--primary)]">
                    0{idx + 1} · {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[var(--ink-muted)]">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[var(--ink)] leading-snug">
                  <Link href={`/blog/${post.slug}`} className="hover:text-[var(--primary)] transition-colors">
                    {post.title}
                  </Link>
                </h2>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{post.excerpt}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((t) => (
                      <span
                        key={t}
                        className="font-tech text-[10px] px-2.5 py-1 rounded-full bg-[var(--surface)] border border-[var(--outline)] text-[var(--ink-muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--outline)] flex items-center justify-between">
                  <span className="font-tech text-[11px] text-[var(--ink-muted)]">{post.date}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--primary)] hover:underline"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Read Article
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}
