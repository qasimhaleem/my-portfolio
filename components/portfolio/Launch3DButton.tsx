"use client";

import React from "react";
import { Box, Sparkles } from "lucide-react";

export function Launch3DButton({
  label = "Launch Live 3D Showcase",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.__open3DDemo?.()}
      className={
        className ||
        "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#1FB5FF]/40 bg-[#1FB5FF]/12 text-[var(--ink)] text-sm font-bold hover:bg-[#1FB5FF]/20 hover:border-[#1FB5FF] transition-all"
      }
    >
      <Box className="w-4 h-4 text-[#1FB5FF]" />
      <span>{label}</span>
    </button>
  );
}

export function AskAiButton({
  prefill,
  label = "Ask Qasim AI",
}: {
  prefill?: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.__openAiAgent?.(prefill)}
      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[var(--outline)] bg-[var(--surface-low)] text-sm font-bold text-[var(--ink)] hover:border-[var(--primary)] transition-colors"
    >
      <Sparkles className="w-4 h-4 text-[var(--primary)]" />
      <span>{label}</span>
    </button>
  );
}
