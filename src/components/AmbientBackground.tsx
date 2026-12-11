"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  twinkleSpeed: number;
  depth: number;
  baseAlpha: number;
};

const parseHexColor = (value: string): [number, number, number] | null => {
  const match = value.trim().match(/^#([0-9a-f]{6})$/i);
  if (!match) return null;
  const n = parseInt(match[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

export default function AmbientBackground() {
  const rootRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const glow = glowRef.current;
    const parallaxLayer = parallaxRef.current;
    if (!root || !canvas || !glow) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = reducedMotion.matches;
    let alive = true;
    let raf = 0;
    let last = 0;
    let width = 1;
    let height = 1;
    let dpr = 1;
    let rect = root.getBoundingClientRect();
    let particles: Particle[] = [];
    let rgb: [number, number, number] = [147, 197, 253];
    let alphaScale = 1;

    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const glowPos = { x: pointer.x, y: pointer.y };
    const parallax = { x: 0, y: 0, tx: 0, ty: 0 };

    const readColor = () => {
      const parsed = parseHexColor(
        getComputedStyle(document.documentElement).getPropertyValue("--particle-color"),
      );
      if (parsed) rgb = parsed;
      alphaScale = document.documentElement.dataset.theme === "light" ? 0.55 : 1;
    };

    const seed = () => {
      const count = Math.max(28, Math.min(90, Math.floor((width * height) / 22000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.6 + Math.random() * 1.5,
        vx: (Math.random() - 0.5) * 4,
        vy: -(3 + Math.random() * 9),
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.4 + Math.random() * 1.1,
        depth: 0.3 + Math.random() * 0.7,
        baseAlpha: 0.22 + Math.random() * 0.4,
      }));
    };

    const resize = () => {
      rect = root.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      if (particles.length === 0) seed();
    };

    const draw = (now: number, dt: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!reduced) {
          p.y += p.vy * dt;
          p.x += p.vx * dt + Math.sin(now * 0.0004 + p.phase) * 0.08;
          if (p.y < -6) {
            p.y = height + 6;
            p.x = Math.random() * width;
          } else if (p.y > height + 6) {
            p.y = -6;
          }
          if (p.x < -6) p.x = width + 6;
          else if (p.x > width + 6) p.x = -6;
        }
        const twinkle = reduced ? 0.85 : 0.62 + 0.38 * Math.sin(now * 0.001 * p.twinkleSpeed + p.phase);
        const px = p.x + parallax.x * p.depth * 14;
        const py = p.y + parallax.y * p.depth * 10;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${(p.baseAlpha * twinkle * alphaScale).toFixed(3)})`;
        ctx.fill();
      }
      glow.style.transform = `translate3d(${(glowPos.x - rect.left - 260).toFixed(1)}px, ${(glowPos.y - rect.top - 260).toFixed(1)}px, 0)`;
    };

    const tick = (now: number) => {
      raf = 0;
      if (!alive || reduced || document.hidden) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000 || 0.016));
      last = now;
      const glowEase = 1 - Math.exp(-dt / 0.12);
      glowPos.x += (pointer.x - glowPos.x) * glowEase;
      glowPos.y += (pointer.y - glowPos.y) * glowEase;
      const parallaxEase = 1 - Math.exp(-dt / 0.08);
      parallax.x += (parallax.tx - parallax.x) * parallaxEase;
      parallax.y += (parallax.ty - parallax.y) * parallaxEase;
      if (parallaxLayer) {
        parallaxLayer.style.transform = `translate3d(${(parallax.x * 14).toFixed(2)}px, ${(parallax.y * 10).toFixed(2)}px, 0)`;
      }
      draw(now, dt);
      raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf && alive && !reduced && !document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      parallax.tx = width > 0 ? (event.clientX - rect.left) / width - 0.5 : 0;
      parallax.ty = height > 0 ? (event.clientY - rect.top) / height - 0.5 : 0;
      wake();
    };

    const onLeave = () => {
      pointer.x = rect.left + width / 2;
      pointer.y = rect.top + height / 2;
      parallax.tx = 0;
      parallax.ty = 0;
      wake();
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else {
        wake();
      }
    };

    const onReducedChange = () => {
      reduced = reducedMotion.matches;
      if (reduced) {
        cancelAnimationFrame(raf);
        raf = 0;
        if (parallaxLayer) parallaxLayer.style.transform = "";
        draw(performance.now(), 0);
      } else {
        wake();
      }
    };

    const themeObserver = new MutationObserver(() => {
      readColor();
      if (reduced) draw(performance.now(), 0);
      else wake();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduced) draw(performance.now(), 0);
      else wake();
    });
    resizeObserver.observe(root);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    reducedMotion.addEventListener("change", onReducedChange);

    readColor();
    resize();
    draw(performance.now(), 0);
    wake();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      reducedMotion.removeEventListener("change", onReducedChange);
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div ref={parallaxRef} className="absolute -inset-10 will-change-transform">
        <div className="ambient-mesh absolute inset-0" />
        <div className="ambient-orb ambient-orb-a" />
        <div className="ambient-orb ambient-orb-b" />
        <div className="ambient-orb ambient-orb-c" />
      </div>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div ref={glowRef} className="ambient-glow" />
      <div className="ambient-vignette absolute inset-0" />
    </div>
  );
}
