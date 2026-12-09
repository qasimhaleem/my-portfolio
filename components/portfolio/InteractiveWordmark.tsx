"use client";

import React, { useRef, useState } from "react";

interface InteractiveWordmarkProps {
  text?: string;
}

export function InteractiveWordmark({ text = "MUHAMMAD QASIM" }: InteractiveWordmarkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const letters = text.split("");

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursor({ x, y, active: true });
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handleMove}
      onPointerLeave={() => {
        setHoveredIndex(null);
        setCursor((c) => ({ ...c, active: false }));
      }}
      className="relative mt-10 py-6 sm:py-8 select-none overflow-hidden rounded-3xl cursor-default group"
      aria-label={text}
    >
      {/* Dynamic cursor-following ambient spotlight behind the wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: cursor.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${cursor.x}% ${cursor.y}%, color-mix(in srgb, var(--cyan) 22%, transparent), color-mix(in srgb, var(--primary-container) 12%, transparent) 45%, transparent 72%)`,
        }}
      />

      {/* Interactive kinetic letter wave */}
      <div className="relative z-10 flex flex-wrap items-center justify-center font-editorial font-bold tracking-[-0.03em] leading-[0.92] text-[clamp(2.5rem,8.4vw,7.4rem)]">
        {letters.map((char, idx) => {
          if (char === " ") {
            return <span key={`sp-${idx}`} className="w-[0.28em]" aria-hidden="true" />;
          }

          const dist = hoveredIndex === null ? 99 : Math.abs(idx - hoveredIndex);
          const isDirect = dist === 0;
          const isNear = dist === 1;
          const isMid = dist === 2;

          const lift = isDirect ? -16 : isNear ? -9 : isMid ? -3 : 0;
          const scale = isDirect ? 1.12 : isNear ? 1.05 : isMid ? 1.02 : 1;
          const tilt =
            hoveredIndex === null
              ? 0
              : isDirect
                ? -2
                : idx < hoveredIndex
                  ? -1.2 * Math.max(0, 3 - dist)
                  : 1.2 * Math.max(0, 3 - dist);

          return (
            <span
              key={`${char}-${idx}`}
              onPointerEnter={() => setHoveredIndex(idx)}
              className="inline-block will-change-transform transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translate3d(0, ${lift}px, 0) scale(${scale}) rotate(${tilt}deg)`,
                color: isDirect
                  ? "var(--cyan)"
                  : isNear
                    ? "var(--primary-container)"
                    : undefined,
                textShadow: isDirect
                  ? "0 14px 36px color-mix(in srgb, var(--cyan) 55%, transparent)"
                  : isNear
                    ? "0 8px 24px color-mix(in srgb, var(--primary-container) 40%, transparent)"
                    : "none",
              }}
            >
              <span
                className={
                  isDirect || isNear
                    ? ""
                    : "text-transparent bg-clip-text bg-gradient-to-b from-[var(--ink)]/35 via-[var(--primary)]/28 to-[var(--ink)]/10 dark:from-white/30 dark:via-[#C3C0FF]/25 dark:to-white/5 transition-colors duration-300"
                }
              >
                {char}
              </span>
            </span>
          );
        })}
      </div>

      {/* Subtle caption hint that illuminates on hover */}
      <p
        className={`relative z-10 text-center font-tech text-[10px] uppercase tracking-[0.26em] mt-3 transition-all duration-500 ${
          cursor.active
            ? "text-[var(--cyan)] opacity-100 translate-y-0"
            : "text-[var(--ink-muted)] opacity-55 translate-y-1"
        }`}
      >
        Full-Stack Engineering · Precision Motion · Built to Scale
      </p>
    </div>
  );
}
