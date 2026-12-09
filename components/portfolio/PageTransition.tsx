"use client";

import React from "react";
import { usePathname } from "next/navigation";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <div
        key={`bar-${pathname}`}
        aria-hidden="true"
        className="route-sweep fixed top-0 left-0 right-0 h-[3px] z-[80] bg-gradient-to-r from-[#4F46E5] via-[#1FB5FF] to-[#10B981] pointer-events-none"
      />
      <div key={pathname} className="page-enter">
        {children}
      </div>
    </>
  );
}
