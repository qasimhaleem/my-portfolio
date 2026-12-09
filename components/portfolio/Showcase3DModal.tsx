"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { X, Box, ArrowUpRight } from "lucide-react";

export function Showcase3DModal() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    window.__open3DDemo = () => setOpen(true);

    const onMessage = (e: MessageEvent) => {
      if (!e.data || typeof e.data !== "object") return;
      if (e.data.type === "mq-3d-close") {
        setOpen(false);
      } else if (e.data.type === "mq-3d-navigate" && typeof e.data.href === "string") {
        setOpen(false);
        router.push(e.data.href);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("message", onMessage);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("message", onMessage);
      window.removeEventListener("keydown", onKeyDown);
      delete window.__open3DDemo;
    };
  }, [router]);

  useEffect(() => {
    if (open) {
      window.__lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      window.__lenis?.start();
      document.documentElement.style.overflow = "";
    }
    return () => {
      window.__lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive 3D Project Showcase"
      data-lenis-prevent
      className="fixed inset-0 z-[90] flex flex-col bg-[#0b0a12]"
    >
      <div className="flex items-center justify-between px-4 sm:px-6 h-14 border-b border-white/10 bg-[#13121b]/95 backdrop-blur-md">
        <div className="flex items-center gap-2.5 text-sm text-white">
          <Box className="w-4 h-4 text-[#1fb5ff]" />
          <span className="font-semibold">Interactive 3D Project Showcase</span>
          <span className="hidden sm:inline font-tech text-xs text-[#c3c0ff]/80">
            Scroll to descend · Click any project to inspect
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              router.push("/contact");
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#4f46e5] hover:bg-[#6366f1] text-white text-xs font-semibold transition-colors"
          >
            Start a Project
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close 3D Showcase"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 text-xs text-white/90 hover:border-[#1fb5ff] hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            Close
          </button>
        </div>
      </div>
      <iframe
        src="/3d-showcase.html"
        title="Muhammad Qasim Interactive 3D Project Showcase"
        allow="autoplay; fullscreen"
        className="w-full flex-1 border-0"
      />
    </div>
  );
}
