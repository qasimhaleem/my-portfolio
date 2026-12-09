import React from "react";

interface BrandLogoProps {
  size?: number;
  className?: string;
}

/**
 * Minimalist geometric "Q" monogram for QASiM:
 * Deep obsidian-indigo squircle, clean circular Q ring, and an electric cyan
 * forward-momentum diagonal slash forming the Q tail.
 */
export function BrandLogo({ size = 38, className = "" }: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="q-bg" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B1834" />
          <stop offset="55%" stopColor="#3525CD" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
        <linearGradient id="q-ring" x1="14" y1="14" x2="50" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#C3C0FF" />
        </linearGradient>
        <linearGradient id="q-tail" x1="34" y1="36" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1FB5FF" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>

      {/* Squircle Base */}
      <rect x="2" y="2" width="60" height="60" rx="18" fill="url(#q-bg)" />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="17.25"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="1.5"
      />

      {/* Minimalist Architectural Q Ring */}
      <circle
        cx="30.5"
        cy="30.5"
        r="14.5"
        stroke="url(#q-ring)"
        strokeWidth="5.2"
        strokeLinecap="round"
      />

      {/* Forward-Slash Tail of the Q */}
      <path
        d="M36 36.5L48.5 49"
        stroke="url(#q-tail)"
        strokeWidth="5.4"
        strokeLinecap="round"
      />

      {/* Crisp Accent Dot */}
      <circle cx="48.5" cy="17.5" r="2.6" fill="#1FB5FF" />
    </svg>
  );
}
