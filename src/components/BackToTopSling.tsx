"use client";

import SlingButton from "@/components/SlingButton";

function scrollToTop() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
}

export default function BackToTopSling() {
  return (
    <div className="flex flex-col items-center gap-5">
      <SlingButton
        ariaLabel="Pull down and release, or press Enter, to return to the top"
        onSend={scrollToTop}
        axis="vertical"
        size={76}
        maxPull={150}
        padColor="#2563eb"
        iconColor="#ffffff"
        accentColor="#3b82f6"
        wellColor="#242b35"
        bandColor="#3b82f6"
        tapSends={false}
      />
      <button
        type="button"
        onClick={scrollToTop}
        className="cursor-target text-sm font-medium text-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent-bright)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
      >
        Back to top
      </button>
      <p className="mt-6 text-center text-sm text-[var(--text-secondary)]">
        Pull it down… and let go.
      </p>
    </div>
  );
}
