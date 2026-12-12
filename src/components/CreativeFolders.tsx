"use client";

import DecryptedText from "@/components/DecryptedText";
import FadeContent from "@/components/FadeContent";
import Folder from "@/components/Folder";
import type { CreativeWork } from "@/data/creativeWorks";
import type { Dict } from "@/lib/i18n";

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

function jumpToWork(id: string) {
  document.getElementById("works")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  window.setTimeout(() => {
    window.dispatchEvent(new CustomEvent("open-work", { detail: { id } }));
  }, 450);
}

function pick(works: CreativeWork[], ids: string[]): CreativeWork[] {
  return ids
    .map((id) => works.find((w) => w.id === id))
    .filter((w): w is CreativeWork => Boolean(w));
}

export default function CreativeFolders({ works, t }: { works: CreativeWork[]; t: Dict["folders"] }) {
  const photography = pick(works, ["dekase-1", "dekase-3", "dekase-4", "dekase-8"]);
  const design = pick(works, [
    "pamflet-aspimasi",
    "infografis-kesehatan-mental",
    "justbored-1",
    "guest-lecture-germany-1",
  ]);

  return (
    <section id="folders" className="relative mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-16 md:px-10 md:py-20 lg:pl-32">
      <div className="text-center">
        <DecryptedText
          text={t.eyebrow}
          animateOn="view"
          speed={40}
          scrambleColor="#a78bfa"
          className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--accent)]"
        />
        <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{t.heading}</h2>
        <p className="mx-auto mt-3 max-w-md text-[var(--text-secondary)]">{t.intro}</p>
      </div>

      <div className="mt-12 grid items-start justify-items-center gap-14 md:grid-cols-2">
        <FadeContent blur duration={0.8} threshold={0.1} once>
          <Folder
            label={t.photographyLabel}
            color="#7c3aed"
            paperColor="#ffffff"
            items={photography.map((w) => ({ title: w.title, image: w.img, alt: w.title }))}
            size={1.15}
            openOn="click"
            zoomOnClick={false}
            onItemClick={(_item, index) => {
              const work = photography[index];
              if (work) jumpToWork(work.id);
            }}
          />
          <p className="mt-4 text-center text-sm text-[var(--text-secondary)]">
            {t.photographySub}
          </p>
        </FadeContent>
        <FadeContent blur duration={0.8} delay={0.1} threshold={0.1} once>
          <Folder
            label={t.designLabel}
            color="#fb8c72"
            paperColor="#ffffff"
            items={design.map((w) => ({ title: w.title, image: w.img, alt: w.title }))}
            size={1.15}
            openOn="click"
            zoomOnClick={false}
            onItemClick={(_item, index) => {
              const work = design[index];
              if (work) jumpToWork(work.id);
            }}
          />
          <p className="mt-4 text-center text-sm text-[var(--text-secondary)]">
            {t.designSub}
          </p>
        </FadeContent>
      </div>
    </section>
  );
}
