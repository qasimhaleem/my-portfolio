"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

interface InteractiveWordmarkProps {
  text?: string;
}

export function InteractiveWordmark({ text = "QASiM" }: InteractiveWordmarkProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0;
    let H = 0;
    let dpr = 1;
    let count = 0;

    // TypedArrays for ultra-fast zero-GC 60fps simulation of ~18,000 fine particles
    let px = new Float32Array(0);
    let py = new Float32Array(0);
    let ox = new Float32Array(0);
    let oy = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);
    let pSize = new Float32Array(0);
    let pShade = new Float32Array(0);
    let pPhase = new Float32Array(0);

    // Pointer state with velocity for wind-plume sweeps
    const ptr = {
      x: -9999,
      y: -9999,
      px: -9999,
      py: -9999,
      vx: 0,
      vy: 0,
      active: false,
    };

    const buildParticles = () => {
      const rect = wrap.getBoundingClientRect();
      W = Math.max(300, Math.floor(rect.width));
      // Extra headroom above letters so upward dust plumes never clip harshly
      H = Math.round(Math.max(170, Math.min(340, W * 0.27)));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;

      // Rasterize crisp bold "QASiM" onto offscreen canvas
      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const octx = off.getContext("2d");
      if (!octx) return;

      octx.clearRect(0, 0, W, H);
      octx.fillStyle = "#000000";
      octx.textAlign = "center";
      octx.textBaseline = "middle";

      // Fit text cleanly across ~86% of canvas width with generous top plume space
      const fontStack = `900 220px "Lato", "Inter", system-ui, -apple-system, sans-serif`;
      octx.font = fontStack;
      const letterGap = Math.max(4, W * 0.018);

      const measureTracked = (fontSize: number) => {
        octx.font = `900 ${fontSize}px "Lato", "Inter", system-ui, -apple-system, sans-serif`;
        let total = 0;
        for (let i = 0; i < text.length; i++) {
          total += octx.measureText(text[i]).width;
          if (i < text.length - 1) total += letterGap;
        }
        return total;
      };

      let fontSize = Math.min(H * 0.72, W * 0.24);
      const maxWidth = W * 0.88;
      const measured = measureTracked(fontSize);
      if (measured > maxWidth) {
        fontSize = fontSize * (maxWidth / measured);
      }

      octx.font = `900 ${fontSize}px "Lato", "Inter", system-ui, -apple-system, sans-serif`;
      const totalW = measureTracked(fontSize);
      let cursorX = (W - totalW) / 2;
      const centerY = H * 0.6; // Leave upper 40% space for upward sand plumes

      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        const cw = octx.measureText(ch).width;
        octx.fillText(ch, cursorX + cw / 2, centerY);
        cursorX += cw + letterGap;
      }

      const img = octx.getImageData(0, 0, W, H).data;

      // Pick sampling step for dense stipple look (~16k particles desktop, ~7k mobile)
      const isMobile = W < 640;
      const step = isMobile ? 2.4 : W > 1100 ? 2.15 : 2.25;
      const tmpX: number[] = [];
      const tmpY: number[] = [];

      for (let y = 0; y < H; y += step) {
        const yi = Math.floor(y);
        for (let x = 0; x < W; x += step) {
          const xi = Math.floor(x);
          const alpha = img[(yi * W + xi) * 4 + 3];
          if (alpha > 110) {
            // Organic stipple sub-pixel jitter
            const jx = x + (Math.random() - 0.5) * step * 0.9;
            const jy = y + (Math.random() - 0.5) * step * 0.9;
            tmpX.push(jx);
            tmpY.push(jy);
          }
        }
      }

      // Cap safely to keep 60fps locked on all GPUs
      const maxParticles = isMobile ? 8500 : 21000;
      const stride = tmpX.length > maxParticles ? tmpX.length / maxParticles : 1;
      count = Math.min(tmpX.length, maxParticles);

      px = new Float32Array(count);
      py = new Float32Array(count);
      ox = new Float32Array(count);
      oy = new Float32Array(count);
      vx = new Float32Array(count);
      vy = new Float32Array(count);
      pSize = new Float32Array(count);
      pShade = new Float32Array(count);
      pPhase = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        const srcIdx = Math.min(tmpX.length - 1, Math.floor(i * stride));
        const x0 = tmpX[srcIdx];
        const y0 = tmpY[srcIdx];
        px[i] = x0;
        py[i] = y0;
        ox[i] = x0;
        oy[i] = y0;
        vx[i] = 0;
        vy[i] = 0;
        pSize[i] = (isMobile ? 1.1 : 1.05) + Math.random() * 0.85;
        pShade[i] = Math.random();
        pPhase[i] = Math.random() * Math.PI * 2;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (ptr.active) {
        ptr.vx = (nx - ptr.x) * 0.65 + ptr.vx * 0.35;
        ptr.vy = (ny - ptr.y) * 0.65 + ptr.vy * 0.35;
      } else {
        ptr.vx = 0;
        ptr.vy = 0;
      }
      ptr.px = ptr.x;
      ptr.py = ptr.y;
      ptr.x = nx;
      ptr.y = ny;
      ptr.active = true;
    };

    const onPointerLeave = () => {
      ptr.active = false;
      ptr.x = -9999;
      ptr.y = -9999;
      ptr.vx = 0;
      ptr.vy = 0;
    };

    buildParticles();

    // Pause loop when scrolled out of view
    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "120px" }
    );
    io.observe(wrap);

    let raf = 0;
    const startT = performance.now();

    const render = (now: number) => {
      raf = requestAnimationFrame(render);
      if (!inView) return;

      const t = (now - startT) / 1000;
      const isDark = themeRef.current === "dark";

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // Decay pointer velocity smoothly
      ptr.vx *= 0.88;
      ptr.vy *= 0.88;

      const blastR = Math.max(92, Math.min(155, W * 0.12));
      const blastR2 = blastR * blastR;
      const speedMag = Math.hypot(ptr.vx, ptr.vy);

      // Periodic diagonal metallic shimmer wave across QASiM (matches screenshots)
      const cycle = (t % 5.2) / 5.2;
      const shimmerCenter = -W * 0.25 + cycle * (W * 1.55);
      const shimmerBand = Math.max(55, W * 0.08);

      // Color palettes calibrated for crisp Light Mode (matching screenshots) & luminous Dark Mode
      const baseR = isDark ? 98 : 34;
      const baseG = isDark ? 152 : 102;
      const baseB = isDark ? 248 : 212;

      const hiR = isDark ? 226 : 196;
      const hiG = isDark ? 245 : 234;
      const hiB = isDark ? 255 : 255;

      for (let i = 0; i < count; i++) {
        let x = px[i];
        let y = py[i];
        let ux = vx[i];
        let uy = vy[i];
        const homeX = ox[i];
        const homeY = oy[i];

        if (!reduced && ptr.active) {
          const dx = x - ptr.x;
          const dy = y - ptr.y;
          const d2 = dx * dx + dy * dy;

          if (d2 < blastR2 && d2 > 0.001) {
            const dist = Math.sqrt(d2);
            const falloff = 1 - dist / blastR;
            const force = falloff * falloff;

            // 1. Radial vortex repulsion (creates the crisp circular void in transi1.png)
            const repulse = force * (7.2 + Math.min(6, speedMag * 0.16));
            ux += (dx / dist) * repulse;
            uy += (dy / dist) * repulse;

            // 2. Upward thermal dust plume + cursor swipe wind (creates transi2.png billowing effect)
            const phase = pPhase[i];
            const swirl = Math.sin(t * 5.2 + phase) * 1.65 * force;
            ux += ptr.vx * force * 0.38 + swirl;
            uy += ptr.vy * force * 0.28 - force * (3.8 + Math.min(5.5, speedMag * 0.22));
          }
        }

        if (!reduced) {
          // Elastic spring return back to crisp "QASiM" letterforms
          const spring = 0.052 + pShade[i] * 0.022;
          ux += (homeX - x) * spring;
          uy += (homeY - y) * spring;

          // Air drag / sand friction
          ux *= 0.875;
          uy *= 0.875;

          x += ux;
          y += uy;

          px[i] = x;
          py[i] = y;
          vx[i] = ux;
          vy[i] = uy;
        }

        // Displacement amount (scattered particles fade slightly & shimmer brighter like dust)
        const disp = Math.hypot(x - homeX, y - homeY);
        const dispNorm = Math.min(1, disp / 135);

        // Diagonal light sheen wave
        const diagPos = x + y * 0.42;
        const sheenDist = Math.abs(diagPos - shimmerCenter);
        const sheen = sheenDist < shimmerBand ? Math.pow(1 - sheenDist / shimmerBand, 1.8) : 0;

        const mix = Math.min(1, sheen * 0.92 + dispNorm * 0.28);
        const shade = 0.78 + pShade[i] * 0.34;
        const r = Math.min(255, Math.round((baseR + (hiR - baseR) * mix) * shade));
        const g = Math.min(255, Math.round((baseG + (hiG - baseG) * mix) * shade));
        const b = Math.min(255, Math.round((baseB + (hiB - baseB) * mix) * shade));
        const alpha = Math.max(0.24, (isDark ? 0.92 : 0.88) - dispNorm * 0.45);

        ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(2)})`;
        const sz = pSize[i] * (1 - dispNorm * 0.22);
        ctx.fillRect(x, y, sz, sz);
      }

      if (reduced) {
        cancelAnimationFrame(raf);
      }
    };

    raf = requestAnimationFrame(render);

    let resizeTimer: number | null = null;
    const onResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        buildParticles();
        if (reduced) render(performance.now());
      }, 180);
    };

    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", onResize);

    // Ensure fonts are loaded before final crisp sampling
    document.fonts?.ready.then(() => {
      buildParticles();
      if (reduced) render(performance.now());
    });

    return () => {
      cancelAnimationFrame(raf);
      if (resizeTimer) window.clearTimeout(resizeTimer);
      io.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [text]);

  return (
    <div
      ref={wrapRef}
      className="relative mt-6 w-full select-none overflow-visible"
      aria-label={text}
    >
      <canvas
        ref={canvasRef}
        className="block w-full cursor-crosshair touch-none"
        role="img"
        aria-label={`${text} interactive particle wordmark`}
      />
      <p className="text-center font-tech text-[10px] uppercase tracking-[0.26em] text-[var(--ink-muted)] opacity-65 -mt-1">
        Sweep cursor across {text} · Interactive Particle Field
      </p>
    </div>
  );
}
