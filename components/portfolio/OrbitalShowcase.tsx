"use client";

import React from "react";
import { Cloud, CreditCard, Cpu, Globe, Radio, ShieldCheck } from "lucide-react";

const RING_1 = [
  { label: "Web Platforms", angle: 0, Icon: Globe, color: "#4F46E5" },
  { label: "Payments", angle: 120, Icon: CreditCard, color: "#0EA5E9" },
  { label: "Security", angle: 240, Icon: ShieldCheck, color: "#10B981" },
];

const RING_2 = [
  { label: "Cloud & Scale", angle: 60, Icon: Cloud, color: "#8B5CFF" },
  { label: "Real-Time", angle: 180, Icon: Radio, color: "#0284C7" },
  { label: "AI & Smart Tools", angle: 300, Icon: Cpu, color: "#F59E0B" },
];

export function OrbitalShowcase() {
  return (
    <div
      className="relative mx-auto w-[310px] h-[310px] sm:w-[390px] sm:h-[390px] flex items-center justify-center select-none"
      aria-hidden="true"
    >
      <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#4F46E5]/20 via-[#1FB5FF]/18 to-[#10B981]/16 dark:from-[#4F46E5]/32 dark:via-[#1FB5FF]/22 dark:to-[#10B981]/20 blur-3xl" />

      <div className="orbit-ring-2 absolute inset-2 rounded-full border border-dashed border-[var(--outline)]">
        {RING_2.map(({ label, angle, Icon, color }) => (
          <div
            key={label}
            className="absolute top-1/2 left-1/2"
            style={{
              transform: `rotate(${angle}deg) translate(clamp(140px, 18vw, 184px)) rotate(-${angle}deg)`,
            }}
          >
            <div className="orbit-counter -translate-x-1/2 -translate-y-1/2 glass px-3 py-1.5 rounded-full flex items-center gap-1.5 text-[11px] font-tech font-medium text-[var(--ink)] whitespace-nowrap">
              <Icon className="w-3.5 h-3.5" style={{ color }} />
              {label}
            </div>
          </div>
        ))}
      </div>

      <div className="orbit-ring-1 absolute inset-12 sm:inset-14 rounded-full border border-[var(--primary)]/35">
        {RING_1.map(({ label, angle, Icon, color }) => (
          <div
            key={label}
            className="absolute top-1/2 left-1/2"
            style={{
              transform: `rotate(${angle}deg) translate(clamp(98px, 12vw, 134px)) rotate(-${angle}deg)`,
            }}
          >
            <div className="orbit-counter -translate-x-1/2 -translate-y-1/2 glass px-3 py-1.5 rounded-full flex items-center gap-1.5 text-[11px] font-tech font-semibold text-[var(--ink)] whitespace-nowrap">
              <Icon className="w-3.5 h-3.5" style={{ color }} />
              {label}
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-[#4F46E5] via-[#2563EB] to-[#0EA5E9] p-[2px] shadow-[0_14px_45px_rgba(79,70,229,0.28)] dark:shadow-[0_0_60px_rgba(79,70,229,0.5)]">
        <div
          className="w-full h-full rounded-full flex flex-col items-center justify-center text-center px-3 relative overflow-hidden"
          style={{ backgroundColor: "var(--orb-core-bg)" }}
        >
          <svg
            className="absolute inset-0 w-full h-full opacity-20 dark:opacity-25"
            viewBox="0 0 100 100"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="0.65"
          >
            <circle cx="50" cy="50" r="46" />
            <ellipse cx="50" cy="50" rx="46" ry="14" />
            <ellipse cx="50" cy="50" rx="18" ry="46" />
            <path d="M12 30 Q50 42 88 30 M12 70 Q50 82 88 70" />
          </svg>
          <span className="relative font-tech text-[10px] uppercase tracking-[0.18em] text-[var(--cyan)]">
            Production Ready
          </span>
          <strong
            className="relative font-editorial text-3xl sm:text-4xl font-bold leading-none my-1"
            style={{ color: "var(--orb-core-ink)" }}
          >
            Solutions
          </strong>
          <span
            className="relative font-tech text-[10px]"
            style={{ color: "var(--orb-core-sub)" }}
          >
            Web · Commerce · AI
          </span>
        </div>
      </div>
    </div>
  );
}
