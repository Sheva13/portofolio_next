import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import MagnetLines from "@/components/MagnetLines";
import LanguageToggle from "@/components/LanguageToggle";
import { getKaryaDetail, getKaryaLain } from "@/db/queries";
import { getDict } from "@/lib/lang";

export const dynamic = "force-dynamic";

export default async function CreativeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { lang, t } = await getDict();
  const work = await getKaryaDetail(slug, lang);
  if (!work) notFound();
  const related = await getKaryaLain(slug, work.category);

  const sections: Array<{ heading: string; body: string | null }> = [
    { heading: t.detailCreative.about, body: work.description ?? null },
    { heading: t.detailCreative.concept, body: work.konsep },
    { heading: t.detailCreative.role, body: work.peran },
    { heading: t.detailCreative.process, body: work.catatanProses },
  ].filter((s): s is { heading: string; body: string } => Boolean(s.body));
  const categoryLabel = t.works.filters[work.category] ?? work.category;

  return (
    <main
      className="relative min-h-svh overflow-x-clip bg-[var(--background)] text-[var(--text)]"
      style={
        {
          "--accent": "#a78bfa",
          "--accent-bright": "#7c3aed",
        } as CSSProperties
      }
    >
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <MagnetLines
          spacing={46}
          lineColor="#a78bfa"
          accentColor="#fb8c72"
          lineWidth={1.2}
          lineHeight={12}
          baseAngle={-8}
          mode="attract"
          shape="line"
          radius={190}
          fade={0.32}
          edgeFade={0.3}
          stretch={0.5}
          inertia={0.4}
          ripple={0.25}
          clickPulse
          intro
          idle
          maxDevicePixelRatio={1.25}
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "radial-gradient(55% 40% at 10% 0%, rgba(167, 139, 250, 0.13), transparent 62%), radial-gradient(48% 38% at 92% 18%, rgba(251, 140, 114, 0.08), transparent 65%), radial-gradient(90% 90% at 50% 40%, transparent 55%, var(--vignette) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-24 pt-6 md:px-10">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/creative#works"
            className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            {t.detailCreative.backAll}
          </Link>
          <LanguageToggle initialLang={lang} />
        </div>

        <p className="mt-10 text-xs font-medium uppercase tracking-[0.35em] text-[var(--accent)]">
          {categoryLabel}
          {work.year ? ` · ${work.year}` : ""}
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
          {work.title}
        </h1>
        {work.subtitle ? (
          <p className="mt-3 text-lg text-[var(--text-secondary)]">{work.subtitle}</p>
        ) : null}

        <div className="mt-8 overflow-hidden rounded-3xl border border-[var(--border)] bg-black">
          {work.youtubeId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${work.youtubeId}?rel=0`}
              title={work.title}
              className="aspect-video w-full"
              allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : work.videoSrc ? (
            <video src={work.videoSrc} poster={work.img} controls playsInline className="max-h-[72vh] w-full" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={work.img} alt={work.title} className="max-h-[72vh] w-full object-contain" />
          )}
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0 max-w-3xl">
            {sections.map((section) => (
              <section key={section.heading} className="mt-10 first:mt-0">
                <h2 className="text-2xl font-semibold tracking-tight">{section.heading}</h2>
                <p className="mt-3 leading-relaxed text-[var(--text-secondary)]">{section.body}</p>
              </section>
            ))}
          </div>

          <aside className="h-fit rounded-3xl border border-[var(--border)] bg-[var(--surface)]/70 p-6">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--text-secondary)]">
              {t.detailCreative.category}
            </p>
            <p className="mt-1 font-medium">{categoryLabel}</p>
            {work.year ? (
              <>
                <p className="mt-5 text-xs font-medium uppercase tracking-[0.25em] text-[var(--text-secondary)]">
                  {t.detailCreative.year}
                </p>
                <p className="mt-1 font-medium">{work.year}</p>
              </>
            ) : null}
            {work.tools.length ? (
              <>
                <p className="mt-5 text-xs font-medium uppercase tracking-[0.25em] text-[var(--text-secondary)]">
                  {t.detailCreative.tools}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {work.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[11px] text-[var(--text-secondary)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </>
            ) : null}
          </aside>
        </div>

        {related.length ? (
          <section className="mt-16 border-t border-[var(--border)]/60 pt-10">
            <h2 className="text-2xl font-semibold tracking-tight">{t.detailCreative.moreInPrefix} {categoryLabel}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/creative/works/${r.id}`}
                  className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/60 transition-colors hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.img} alt="" className="h-40 w-full object-cover" loading="lazy" />
                  <span className="block px-4 py-3 text-sm font-medium">
                    {r.title} <span aria-hidden>→</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
