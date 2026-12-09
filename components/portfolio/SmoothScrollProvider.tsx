"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis | null;
    __open3DDemo?: () => void;
    __openAiAgent?: (prefill?: string) => void;
  }
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Initialize Lenis once globally
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({
        duration: 1.12,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      window.__lenis = lenis;

      lenis.on("scroll", () => {
        ScrollTrigger.update();
        const bar = document.getElementById("scroll-progress");
        if (bar) {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
          bar.style.width = `${pct.toFixed(2)}%`;
        }
      });

      tickerFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    const onSplashDone = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("splash:done", onSplashDone);

    return () => {
      window.removeEventListener("splash:done", onSplashDone);
      if (tickerFn) gsap.ticker.remove(tickerFn);
      if (lenis) {
        lenis.destroy();
        window.__lenis = null;
      }
    };
  }, []);

  // Re-wire GSAP scroll reveals, staggered groups, progress bars & counters on every route change
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    window.scrollTo({ top: 0, behavior: "auto" });
    window.__lenis?.scrollTo(0, { immediate: true });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      // Single element scroll reveals
      const revealEls = gsap.utils.toArray<HTMLElement>("[data-r]");
      revealEls.forEach((el) => {
        if (reduced) {
          gsap.set(el, { opacity: 1, y: 0 });
          return;
        }
        gsap.fromTo(
          el,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      // Staggered card grids ([data-stagger-group] > [data-stagger-item])
      const groups = gsap.utils.toArray<HTMLElement>("[data-stagger-group]");
      groups.forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-stagger-item]");
        if (!items.length) return;
        if (reduced) {
          gsap.set(items, { opacity: 1, y: 0, scale: 1 });
          return;
        }
        gsap.fromTo(
          items,
          { y: 28, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: group,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      // Animated skill progress bars ([data-bar-width="95%"])
      const bars = gsap.utils.toArray<HTMLElement>("[data-bar-width]");
      bars.forEach((bar) => {
        const targetWidth = bar.dataset.barWidth || "85%";
        if (reduced) {
          bar.style.width = targetWidth;
          return;
        }
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: targetWidth,
            duration: 1.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 92%",
              once: true,
            },
          }
        );
      });

      // Hero staggered entrance
      const heroEls = gsap.utils.toArray<HTMLElement>("[data-hero-stagger]");
      if (heroEls.length > 0 && !reduced) {
        gsap.fromTo(
          heroEls,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.075,
            ease: "power3.out",
            delay: 0.1,
            clearProps: "transform",
          }
        );
      }

      // Animated stat counters ([data-to="80"])
      const counters = document.querySelectorAll<HTMLElement>("[data-to]");
      counters.forEach((el) => {
        const end = parseFloat(el.dataset.to || "0");
        const decimals = Number(el.dataset.d || "0");
        if (reduced) {
          el.textContent = end.toLocaleString(undefined, {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          });
          return;
        }
        const obj = { val: 0 };
        gsap.to(obj, {
          val: end,
          duration: 1.45,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = obj.val.toLocaleString(undefined, {
              minimumFractionDigits: decimals,
              maximumFractionDigits: decimals,
            });
          },
        });
      });
    });

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 180);
    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [pathname]);

  return (
    <>
      <div id="scroll-progress" aria-hidden="true" />
      {children}
    </>
  );
}
