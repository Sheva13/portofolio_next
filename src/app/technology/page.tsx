import Link from "next/link";
import BackToTopSling from "@/components/BackToTopSling";
import CursorGrid from "@/components/CursorGrid";
import DecryptedText from "@/components/DecryptedText";
import FadeContent from "@/components/FadeContent";
import GradientText from "@/components/GradientText";
import Lanyard from "@/components/Lanyard";
import LandscapeGate from "@/components/LandscapeGate";
import LogoLoop from "@/components/LogoLoop";
import ProjectsSection from "@/components/ProjectsSection";
import SectionSidebar from "@/components/SectionSidebar";
import TargetCursor from "@/components/TargetCursor";
import TechText from "@/components/TechText";
import { getProyek, getTeknologiLogoItems } from "@/db/queries";
import { getDict } from "@/lib/lang";

export const dynamic = "force-dynamic";

export default async function TechnologyPage() {
  const { t } = await getDict();
  const projects = await getProyek();
  const logoItems = await getTeknologiLogoItems();
  return (
    <LandscapeGate>
    <main id="top" className="relative min-h-svh overflow-x-clip bg-[var(--background)] text-[var(--text)]">
      {/* Uneven dark backdrop: graphite base with electric-blue light pools + vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "radial-gradient(55% 40% at 10% 0%, rgba(37, 99, 235, 0.18), transparent 62%), radial-gradient(48% 38% at 92% 22%, rgba(29, 78, 216, 0.14), transparent 65%), radial-gradient(65% 50% at 50% 112%, rgba(59, 130, 246, 0.10), transparent 65%), linear-gradient(180deg, #1b212b 0%, #171b22 42%, #12161d 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: "radial-gradient(90% 90% at 50% 40%, transparent 55%, var(--vignette) 100%)",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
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

      <SectionSidebar
        targets={[
          { label: t.common.sidebar.top, id: "top" },
          { label: t.common.sidebar.techStack, id: "tech-stack" },
          { label: t.common.sidebar.projects, id: "projects" },
          { label: t.common.sidebar.end, id: "end" },
        ]}
      />

      <div className="relative z-10">
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 md:px-10 lg:pl-32">
          <Link
            href="/"
            className="cursor-target text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            ← {t.nav.gateway}
          </Link>
          <span className="hidden text-sm font-semibold tracking-wide sm:block">
            FARREL SHEVA <span className="text-[var(--accent)]">.</span>
          </span>
          <nav aria-label={t.common.ariaNav} className="flex items-center gap-5 text-sm">
            <span aria-current="page" className="font-medium text-[var(--accent)]">
              Software
            </span>
            <Link
              href="/creative"
              className="cursor-target text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              Multimedia
            </Link>
            <Link
              href="/technology/contact"
              className="cursor-target text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              {t.nav.contact}
            </Link>
          </nav>
        </header>

        <section className="relative mx-auto w-full max-w-6xl px-5 pb-14 pt-10 md:px-10 md:pb-20 md:pt-16 lg:pl-32">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="min-w-0 max-w-3xl">
              <DecryptedText
                text={t.tech.eyebrow}
                animateOn="view"
                speed={40}
                scrambleColor="#3b82f6"
                className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--accent)]"
              />
              <h1 className="sr-only">Software Development</h1>
              <div aria-hidden className="mt-4 h-[76px] md:h-[124px]">
                <TechText
                  text="Software Development"
                  align="left"
                  fontSize={120}
                  fontWeight={650}
                  letterSpacing={-0.03}
                  color="#f5f7fa"
                  accentColor="#3b82f6"
                  reach={170}
                  softness={0.7}
                  dashLength={5}
                  dashGap={2.5}
                  strokeWidth={1.4}
                  lineStyle="dashed"
                  reveal="letter"
                  labels={false}
                  guides={false}
                  draggable={false}
                  intro="assemble"
                  introDuration={1.6}
                  className="h-full w-full"
                  style={{ marginLeft: "-5%" }}
                />
              </div>
              <FadeContent blur duration={0.9} delay={0.25} trigger="mount" once>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)] md:text-xl">
                  {t.tech.heroBefore}
                  <GradientText
                    colors={["#60a5fa", "#3b82f6", "#2563eb"]}
                    animationSpeed={6}
                  >
                    {t.tech.heroGradient}
                  </GradientText>
                  {t.tech.heroAfter}
                </p>
              </FadeContent>
            </div>

            <div className="relative mx-auto h-[400px] w-full max-w-[340px] md:h-[460px] lg:pointer-events-none lg:absolute lg:inset-y-0 lg:left-[50%] lg:right-[-8%] lg:h-auto lg:max-w-none">
              <p className="sr-only">{t.tech.lanyardSr}</p>
              <div className="h-full w-full lg:pointer-events-auto">
                <Lanyard
                  frontImage="/lanyard/software-front.webp"
                  backImage="/lanyard/software-back.webp"
                  imageFit="cover"
                  cardColor="#2563eb"
                  orientation="portrait"
                  finish="glossy"
                  metal="silver"
                  strapColor="#2563eb"
                  interactive
                  intro
                  extend={2.2}
                />
              </div>
            </div>
          </div>
        </section>

        <section
          id="tech-stack"
          className="scroll-mt-20 border-y border-[var(--border)]/60 bg-[var(--surface)]/20 py-10"
        >
          <div className="mx-auto w-full max-w-6xl px-5 md:px-10 lg:pl-32">
            <DecryptedText
              text={t.tech.stackLabel}
              animateOn="view"
              speed={40}
              scrambleColor="#3b82f6"
              className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--accent)]"
            />
            <p className="mt-2 text-sm text-[var(--text-secondary)]">{t.tech.stackIntro}</p>
          </div>
          <div className="mt-7">
            <LogoLoop
              logos={logoItems}
              speed={36}
              direction="left"
              logoHeight={30}
              gap={44}
              pauseOnHover
              hoverSpeed={10}
              scaleOnHover
              fadeOut
              fadeOutColor="#171b22"
              fadeOutWidth={90}
              labels="hover"
              muted={0.25}
              ariaLabel={t.tech.stackIntro}
            />
          </div>
        </section>

        <ProjectsSection projects={projects} t={t.projects} />

        <section id="end" className="relative scroll-mt-20 px-5 pb-24 pt-4 text-center">
          <DecryptedText
            text={t.tech.endEyebrow}
            animateOn="view"
            speed={40}
            scrambleColor="#3b82f6"
            className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--accent)]"
          />
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            {t.tech.endHeading}
          </h2>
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
                className="cursor-target transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                {t.nav.gateway}
              </Link>
              <Link
                href="/creative"
                className="cursor-target transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                Multimedia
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
