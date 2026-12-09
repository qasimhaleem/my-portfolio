import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-6 py-28 text-center space-y-6">
      <span className="font-tech text-xs uppercase tracking-[0.22em] text-[var(--cyan)]">
        Error 404
      </span>
      <h1 className="font-editorial text-6xl font-semibold text-[var(--ink)]">
        Page not found.
      </h1>
      <p className="text-sm text-[var(--ink-muted)]">
        The route you requested does not exist or was cleaned up during the 2026 portfolio upgrade.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-bold transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Return Home
      </Link>
    </div>
  );
}
