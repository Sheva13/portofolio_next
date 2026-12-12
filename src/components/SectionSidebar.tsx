"use client";

import { useEffect, useState } from "react";
import LineSidebar from "@/components/LineSidebar";

const DEFAULT_TARGETS = [
  { label: "Top", id: "top" },
  { label: "Tech Stack", id: "tech-stack" },
  { label: "Projects", id: "projects" },
  { label: "End", id: "end" },
];

export type SidebarTarget = { label: string; id: string };

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}

export default function SectionSidebar({ targets = DEFAULT_TARGETS }: { targets?: SidebarTarget[] }) {
  const TARGETS_FOR_SPY = targets;
  const [active, setActive] = useState(0);

  // Scrollspy: the active marker follows whichever section has scrolled
  // past the upper-third line of the viewport.
  useEffect(() => {
    let raf = 0;
    let ticking = false;
    const update = () => {
      ticking = false;
      const line = window.innerHeight * 0.4;
      let next = 0;
      TARGETS_FOR_SPY.forEach((target, index) => {
        const el = document.getElementById(target.id);
        if (el && el.getBoundingClientRect().top <= line) next = index;
      });
      setActive((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 lg:block">
      {/* LineSidebar keeps its active index internally, so it is remounted
          (key + defaultActive) whenever the scrollspy section changes. */}
      <LineSidebar
        key={active}
        items={targets.map((t) => t.label)}
        accentColor="#3b82f6"
        textColor="#b8c4d3"
        markerColor="#2563eb"
        showIndex
        showMarker
        proximityRadius={110}
        maxShift={12}
        itemGap={40}
        markerLength={88}
        markerGap={10}
        tickScale={0.65}
        fontSize={0.85}
        defaultActive={active}
        onItemClick={(index) => {
          setActive(index);
          const target = targets[index];
          if (target) scrollToId(target.id);
        }}
      />
    </div>
  );
}
