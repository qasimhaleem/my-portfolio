"use client";

import React from "react";
import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[var(--outline)] bg-[var(--surface)] text-sm font-bold text-[var(--ink)] hover:border-[var(--primary)] transition-colors"
    >
      <Printer className="w-4 h-4 text-[var(--primary)]" />
      Print View
    </button>
  );
}
