import Link from "next/link";
import type { CSSProperties } from "react";
import BackToTopSling from "@/components/BackToTopSling";
import BlurText from "@/components/BlurText";
import CreativeFolders from "@/components/CreativeFolders";
import CreativeWorks from "@/components/CreativeWorks";
import DecryptedText from "@/components/DecryptedText";
import FadeContent from "@/components/FadeContent";
import GradientText from "@/components/GradientText";
import Lanyard from "@/components/Lanyard";
import LandscapeGate from "@/components/LandscapeGate";
import MagnetLines from "@/components/MagnetLines";
import OrbitImages from "@/components/OrbitImages";
import ScrollParallax from "@/components/ScrollParallax";
import SectionSidebar from "@/components/SectionSidebar";
import TargetCursor from "@/components/TargetCursor";
import { getKarya } from "@/db/queries";
import { getDict } from "@/lib/lang";

const TOOLS = [
  { slug: "adobepremierepro", title: "Premiere Pro" },
  { slug: "adobeaftereffects", title: "After Effects" },
  { slug: "figma", title: "Figma" },
  { slug: "coreldraw", title: "CorelDRAW" },
];

export const dynamic = "force-dynamic";

export default async function CreativePage() {
  const { t } = await getDict();
  const works = await getKarya();
  const orbitImages = works
    .filter((w) => w.category === "Photography")
    .map((w) => ({ src: w.img, alt: w.title }));
  return (
    <LandscapeGate>
    <main
      id="top"
      className="relative min-h-svh overflow-x-clip bg-[var(--background)] text-[var(--text)]"
      style={
        {
          "--accent": "#a78bfa",
          "--accent-bright": "#7c3aed",
        } as CSSProperties
      }
    >
      {/* Magnetic lines background (fixed canvas, drifts with scroll via parallax) */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <ScrollParallax className="h-[140%] w-full">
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
        </ScrollParallax>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "radial-gradient(55% 40% at 10% 0%, rgba(167, 139, 250, 0.13), transparent 62%), radial-gradient(48% 38% at 92% 18%, rgba(251, 140, 114, 0.08), transparent 65%), radial-gradient(90% 90% at 50% 40%, transparent 55%, var(--vignette) 100%)",
        }}
      />

      <SectionSidebar
        targets={[
          { label: t.common.sidebar.top, id: "top" },
          { label: t.common.sidebar.orbit, id: "orbit" },
          { label: t.common.sidebar.works, id: "works" },
          { label: t.common.sidebar.folders, id: "folders" },
          { label: t.common.sidebar.end, id: "end" },
        ]}
      />

      <div className="relative z-10">
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 md:px-10 lg:pl-32">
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
            <span aria-current="page" className="font-medium text-[var(--accent)]">
              Multimedia
            </span>
            <Link
              href="/creative/contact"
              className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              {t.nav.contact}
            </Link>
          </nav>
        </header>

        <section className="relative mx-auto w-full max-w-6xl scroll-mt-20 px-5 pb-14 pt-10 md:px-10 md:pb-20 md:pt-16 lg:pl-32">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="min-w-0 max-w-3xl">
              <DecryptedText
                text={t.creative.eyebrow}
                animateOn="view"
                speed={40}
                scrambleColor="#a78bfa"
                className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--accent)]"
              />
              <h1 className="mt-4 text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
                <BlurText
                  text="Multimedia Designer"
                  animateBy="words"
                  direction="bottom"
                  effect="blur"
                  trigger="load"
                  delay={140}
                  stepDuration={0.4}
                />
              </h1>
              <FadeContent blur duration={0.9} delay={0.3} trigger="mount" once>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)] md:text-xl">
                  {t.creative.heroBefore}
                  <GradientText colors={["#a78bfa", "#fb8c72", "#c4b5fd"]} animationSpeed={7}>
                    {t.creative.heroGradient}
                  </GradientText>
                  {t.creative.heroAfter}
                </p>
              </FadeContent>

              <FadeContent blur duration={0.9} delay={0.45} trigger="mount" once>
                <ul className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3" aria-label={t.tech.stackIntro}>
                  {TOOLS.map((tool) => (
                    <li key={tool.slug} className="flex items-center gap-2.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/tech/${tool.slug}.svg`} alt="" className="h-7 w-7" loading="lazy" />
                      <span className="text-sm text-[var(--text-secondary)]">{tool.title}</span>
                    </li>
                  ))}
                </ul>
              </FadeContent>
            </div>

            <div className="relative mx-auto h-[400px] w-full max-w-[340px] md:h-[460px] lg:pointer-events-none lg:absolute lg:inset-y-0 lg:left-[50%] lg:right-[-8%] lg:h-auto lg:max-w-none">
              <p className="sr-only">{t.creative.lanyardSr}</p>
              <div className="h-full w-full lg:pointer-events-auto">
                <Lanyard
                  frontImage="/lanyard/multimedia-front.webp"
                  backImage="/lanyard/multimedia-back.webp"
                  imageFit="cover"
                  cardColor="#2563eb"
                  orientation="portrait"
                  finish="glossy"
                  metal="silver"
                  strapColor="#7c3aed"
                  interactive
                  intro
                  extend={2.2}
                />
              </div>
            </div>
          </div>
        </section>

        <section id="orbit" className="relative mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-14 md:px-10 lg:pl-32">
          <div className="text-center">
            <DecryptedText
              text={t.creative.orbitEyebrow}
              animateOn="view"
              speed={40}
              scrambleColor="#a78bfa"
              className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--accent)]"
            />
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{t.creative.orbitHeading}</h2>
            <p className="mx-auto mt-3 max-w-md text-[var(--text-secondary)]">{t.creative.orbitText}</p>
          </div>
          <FadeContent blur duration={0.9} threshold={0.1} once>
            <div className="relative mx-auto mt-8 max-w-3xl">
              <OrbitImages
                images={orbitImages}
                altPrefix={t.creative.orbitAltPrefix}
                shape="ellipse"
                baseWidth={640}
                radiusX={250}
                radiusY={112}
                itemSize={68}
                duration={42}
                direction="normal"
                showPath={false}
                depth={0.5}
                hoverScale={1.08}
                draggable
                responsive
                width="100%"
                height={360}
                centerContent={
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/20 bg-black/30 text-center shadow-2xl backdrop-blur-sm">
                    <span className="px-3 text-[11px] font-semibold uppercase leading-relaxed tracking-[0.25em] text-white/85">
                      {t.creative.orbitCenterTop}
                      <br />
                      {t.creative.orbitCenterBottom}
                    </span>
                  </div>
                }
              />
            </div>
          </FadeContent>
        </section>

        <CreativeWorks works={works} t={t.works} />

        <CreativeFolders works={works} t={t.folders} />

        <section id="end" className="relative scroll-mt-20 px-5 pb-24 pt-6 text-center">
          <DecryptedText
            text={t.creative.endEyebrow}
            animateOn="view"
            speed={40}
            scrambleColor="#a78bfa"
            className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--accent)]"
          />
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            {t.creative.endHeading}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[var(--text-secondary)]">{t.creative.endText}</p>
          <div className="mt-8 flex items-center justify-center gap-6 text-sm font-medium">
            <Link
              href="/technology"
              className="text-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent-bright)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              {t.creative.softwareDevLink}
            </Link>
            <Link
              href="/"
              className="text-[var(--text-secondary)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              {t.creative.backGateway}
            </Link>
          </div>
          <div className="mt-24 md:mt-28">
            <BackToTopSling backToTop={t.sling.backToTop} pullHint={t.sling.pullHint} ariaLabel={t.sling.ariaLabel} />
          </div>
        </section>

        <footer className="border-t border-[var(--border)]/60">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-[var(--text-secondary)] md:px-10 lg:pl-32">
            <span>© 2026 Farrel Sheva Basudewa</span>
            <span className="flex gap-5">
              <Link
                href="/"
                className="transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                {t.nav.gateway}
              </Link>
              <Link
                href="/technology"
                className="transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                Software
              </Link>
            </span>
          </div>
        </footer>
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
    </LandscapeGate>
  );
}
