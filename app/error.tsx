"use client";

import React from "react";
import Link from "next/link";
import { RefreshCw, ArrowLeft } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-xl mx-auto px-6 py-28 text-center space-y-6">
      <span className="font-tech text-xs uppercase tracking-[0.22em] text-rose-500">
        Error 500 · Runtime Exception
      </span>
      <h1 className="font-editorial text-5xl sm:text-6xl font-semibold text-[var(--ink)]">
        Something went sideways.
      </h1>
      <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
        An unexpected error occurred while rendering this view. You can retry safely or return to
        the homepage.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => reset()}
          className="btn-sheen inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#4F46E5] text-white text-sm font-bold"
        >
          <RefreshCw className="w-4 h-4" />
          Try Again
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[var(--outline)] bg-[var(--surface-low)] text-sm font-bold text-[var(--ink)]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back Home
        </Link>
      </div>
    </div>
  );
}
