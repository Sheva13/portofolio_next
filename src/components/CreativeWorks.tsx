"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import DecryptedText from "@/components/DecryptedText";
import Masonry from "@/components/Masonry";
import type { CreativeCategory, CreativeWork } from "@/data/creativeWorks";
import type { Dict } from "@/lib/i18n";

type WorksDict = Dict["works"];

const FILTERS: Array<"All" | CreativeCategory> = ["All", "Photography", "Design", "Video"];

function isVideo(work: CreativeWork) {
  return Boolean(work.videoSrc || work.youtubeId);
}

export default function CreativeWorks({ works, t }: { works: CreativeWork[]; t: WorksDict }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visible = useMemo(
    () => (filter === "All" ? works : works.filter((w) => w.category === filter)),
    [filter, works],
  );
  const selectedIndex = visible.findIndex((w) => w.id === selectedId);
  const selected = selectedIndex >= 0 ? visible[selectedIndex] : null;

  const close = useCallback(() => setSelectedId(null), []);
  const step = useCallback(
    (dir: 1 | -1) => {
      if (selectedIndex < 0) return;
      const next = visible[(selectedIndex + dir + visible.length) % visible.length];
      if (next) setSelectedId(next.id);
    },
    [selectedIndex, visible],
  );

  useEffect(() => {
    if (!selected) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selected, close, step]);

  // Folder notes (CreativeFolders) ask to open a specific work here.
  useEffect(() => {
    const handler = (e: Event) => {
      const id = (e as CustomEvent<{ id: string }>).detail?.id;
      if (id) {
        setFilter("All");
        setSelectedId(id);
      }
    };
    window.addEventListener("open-work", handler);
    return () => window.removeEventListener("open-work", handler);
  }, []);

  return (
    <section id="works" className="relative mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-16 md:px-10 md:py-20 lg:pl-32">
      <DecryptedText
        text={t.selectedWorks}
        animateOn="view"
        speed={38}
        scrambleColor="#a78bfa"
        className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--accent)]"
      />
      <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{t.heading}</h2>
      <p className="mt-3 max-w-xl text-[var(--text-secondary)]">{t.intro}</p>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={t.filterLabel}>
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
              filter === f
                ? "bg-[var(--accent-bright)] text-white"
                : "border border-[var(--border)] bg-[var(--surface)]/60 text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text)]"
            }`}
          >
            {t.filters[f]}
          </button>
        ))}
      </div>

      <div className="mt-10">
        <Masonry
          key={filter}
          items={visible.map((w) => ({
            id: w.id,
            img: w.img,
            width: w.width,
            height: w.height,
            title: w.title,
            description: `${w.category}${w.year ? ` · ${w.year}` : ""}${isVideo(w) ? " · Video" : ""}`,
            alt: w.title,
          }))}
          columns="auto"
          columnWidth={300}
          gap={18}
          animateFrom="bottom"
          stagger={0.04}
          duration={0.7}
          blurToFocus
          revealOnScroll
          hoverEffect="lift"
          captions="hover"
          parallax={0}
          lightbox={false}
          draggable={false}
          onItemClick={(item) => setSelectedId(String(item.id))}
        />
      </div>

      {selected ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label={t.close}
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-2xl leading-none text-white transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            ×
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label={t.previous}
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 text-2xl text-white transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:left-6"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label={t.next}
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 text-2xl text-white transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:right-6"
          >
            ›
          </button>

          <figure className="max-h-full w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            {selected.youtubeId ? (
              <iframe
                key={selected.id}
                src={`https://www.youtube-nocookie.com/embed/${selected.youtubeId}?autoplay=1&rel=0`}
                title={selected.title}
                className="aspect-video w-full rounded-2xl bg-black"
                allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : selected.videoSrc ? (
              <video
                key={selected.id}
                src={selected.videoSrc}
                poster={selected.img}
                controls
                autoPlay
                playsInline
                className="mx-auto max-h-[72vh] w-auto max-w-full rounded-2xl bg-black"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={selected.img}
                alt={selected.title}
                className="mx-auto max-h-[72vh] w-auto max-w-full rounded-2xl object-contain"
              />
            )}
            <figcaption className="mt-4 text-center">
              <p className="text-lg font-semibold text-white">{selected.title}</p>
              <p className="mt-1 text-sm text-white/70">
                {t.filters[selected.category]}
                {selected.year ? ` · ${selected.year}` : ""}
                {selected.tools.length ? ` · ${selected.tools.join(" · ")}` : ""}
              </p>
              {selected.description ? (
                <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-white/70">{selected.description}</p>
              ) : null}
              {selected.subtitle ? <p className="mt-1 text-sm text-white/60">{selected.subtitle}</p> : null}
              {isVideo(selected) ? (
                <Link
                  href={`/creative/works/${selected.id}`}
                  className="mt-4 inline-block rounded-full bg-[var(--accent-bright)] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  {t.viewDetails} →
                </Link>
              ) : null}
            </figcaption>
          </figure>
        </div>
      ) : null}
    </section>
  );
}
