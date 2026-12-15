"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import DecryptedText from "@/components/DecryptedText";
import FadeContent from "@/components/FadeContent";
import FolderFloat from "@/components/FolderFloat";
import type { TechProjectView } from "@/db/queries";
import type { Dict } from "@/lib/i18n";

type ProjectsDict = Dict["projects"];

const FILTERS = ["All", "Web App", "Desktop", "Security"] as const;
type Filter = (typeof FILTERS)[number];

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

function TechRow({ project }: { project: TechProjectView }) {
  const withLogo = project.technologies.filter((t) => t.logo);
  const chips = project.technologies.filter((t) => !t.logo).map((t) => t.nama);
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
      {withLogo.map((t) => (
        <img
          key={t.kode}
          src={`/tech/${t.logo}`}
          alt={t.nama}
          title={t.nama}
          className="h-5 w-5"
          loading="lazy"
        />
      ))}
      {chips.map((chip) => (
        <span
          key={chip}
          className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[11px] text-[var(--text-secondary)]"
        >
          {chip}
        </span>
      ))}
    </div>
  );
}

function ProjectLinks({ project, t }: { project: TechProjectView; t: ProjectsDict }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
      <Link
        href={`/technology/projects/${project.slug}`}
        className="cursor-target text-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent-bright)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
      >
        {t.viewDetails} <span aria-hidden>→</span>
      </Link>
      {project.repo ? (
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          className="cursor-target text-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent-bright)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          {t.repository} <span aria-hidden>↗</span>
        </a>
      ) : null}
      {project.demo ? (
        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          className="cursor-target text-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent-bright)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          {t.liveDemo} <span aria-hidden>↗</span>
        </a>
      ) : null}
      {project.mobileRepo ? (
        <a
          href={project.mobileRepo}
          target="_blank"
          rel="noreferrer"
          className="cursor-target text-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent-bright)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          {t.mobileApp} <span aria-hidden>↗</span>
        </a>
      ) : null}
    </div>
  );
}

function MediaPanel({ project, large = false }: { project: TechProjectView; large?: boolean }) {
  const logo = project.technologies.find((t) => t.logo)?.logo;
  return (
    <div
      aria-hidden
      className={`relative overflow-hidden ${large ? "min-h-56 lg:min-h-full" : "h-36 sm:h-auto sm:min-h-36"}`}
      style={{ backgroundImage: `linear-gradient(135deg, ${project.accentFrom}, ${project.accentTo})` }}
    >
      {project.preview ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.preview}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
      ) : logo ? (
        <img
          src={`/tech/${logo}`}
          alt=""
          className={`absolute -right-6 -top-6 rotate-12 opacity-20 ${large ? "h-56 w-56" : "h-32 w-32"}`}
        />
      ) : null}
      {project.preview ? null : (
        <span className="absolute bottom-4 left-5 text-4xl font-bold tracking-tight text-white/90 lg:text-5xl">
          {project.initials}
        </span>
      )}
      <span className="absolute right-5 top-4 rounded-full bg-black/30 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-white/85">
        {project.categories.join(" · ")}
      </span>
    </div>
  );
}

export default function ProjectsSection({ projects, t }: { projects: TechProjectView[]; t: ProjectsDict }) {
  const [filter, setFilter] = useState<Filter>("All");

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter, projects],
  );
  const featured = filtered.find((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured);

  const jumpToProject = (slug: string) => {
    setFilter("All");
    window.setTimeout(() => {
      document
        .getElementById(`project-${slug}`)
        ?.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
    }, 80);
  };

  return (
    <section id="projects" className="relative mx-auto w-full max-w-6xl scroll-mt-24 px-5 py-16 md:px-10 md:py-20 lg:pl-32">
      <div className="flex flex-wrap items-start justify-between gap-10">
        <div className="max-w-xl">
          <DecryptedText
            text={t.selectedWorks}
            animateOn="view"
            speed={38}
            scrambleColor="#3b82f6"
            className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--accent)]"
          />
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{t.heading}</h2>
          <p className="mt-3 text-[var(--text-secondary)]">{t.intro}</p>

          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={t.filterLabel}>
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`cursor-target rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  filter === f
                    ? "bg-[var(--accent-bright)] text-white"
                    : "border border-[var(--border)] bg-[var(--surface)]/60 text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text)]"
                }`}
              >
                {t.filters[f]}
              </button>
            ))}
          </div>
        </div>

        <div className="relative z-20 shrink-0">
          <FolderFloat
            items={projects.map((p) => ({ label: p.title, value: p.slug }))}
            label={t.folderLabel}
            sublabel={t.folderSublabel}
            trigger="click"
            closeOnSelect
            width={280}
            height={190}
            folderColor="#242b35"
            frontColor="#2563eb"
            paperColor="#eef2f7"
            itemTextColor="#172033"
            labelColor="#f5f7fa"
            onSelect={(value) => jumpToProject(value)}
          />
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-10">
        {featured ? (
          <FadeContent blur duration={0.9} threshold={0.08} once>
            <article
              id={`project-${featured.slug}`}
              className="cursor-target grid scroll-mt-28 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]/70 lg:grid-cols-2"
            >
              <MediaPanel project={featured} large />
              <div className="p-6 md:p-8">
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent)]">
                  {t.featured}
                </p>
                <h3 className="mt-2 text-2xl font-semibold md:text-3xl">
                  <Link
                    href={`/technology/projects/${featured.slug}`}
                    className="transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                  >
                    {featured.title}
                  </Link>
                </h3>
                <p className="mt-3 leading-relaxed text-[var(--text-secondary)]">{featured.summary}</p>
                {featured.status ? (
                  <p className="mt-4 text-sm text-[var(--text-secondary)]">
                    <span className="font-medium text-[var(--text)]">{t.statusLabel}</span> {featured.status}
                  </p>
                ) : null}
                <TechRow project={featured} />
                <ProjectLinks project={featured} t={t} />
              </div>
            </article>
          </FadeContent>
        ) : null}

        <div>
          {rest.map((project, index) => (
            <FadeContent key={project.slug} blur duration={0.8} delay={index * 0.06} threshold={0.08} once>
              <article
                id={`project-${project.slug}`}
                className="cursor-target grid scroll-mt-28 gap-5 border-t border-[var(--border)] py-7 transition-colors first:border-t-0 hover:bg-[var(--surface)]/40 sm:grid-cols-[11rem_1fr] sm:gap-7 sm:px-4"
              >
                <MediaPanel project={project} />
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold md:text-2xl">
                    <Link
                      href={`/technology/projects/${project.slug}`}
                      className="transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-2 leading-relaxed text-[var(--text-secondary)]">{project.summary}</p>
                  {project.status ? (
                    <p className="mt-3 text-sm text-[var(--text-secondary)]">
                      <span className="font-medium text-[var(--text)]">{t.statusLabel}</span> {project.status}
                    </p>
                  ) : null}
                  <TechRow project={project} />
                  <ProjectLinks project={project} t={t} />
                </div>
              </article>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
}
