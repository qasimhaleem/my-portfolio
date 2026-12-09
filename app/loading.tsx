import React from "react";

export default function Loading() {
  return (
    <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 space-y-10" aria-busy="true">
      <div className="space-y-4 max-w-2xl">
        <div className="h-5 w-40 rounded-full skeleton-shimmer" />
        <div className="h-14 w-full rounded-2xl skeleton-shimmer" />
        <div className="h-6 w-4/5 rounded-xl skeleton-shimmer" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-64 rounded-3xl skeleton-shimmer border border-[var(--outline)]" />
        ))}
      </div>
    </div>
  );
}
