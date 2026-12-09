"use client";

import React, { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { BrandLogo } from "./BrandLogo";

export function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    try {
      const seen = sessionStorage.getItem("mq-spl-seen") === "1";
      if (seen) {
        html.classList.remove("spl-lock");
        const skipRaf = requestAnimationFrame(() => {
          setVisible(false);
          window.dispatchEvent(new CustomEvent("splash:done"));
        });
        return () => cancelAnimationFrame(skipRaf);
      }
      sessionStorage.setItem("mq-spl-seen", "1");
    } catch {
      // Ignore storage errors
    }

    html.classList.add("spl-lock");

    const isMobile = window.matchMedia("(max-width: 820px), (pointer: coarse)").matches;
    const minMs = reduced ? 350 : isMobile ? 950 : 1850;
    const maxMs = reduced ? 700 : isMobile ? 2200 : 3800;

    // Interactive Canvas 2D Constellation Network (SafeX-inspired)
    const cv = canvasRef.current;
    const ctx = cv?.getContext("2d") || null;
    type NodePt = { x: number; y: number; vx: number; vy: number; r: number; cyan: boolean };
    type Pulse = { a: NodePt; b: NodePt; t: number };
    const nodes: NodePt[] = [];
    const pulses: Pulse[] = [];
    let W = 0;
    let H = 0;
    let LINK = 135;
    let mx = -9999;
    let my = -9999;
    let netRaf = 0;
    let lastT = 0;
    let nextPulse = 0;

    const resize = () => {
      if (!cv || !ctx) return;
      W = window.innerWidth;
      H = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      LINK = Math.max(95, Math.min(155, W / 8.5));
      const count = Math.round(Math.max(24, Math.min(64, (W * H) / 24000)));
      while (nodes.length < count) {
        nodes.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.55,
          vy: (Math.random() - 0.5) * 0.55,
          r: 1.2 + Math.random() * 1.6,
          cyan: Math.random() < 0.28,
        });
      }
      nodes.length = count;
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };

    const drawNet = (now: number) => {
      netRaf = requestAnimationFrame(drawNet);
      if (!ctx) return;
      const dt = Math.min(48, now - (lastT || now)) / 16.67;
      lastT = now;
      ctx.clearRect(0, 0, W, H);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx * dt;
        a.y += a.vy * dt;
        if (a.x < -20) a.x = W + 20;
        else if (a.x > W + 20) a.x = -20;
        if (a.y < -20) a.y = H + 20;
        else if (a.y > H + 20) a.y = -20;
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK) {
            const al = (1 - dist / LINK) * 0.34;
            ctx.strokeStyle = `rgba(79,70,229,${al.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const md = Math.hypot(a.x - mx, a.y - my);
        if (md < LINK * 1.35) {
          const al = (1 - md / (LINK * 1.35)) * 0.55;
          ctx.strokeStyle = `rgba(31,181,255,${al.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mx, my);
          ctx.stroke();
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        ctx.fillStyle = a.cyan ? "rgba(31,181,255,0.75)" : "rgba(195,192,255,0.68)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (now > nextPulse && nodes.length > 1) {
        nextPulse = now + 480 + Math.random() * 480;
        const a = nodes[(Math.random() * nodes.length) | 0];
        for (let j = 0; j < nodes.length; j++) {
          const b = nodes[j];
          if (b === a) continue;
          if (Math.hypot(a.x - b.x, a.y - b.y) < LINK) {
            pulses.push({ a, b, t: 0 });
            break;
          }
        }
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += dt * 0.025;
        if (p.t >= 1) {
          pulses.splice(i, 1);
          continue;
        }
        const px = p.a.x + (p.b.x - p.a.x) * p.t;
        const py = p.a.y + (p.b.y - p.a.y) * p.t;
        const f = Math.sin(p.t * Math.PI);
        ctx.fillStyle = `rgba(31,181,255,${(0.25 * f).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(31,181,255,${(0.95 * f).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (ctx) {
      resize();
      window.addEventListener("resize", resize);
      window.addEventListener("pointermove", onMove, { passive: true });
      if (reduced) {
        drawNet(performance.now());
        cancelAnimationFrame(netRaf);
      } else {
        netRaf = requestAnimationFrame(drawNet);
      }
    }

    // Progress & radial iris reveal
    const t0 = performance.now();
    let fontsReady = false;
    document.fonts?.ready.then(() => {
      fontsReady = true;
    });

    let progRaf = 0;
    let irisRaf = 0;
    let done = false;
    let irisStarted = false;

    const finish = () => {
      if (done) return;
      done = true;
      cancelAnimationFrame(progRaf);
      cancelAnimationFrame(irisRaf);
      cancelAnimationFrame(netRaf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      html.classList.remove("spl-lock");
      setVisible(false);
      window.dispatchEvent(new CustomEvent("splash:done"));
    };

    const startIris = () => {
      if (irisStarted) return;
      irisStarted = true;
      setLeaving(true);
      html.classList.remove("spl-lock");

      const el = wrapRef.current;
      const logo = logoRef.current;
      if (!el || !logo || reduced) {
        window.setTimeout(finish, 260);
        return;
      }

      const r = logo.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const softness = Math.round(Math.min(Math.max(vw, vh) * 0.28, 380));
      const far = Math.max(
        Math.hypot(cx, cy),
        Math.hypot(vw - cx, cy),
        Math.hypot(cx, vh - cy),
        Math.hypot(vw - cx, vh - cy)
      );
      const from = -softness;
      const to = far + 30;

      el.style.setProperty("--spl-cx", `${cx}px`);
      el.style.setProperty("--spl-cy", `${cy}px`);
      el.style.setProperty("--spl-f", `${softness}px`);
      el.style.setProperty("--spl-r", `${from}px`);
      el.classList.add("spl-iris");

      const s = performance.now();
      const dur = isMobile ? 750 : 1250;
      const step = (now: number) => {
        const p = Math.min(1, (now - s) / dur);
        const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        el.style.setProperty("--spl-r", `${(from + (to - from) * eased).toFixed(1)}px`);
        if (p < 1) {
          irisRaf = requestAnimationFrame(step);
        } else {
          finish();
        }
      };
      irisRaf = requestAnimationFrame(step);
    };

    const tick = (now: number) => {
      const elapsed = now - t0;
      const ratio = Math.min(1, elapsed / minMs);
      const target = fontsReady || elapsed > minMs ? 100 : Math.min(92, Math.round(ratio * 92));
      setProgress(target);

      if ((elapsed >= minMs && (fontsReady || elapsed > minMs + 400)) || elapsed >= maxMs) {
        setProgress(100);
        startIris();
        return;
      }
      progRaf = requestAnimationFrame(tick);
    };
    progRaf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(progRaf);
      cancelAnimationFrame(irisRaf);
      cancelAnimationFrame(netRaf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      html.classList.remove("spl-lock");
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      id="splash-screen"
      ref={wrapRef}
      role="status"
      aria-live="polite"
      aria-label={`Loading ${PROFILE.name} Portfolio`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 35%, rgba(7,7,12,0.82) 100%)",
        }}
      />
      <div
        ref={logoRef}
        className={`relative z-10 flex flex-col items-center gap-5 px-6 text-center transition-all duration-500 ${
          leaving ? "scale-95 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <div className="relative flex items-center justify-center">
          <BrandLogo
            size={84}
            className="rounded-[24px] shadow-[0_0_55px_rgba(79,70,229,0.55)]"
          />
          <span className="absolute -inset-2 rounded-[28px] border border-[#C3C0FF]/30 animate-pulse" />
        </div>
        <div className="space-y-1.5">
          <p className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            {PROFILE.name}
          </p>
          <p className="font-tech text-xs uppercase tracking-[0.24em] text-[#C3C0FF]">
            {PROFILE.role}
          </p>
        </div>
        <div className="w-56 h-[2px] rounded-full bg-white/15 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#4F46E5] via-[#1FB5FF] to-[#10B981] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
