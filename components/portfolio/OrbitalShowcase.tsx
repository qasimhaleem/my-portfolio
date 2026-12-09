"use client";

import React from "react";
import { Cloud, Code2, CreditCard, Cpu, Radio, ShieldCheck } from "lucide-react";

const RING_1 = [
  { label: "Next.js 16", angle: 0, Icon: Code2, color: "#C3C0FF" },
  { label: "Payments", angle: 120, Icon: CreditCard, color: "#1FB5FF" },
  { label: "Security", angle: 240, Icon: ShieldCheck, color: "#10B981" },
];

const RING_2 = [
  { label: "Laravel 13", angle: 60, Icon: Cloud, color: "#A78BFA" },
  { label: "Real-Time", angle: 180, Icon: Radio, color: "#38BDF8" },
  { label: "AI & OCR", angle: 300, Icon: Cpu, color: "#F59E0B" },
];

export function OrbitalShowcase() {
  return (
    <div
      className="relative mx-auto w-[310px] h-[310px] sm:w-[390px] sm:h-[390px] flex items-center justify-center select-none"
      aria-hidden="true"
    >
      {/* Ambient indigo/cyan aura */}
      <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#4F46E5]/30 via-[#1FB5FF]/20 to-[#10B981]/20 blur-3xl" />

      {/* Outer Ring */}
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

      {/* Inner Ring */}
      <div className="orbit-ring-1 absolute inset-12 sm:inset-14 rounded-full border border-[var(--primary)]/30">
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

      {/* Glowing Core Sphere */}
      <div className="relative z-10 w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-[#4F46E5] via-[#2563EB] to-[#0EA5E9] p-[1.5px] shadow-[0_0_60px_rgba(79,70,229,0.5)]">
        <div className="w-full h-full rounded-full bg-[#13121B]/92 flex flex-col items-center justify-center text-center px-3">
          <svg
            className="absolute inset-0 w-full h-full opacity-25"
            viewBox="0 0 100 100"
            fill="none"
            stroke="#C3C0FF"
            strokeWidth="0.6"
          >
            <circle cx="50" cy="50" r="46" />
            <ellipse cx="50" cy="50" rx="46" ry="14" />
            <ellipse cx="50" cy="50" rx="18" ry="46" />
            <path d="M12 30 Q50 42 88 30 M12 70 Q50 82 88 70" />
          </svg>
          <span className="relative font-tech text-[10px] uppercase tracking-[0.18em] text-[#1FB5FF]">
            Production Ready
          </span>
          <strong className="relative font-editorial text-3xl sm:text-4xl font-bold text-white leading-none my-1">
            Full-Stack
          </strong>
          <span className="relative font-tech text-[10px] text-[#C3C0FF]">
            Next.js · Laravel · AI
          </span>
        </div>
      </div>
    </div>
  );
}
