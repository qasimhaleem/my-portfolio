"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SERVICE_FAQS } from "@/data/portfolio";

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {SERVICE_FAQS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.question}
            className="surface-card rounded-2xl overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
            >
              <span className="font-bold text-sm sm:text-base text-[var(--ink)]">
                {item.question}
              </span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 text-[var(--primary)] transition-transform duration-300 ${
                  isOpen ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>
            <div className="faq-grid" data-open={isOpen ? "true" : "false"}>
              <div>
                <p className="px-6 pb-5 text-sm text-[var(--ink-muted)] leading-relaxed border-t border-[var(--outline)] pt-4">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
