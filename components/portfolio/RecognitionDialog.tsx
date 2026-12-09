"use client";

import React, { useRef, useState } from "react";
import { ArrowUpRight, Award, X } from "lucide-react";
import { RECOGNITIONS, type RecognitionItem } from "@/data/portfolio";

export function RecognitionSection() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<RecognitionItem | null>(null);

  const openItem = (item: RecognitionItem) => {
    setSelected(item);
    dialogRef.current?.showModal();
  };

  const closeDialog = () => {
    dialogRef.current?.close();
  };

  return (
    <section
      aria-labelledby="rec-heading"
      className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-20 border-t border-[var(--outline)]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12" data-r="">
        <div className="space-y-3">
          <span className="font-tech text-xs uppercase tracking-[0.18em] text-[var(--primary)]">
            Recognition &amp; Credentials
          </span>
          <h2
            id="rec-heading"
            className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--ink)]"
          >
            Verified Impact &amp; Leadership.
          </h2>
        </div>
        <p className="text-sm text-[var(--ink-muted)] max-w-md">
          Backed by national full-stack distinction (NAVTTC Grade A+), university team leadership at
          SafeX Solution, and live multi-gateway client systems.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {RECOGNITIONS.map((item) => (
          <article
            key={item.id}
            data-r=""
            className="surface-card rounded-2xl p-6 flex flex-col justify-between gap-5 relative overflow-hidden"
          >
            <div
              className="absolute top-0 left-0 right-0 h-[2px]"
              style={{ background: `linear-gradient(90deg, ${item.accent}, transparent)` }}
            />
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-tech text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full border"
                  style={{
                    color: item.accent,
                    borderColor: `${item.accent}44`,
                    backgroundColor: `${item.accent}12`,
                  }}
                >
                  {item.badge}
                </span>
                <Award className="w-4 h-4 text-[var(--ink-muted)]" />
              </div>
              <h3 className="font-editorial text-2xl font-semibold text-[var(--ink)] leading-snug">
                {item.title}
              </h3>
              <p className="font-tech text-xs text-[var(--ink-muted)]">
                {item.organization} · {item.date}
              </p>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{item.summary}</p>
            </div>
            <div className="pt-4 border-t border-[var(--outline)] flex items-center justify-between">
              <button
                type="button"
                onClick={() => openItem(item)}
                className="text-xs font-bold text-[var(--primary)] hover:underline"
              >
                Read full detail →
              </button>
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-tech text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                >
                  Verify
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Native HTML <dialog> (SafeX-style) */}
      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeDialog();
        }}
        className="m-auto w-[calc(100vw-2rem)] max-w-lg rounded-2xl p-0 bg-transparent text-[var(--ink)]"
      >
        {selected && (
          <div className="glass rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className="font-tech text-[11px] uppercase tracking-wider"
                  style={{ color: selected.accent }}
                >
                  {selected.badge}
                </span>
                <h3 className="font-editorial text-3xl font-semibold mt-1 text-[var(--ink)]">
                  {selected.title}
                </h3>
                <p className="font-tech text-xs text-[var(--ink-muted)] mt-1">
                  {selected.organization} · {selected.date}
                </p>
              </div>
              <button
                type="button"
                onClick={closeDialog}
                aria-label="Close dialog"
                className="p-2 rounded-lg border border-[var(--outline)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
              {selected.fullText}
            </p>
            <div className="pt-2 flex items-center justify-end gap-3">
              {selected.link && (
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#4F46E5] text-white text-xs font-bold"
                >
                  Open Verification Link
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={closeDialog}
                className="px-4 py-2 rounded-lg border border-[var(--outline)] text-xs font-semibold text-[var(--ink)]"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
