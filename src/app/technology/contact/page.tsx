import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import CursorGrid from "@/components/CursorGrid";
import DecryptedText from "@/components/DecryptedText";
import LandscapeGate from "@/components/LandscapeGate";
import { getDict } from "@/lib/lang";

export default async function TechnologyContactPage() {
  const { t } = await getDict();
  return (
    <LandscapeGate>
    <main className="relative min-h-svh overflow-x-clip bg-[var(--background)] text-[var(--text)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(55% 40% at 10% 0%, rgba(37, 99, 235, 0.16), transparent 62%), radial-gradient(48% 38% at 92% 22%, rgba(29, 78, 216, 0.12), transparent 65%), linear-gradient(180deg, #1b212b 0%, #171b22 45%, #12161d 100%)",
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

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 md:px-10 lg:pl-32">
        <Link
          href="/"
          className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          ← {t.nav.gateway}
        </Link>
        <span className="hidden text-sm font-semibold tracking-wide sm:block">
          FARREL SHEVA <span className="text-[var(--accent)]">.</span>
        </span>
        <nav aria-label={t.common.ariaNav} className="flex items-center gap-5 text-sm">
          <Link
            href="/technology"
            className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            Software
          </Link>
          <Link
            href="/creative"
            className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            Multimedia
          </Link>
          <span aria-current="page" className="font-medium text-[var(--accent)]">
            {t.nav.contact}
          </span>
        </nav>
      </header>

      <div className="relative z-10 mx-auto w-full max-w-2xl px-5 pb-24 pt-12 md:pt-16">
        <DecryptedText
          text={t.contact.contactLabel}
          animateOn="view"
          speed={40}
          scrambleColor="#3b82f6"
          className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--accent)]"
        />
        <h1 className="mt-3 text-5xl font-semibold tracking-tight">{t.contact.hello}</h1>
        <p className="mt-4 leading-relaxed text-[var(--text-secondary)]">{t.contact.techIntro}</p>

        <div className="mt-8">
          <ContactForm jalur="teknologi" t={t.contact.form} />
        </div>

        <p className="mt-6 text-center text-sm text-[var(--text-secondary)]">
          {t.contact.directBefore}
          <a
            href="mailto:farrelsheva13@gmail.com"
            className="font-medium text-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent-bright)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            farrelsheva13@gmail.com
          </a>
          .
        </p>
      </div>
    </main>
    </LandscapeGate>
  );
}
