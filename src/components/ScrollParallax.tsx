"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Translates its child by a fraction of the page scroll progress, so a
 * viewport-fixed background drifts while scrolling instead of staying still.
 * The child is expected to be taller than the viewport (e.g. h-[140%]) so
 * the translation never exposes an empty edge.
 */
export default function ScrollParallax({
  children,
  className,
  travelPercent = 28.57,
}: {
  children: ReactNode;
  className?: string;
  travelPercent?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `translate3d(0, ${-progress * travelPercent}%, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [travelPercent]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
