"use client";

import { useEffect, useState, type ReactNode } from "react";

const QUERY = "(pointer: coarse) and (max-width: 640px) and (orientation: portrait)";

/**
 * Portrait phones: renders the page rotated 90 degrees so it reads as
 * landscape. Touch laptops/desktops are excluded by the pointer: coarse
 * requirement; larger touch screens are excluded by the max-width cap.
 * There is intentionally no dismiss control while portrait — rotating the
 * device to landscape (or widening the window) removes the gate.
 */
export default function LandscapeGate({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(false);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const update = () => {
      setActive(mq.matches);
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };
    update();
    mq.addEventListener("change", update);
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    return () => {
      mq.removeEventListener("change", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  if (!active) return <>{children}</>;

  const vw = size.width;
  const vh = size.height;
  if (vw === 0 || vh === 0) return null;

  // The rotated box's width spans the viewport height; its height spans the
  // viewport width. rotate(-90deg) keeps top-reading direction on iOS.
  const style: React.CSSProperties = {
    position: "fixed",
    left: "50%",
    top: "50%",
    width: vh,
    height: vw,
    transform: "translate(-50%, -50%) rotate(-90deg)",
    transformOrigin: "center",
    overflow: "hidden",
    zIndex: 50,
  };

  return (
    <div aria-hidden style={{ position: "fixed", inset: 0, overflow: "hidden", zIndex: 50 }}>
      <div style={style}>{children}</div>
    </div>
  );
}
