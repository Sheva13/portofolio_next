import Link from "next/link";
import { notFound } from "next/navigation";
import CursorGrid from "@/components/CursorGrid";
import TargetCursor from "@/components/TargetCursor";
import { getProyekDetail, getProyekLain } from "@/db/queries";
import { getDict } from "@/lib/lang";

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { t } = await getDict();
  const project = await getProyekDetail(slug);
  if (!project) notFound();
  const related = await getProyekLain(slug);

  const sections: Array<{ heading: string; body: string | null }> = [
    { heading: t.detailTech.theProblem, body: project.masalah },
    { heading: t.detailTech.myRole, body: project.peran },
    { heading: t.detailTech.howBuilt, body: project.proses },
    { heading: t.detailTech.implementation, body: project.implementasi },
    { heading: t.detailTech.theResult, body: project.hasil },
    { heading: t.detailTech.limitations, body: project.keterbatasan },
  ].filter((s): s is { heading: string; body: string } => Boolean(s.body));

  const firstLogo = project.technologies.find((t) => t.logo);

  return (
    <main className="relative min-h-svh overflow-x-clip bg-[var(--background)] text-[var(--text)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(55% 40% at 10% 0%, rgba(37, 99, 235, 0.16), transparent 62%), radial-gradient(48% 38% at 92% 22%, rgba(29, 78, 216, 0.12), transparent 65%), linear-gradient(180deg, #1b212b 0%, #171b22 42%, #12161d 100%)",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <CursorGrid
          cellSize={26}
          gridStyle="lines"
          color="#3b82f6"
          gridColor="#3b82f6"
          radius={170}
          falloff="smooth"
          highlight="area"
          spotlight={0.3}
          fillOpacity={0.12}
          gridOpacity={0.055}
          maxOpacity={0.85}
          lineWidth={1}
          holdTime={350}
          fadeDuration={900}
          clickPulse
          pulseSpeed={600}
          ambient={0.03}
          edgeFade={0.2}
          dpr={1.25}
          style={{ pointerEvents: "none" }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-24 pt-6 md:px-10">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/technology"
            className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            {t.detailTech.backAll}
          </Link>
        </div>

        <div
          aria-hidden
          className={`relative mt-8 overflow-hidden rounded-3xl ${project.preview ? "" : "h-52 md:h-64"}`}
          style={{ backgroundImage: `linear-gradient(135deg, ${project.accentFrom}, ${project.accentTo})` }}
        >
          {project.preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.preview}
              alt=""
              className="block h-auto w-full"
            />
          ) : firstLogo?.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`/tech/${firstLogo.logo}`}
              alt=""
              className="absolute -right-8 -top-8 h-64 w-64 rotate-12 opacity-20"
            />
          ) : null}
          {project.preview ? null : (
            <span className="absolute bottom-5 left-6 text-6xl font-bold tracking-tight text-white/90 md:text-7xl">
              {project.initials}
            </span>
          )}
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--accent)]">
              {project.categories.join(" · ")}
              {project.tahun ? ` · ${project.tahun}` : ""}
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">{project.title}</h1>
            {project.summary ? (
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </p>
            ) : null}

            {sections.map((section) => (
              <section key={section.heading} className="mt-10">
                <h2 className="text-2xl font-semibold tracking-tight">{section.heading}</h2>
                <p className="mt-3 leading-relaxed text-[var(--text-secondary)]">{section.body}</p>
              </section>
            ))}
          </div>

          <aside className="h-fit rounded-3xl border border-[var(--border)] bg-[var(--surface)]/70 p-6">
            {project.status ? (
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--text-secondary)]">
                  {t.detailTech.status}
                </p>
                <p className="mt-1 font-medium">{project.status}</p>
              </div>
            ) : null}

            <div className="mt-6">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--text-secondary)]">
                {t.detailTech.technologies}
              </p>
              <ul className="mt-3 flex flex-col gap-2.5">
                {project.technologies.map((t) => (
                  <li key={t.kode} className="flex items-center gap-3 text-sm">
                    {t.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={`/tech/${t.logo}`} alt="" className="h-5 w-5" loading="lazy" />
                    ) : (
                      <span className="h-5 w-5 rounded-md border border-[var(--border)]" aria-hidden />
                    )}
                    {t.nama}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 text-sm font-medium">
              {project.repo ? (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent-bright)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  {t.detailTech.repository} ↗
                </a>
              ) : null}
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent-bright)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  {t.detailTech.liveDemo} ↗
                </a>
              ) : null}
              {project.mobileRepo ? (
                <a
                  href={project.mobileRepo}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent-bright)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  {t.detailTech.mobileApp} ↗
                </a>
              ) : null}
            </div>
          </aside>
        </div>

        {related.length ? (
          <section className="mt-16 border-t border-[var(--border)]/60 pt-10">
            <h2 className="text-2xl font-semibold tracking-tight">{t.detailTech.otherProjects}</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.kode}
                  href={`/technology/projects/${r.kode}`}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/60 px-5 py-4 text-sm font-medium transition-colors hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  {r.judul} <span aria-hidden>→</span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>

      <TargetCursor
        targetSelector="a, button, .cursor-target"
        cursorColor="#ffffff"
        cursorColorOnTarget="#ffffff"
        spinDuration={2.4}
        hoverDuration={0.2}
        parallaxOn
        hideDefaultCursor={true}
        size={20}
        cornerSize={7}
        thickness={2}
        padding={6}
        matchRadius={false}
        dotSize={3}
        blendMode="difference"
        showLabel={false}
        clickEffect
      />
    </main>
  );
}
