import Link from "next/link";
import type { CSSProperties } from "react";
import ContactForm from "@/components/ContactForm";
import DecryptedText from "@/components/DecryptedText";
import LandscapeGate from "@/components/LandscapeGate";
import MagnetLines from "@/components/MagnetLines";
import { getDict } from "@/lib/lang";

export default async function CreativeContactPage() {
  const { t } = await getDict();
  return (
    <LandscapeGate>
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
          scrambleColor="#a78bfa"
          className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--accent)]"
        />
        <h1 className="mt-3 text-5xl font-semibold tracking-tight">{t.contact.hello}</h1>
        <p className="mt-4 leading-relaxed text-[var(--text-secondary)]">{t.contact.creativeIntro}</p>

        <div className="mt-8">
          <ContactForm jalur="kreatif" t={t.contact.form} />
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
