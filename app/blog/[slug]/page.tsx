import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { BLOG_POSTS, PROFILE } from "@/data/portfolio";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = BLOG_POSTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const post = BLOG_POSTS[idx];
  const nextPost = BLOG_POSTS[(idx + 1) % BLOG_POSTS.length];

  return (
    <article className="max-w-[920px] mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-10">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 font-tech text-xs text-[var(--ink-muted)] hover:text-[var(--primary)] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Insights &amp; Journal
      </Link>

      <header
        className="rounded-3xl p-7 sm:p-10 border border-[var(--outline)] space-y-5"
        style={{
          background: `linear-gradient(135deg, ${post.accentFrom}22 0%, ${post.accentTo}14 60%, var(--surface-low) 100%)`,
        }}
      >
        <div className="flex flex-wrap items-center gap-3 font-tech text-xs">
          <span className="px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--outline)] text-[var(--primary)]">
            {post.category}
          </span>
          <span className="text-[var(--ink-muted)]">{post.date}</span>
          <span className="inline-flex items-center gap-1 text-[var(--ink-muted)]">
            <Clock className="w-3.5 h-3.5" />
            {post.readTime}
          </span>
        </div>

        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--ink)] leading-tight">
          {post.title}
        </h1>
        <p className="text-base text-[var(--ink-muted)] leading-relaxed">{post.excerpt}</p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--outline)]">
          <div className="flex items-center gap-2.5 text-xs">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#1FB5FF] text-white font-tech font-bold flex items-center justify-center">
              {PROFILE.initials}
            </span>
            <div>
              <p className="font-bold text-[var(--ink)]">{PROFILE.name}</p>
              <p className="font-tech text-[11px] text-[var(--ink-muted)]">{PROFILE.role}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((t) => (
              <span
                key={t}
                className="font-tech text-[11px] px-2.5 py-1 rounded-full bg-[var(--surface)] border border-[var(--outline)] text-[var(--ink-muted)]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </header>

      <div className="surface-card rounded-3xl p-7 sm:p-10 space-y-9">
        {post.sections.map((sec) => (
          <section key={sec.heading} className="space-y-4">
            <h2 className="font-editorial text-3xl font-semibold text-[var(--ink)]">
              {sec.heading}
            </h2>
            {sec.paragraphs.map((para) => (
              <p key={para} className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
                {para}
              </p>
            ))}
            {sec.takeawayPoints && sec.takeawayPoints.length > 0 && (
              <div className="rounded-2xl p-5 sm:p-6 border border-[var(--outline)] bg-[var(--surface)] space-y-3">
                {sec.takeawayTitle && (
                  <p className="font-tech text-xs uppercase tracking-wider text-[var(--primary)]">
                    {sec.takeawayTitle}
                  </p>
                )}
                <ul className="space-y-2.5">
                  {sec.takeawayPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-[var(--ink)]">
                      <CheckCircle2 className="w-4 h-4 text-[var(--emerald)] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))}
      </div>

      <footer className="glass rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-tech text-[11px] uppercase tracking-wider text-[var(--primary)]">
            Next Article
          </span>
          <p className="font-editorial text-2xl font-semibold text-[var(--ink)]">
            {nextPost.title}
          </p>
        </div>
        <Link
          href={`/blog/${nextPost.slug}`}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#4F46E5] text-white text-xs font-bold shrink-0"
        >
          Read Next
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </footer>
    </article>
  );
}
