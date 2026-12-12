import Link from "next/link";
import CursorGrid from "@/components/CursorGrid";
import LanguageToggle from "@/components/LanguageToggle";
import Lanyard from "@/components/Lanyard";
import { getDict } from "@/lib/lang";

export default async function Home() {
  const { lang, t } = await getDict();
  return (
    <main className="relative flex h-svh flex-col overflow-hidden bg-[var(--background)] text-[var(--text)]">
      {/* AmbientBackground dimatikan sementara (file tetap ada, tinggal render lagi untuk mengaktifkan) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <CursorGrid
          cellSize={26}
          gridStyle="lines"
          color="#3b82f6"
          gridColor="#3b82f6"
          radius={170}
          falloff="smooth"
          highlight="area"
          spotlight={0.35}
          fillOpacity={0.16}
          gridOpacity={0.08}
          maxOpacity={0.9}
          lineWidth={1}
          holdTime={350}
          fadeDuration={900}
          clickPulse
          pulseSpeed={600}
          ambient={0.04}
          edgeFade={0.2}
          dpr={1.25}
          style={{ pointerEvents: "none" }}
        />
      </div>

      <div className="absolute right-5 top-5 z-30 md:right-10">
        <LanguageToggle initialLang={lang} />
      </div>

      <header className="relative z-10 px-6 pt-7 text-center md:pt-10">
        <div className="flex items-center justify-center gap-4">
          <span
            aria-hidden
            className="h-px w-10 bg-gradient-to-r from-transparent to-[var(--accent)] md:w-16"
          />
          <p className="text-[11px] font-medium uppercase tracking-[0.4em] text-[var(--text-secondary)] md:text-xs">
            {t.gateway.welcome}
          </p>
          <span
            aria-hidden
            className="h-px w-10 bg-gradient-to-l from-transparent to-[var(--accent)] md:w-16"
          />
        </div>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          Farrel Sheva Basudewa
        </h1>
        <p className="mt-3 text-base text-[var(--text-secondary)] md:text-xl">
          <span className="font-medium text-[var(--accent)]">Multimedia Designer</span>
          <span aria-hidden className="mx-3 text-[var(--border)]">
            ·
          </span>
          <span className="font-medium text-[var(--accent)]">Software Developer</span>
        </p>
      </header>

      <section aria-label="Farrel Sheva Basudewa's lanyard" className="relative z-0 min-h-0 flex-1">
        <p className="sr-only">{t.gateway.lanyardSr}</p>
        <Lanyard
          frontImage="/lanyard/multimedia-front.webp"
          backImage="/lanyard/software-front.webp"
          imageFit="cover"
          cardColor="#2563eb"
          orientation="portrait"
          finish="glossy"
          metal="silver"
          strapColor="#2563eb"
          interactive
          intro
        />
      </section>

      <Link
        href="/creative"
        aria-label="Explore multimedia portfolio"
        className="group absolute left-5 top-1/2 z-20 -translate-y-1/2 py-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] md:left-10"
      >
        <span className="whitespace-nowrap text-lg font-medium tracking-wide md:text-2xl">
          <span
            aria-hidden
            className="mr-2 inline-block text-[var(--accent)] transition-transform group-hover:-translate-x-1"
          >
            ←
          </span>
          {t.gateway.exploreMultimedia}
        </span>
        <span
          aria-hidden
          className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 group-hover:scale-x-100"
        />
      </Link>

      <Link
        href="/technology"
        aria-label="Explore software development portfolio"
        className="group absolute right-5 top-1/2 z-20 -translate-y-1/2 py-2 text-right text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] md:right-10"
      >
        <span className="whitespace-nowrap text-lg font-medium tracking-wide md:text-2xl">
          {t.gateway.exploreSoftware}
          <span
            aria-hidden
            className="ml-2 inline-block text-[var(--accent)] transition-transform group-hover:translate-x-1"
          >
            →
          </span>
        </span>
        <span
          aria-hidden
          className="absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-[var(--accent)] transition-transform duration-300 group-hover:scale-x-100"
        />
      </Link>

      <p className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap text-[11px] tracking-wide text-[var(--text-secondary)] md:text-xs">
        {t.gateway.hint}
      </p>
    </main>
  );
}
