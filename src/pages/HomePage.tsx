import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Compass,
  FlaskConical,
  Gamepad2,
  Hammer,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import {
  ABOUT_COPY,
  CONTACT_COPY,
  FOCUS_AREAS,
  JOURNEY_STAGES,
  LEARNING_LOOP,
  PERSONAL_CONFIG,
  PROJECTS,
  type FocusArea,
  type JourneyStage,
  type SculptureMode,
  type SectionId,
} from '../data/portfolio';
import { resolveActiveSection } from '../utils/portfolioLogic';
import { ArtImage } from '../components/ArtImage';
import { InteractiveCard } from '../components/InteractiveCard';
import { MagneticButton } from '../components/MagneticButton';
import { PageTransition } from '../components/transitions/PageTransition';

const LazyGlassSculptureScene = lazy(() =>
  import('../components/three/GlassSculptureScene').then((mod) => ({
    default: mod.GlassSculptureScene,
  })),
);

interface HomePageProps {
  onActiveSectionChange: (section: SectionId) => void;
  onScrollToSection: (section: SectionId) => void;
}

const HEADLINE_LINES = ['Exploring ideas.', "Building what's next."];
const HOME_SECTION_IDS: SectionId[] = ['home', 'about', 'focus', 'projects', 'journey'];

function FocusMiniIcon({ id }: { id: FocusArea['id'] }) {
  switch (id) {
    case 'ai':
      return <BrainCircuit className="h-4 w-4" aria-hidden="true" />;
    case 'software':
      return <Code2 className="h-4 w-4" aria-hidden="true" />;
    case 'cybersecurity':
      return <ShieldCheck className="h-4 w-4" aria-hidden="true" />;
    case 'gamedev':
      return <Gamepad2 className="h-4 w-4" aria-hidden="true" />;
  }
}

function JourneyMiniIcon({ id }: { id: JourneyStage['id'] }) {
  switch (id) {
    case 'explore':
      return <Compass className="h-4 w-4" aria-hidden="true" />;
    case 'experiment':
      return <FlaskConical className="h-4 w-4" aria-hidden="true" />;
    case 'build':
      return <Hammer className="h-4 w-4" aria-hidden="true" />;
    case 'improve':
      return <RefreshCw className="h-4 w-4" aria-hidden="true" />;
  }
}

export function HomePage({
  onActiveSectionChange,
  onScrollToSection,
}: HomePageProps) {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const [sculptureMode, setSculptureMode] = useState<SculptureMode>('sculptural');

  const pointerX = useMotionValue(68);
  const pointerY = useMotionValue(36);
  const smoothX = useSpring(pointerX, { stiffness: 95, damping: 28 });
  const smoothY = useSpring(pointerY, { stiffness: 95, damping: 28 });
  const ambientLight = useMotionTemplate`radial-gradient(680px circle at ${smoothX}% ${smoothY}%, rgba(37, 99, 235, 0.1), rgba(99, 102, 241, 0.04) 40%, transparent 72%)`;

  const handleHeroMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  // Scroll-spy for homepage sections via IntersectionObserver + deterministic scroll offset fallback
  useEffect(() => {
    let rafId = 0;

    const syncActiveSection = () => {
      const metrics = HOME_SECTION_IDS.map((id) => {
        const el = document.getElementById(id);
        return {
          id,
          top: el ? el.offsetTop : 0,
          height: el ? el.offsetHeight : 0,
        };
      });

      const resolved = resolveActiveSection(
        window.scrollY,
        window.innerHeight,
        metrics,
        document.documentElement.scrollHeight,
      );
      onActiveSectionChange(resolved);
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        syncActiveSection();
      });
    };

    const observer = new IntersectionObserver(
      () => {
        handleScroll();
      },
      { rootMargin: '-22% 0px -45% 0px', threshold: [0, 0.25, 0.5] },
    );

    HOME_SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    syncActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [onActiveSectionChange]);

  const reveal = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.56, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <PageTransition>
      {/* 1. CINEMATIC HERO WITH SIGNATURE 3D GLASS SCULPTURE */}
      <section
        id="home"
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        className="relative overflow-hidden ambient-pearl-field pt-24 pb-12 sm:pt-28 sm:pb-16 lg:min-h-[840px] lg:pt-28 lg:pb-14 flex flex-col justify-between"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-65 [mask-image:radial-gradient(ellipse_78%_70%_at_50%_30%,#000_50%,transparent_100%)]"
        />
        {!prefersReducedMotion ? (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: ambientLight }}
          />
        ) : null}

        <div className="relative mx-auto w-full max-w-6xl px-6 lg:px-8 my-auto">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <motion.p
                {...reveal(0.04)}
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-slate-600"
              >
                {PERSONAL_CONFIG.positioning.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2.5">
                    <span>{item}</span>
                    {idx < PERSONAL_CONFIG.positioning.length - 1 ? (
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                    ) : null}
                  </span>
                ))}
              </motion.p>

              <motion.p
                {...reveal(0.1)}
                className="mt-6 font-display text-sm sm:text-base font-semibold tracking-[0.18em] text-[#2563EB]"
              >
                {PERSONAL_CONFIG.displayName}
              </motion.p>

              <h1 className="mt-3 font-display text-[2.5rem] sm:text-5xl lg:text-[3.55rem] font-semibold leading-[1.06] tracking-[-0.03em] text-[#0B1324]">
                {HEADLINE_LINES.map((line, lineIdx) => (
                  <span key={line} className="block overflow-hidden pb-1">
                    <motion.span
                      className="block"
                      initial={prefersReducedMotion ? undefined : { opacity: 0, y: '100%' }}
                      animate={prefersReducedMotion ? undefined : { opacity: 1, y: '0%' }}
                      transition={{
                        duration: 0.62,
                        delay: 0.14 + lineIdx * 0.09,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                {...reveal(0.28)}
                className="mt-5 max-w-xl text-base sm:text-[17px] leading-[1.72] text-slate-600"
              >
                {PERSONAL_CONFIG.heroIntro}
              </motion.p>

              <motion.div
                {...reveal(0.36)}
                className="mt-9 flex flex-wrap items-center gap-3.5"
              >
                <MagneticButton to="/projects" variant="primary">
                  <span>Explore My Work</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </MagneticButton>

                <MagneticButton to="/contact" variant="secondary">
                  <span>Get in Touch</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </MagneticButton>
              </motion.div>
            </div>

            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.72, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <Suspense
                fallback={
                  <div className="h-[360px] sm:h-[440px] lg:h-[500px] w-full flex items-center justify-center">
                    <div className="h-44 w-44 rounded-3xl rotate-12 glass-float opacity-75" />
                  </div>
                }
              >
                <LazyGlassSculptureScene
                  mode={sculptureMode}
                  onModeChange={setSculptureMode}
                />
              </Suspense>
            </motion.div>
          </div>

          <motion.div
            {...reveal(0.42)}
            className="mt-10 lg:mt-12 flex items-center justify-between border-t border-[#0B1324]/[0.07] pt-5"
          >
            <button
              type="button"
              onClick={() => onScrollToSection('about')}
              className="group inline-flex items-center gap-2.5 text-sm font-medium text-slate-600 hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#0B1324]/15 bg-white/80 group-hover:border-[#2563EB]/45 transition-colors">
                <ArrowDown
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
              <span>Scroll to explore</span>
            </button>

            <div className="hidden sm:flex items-center gap-4 text-xs text-slate-500">
              <span>SPARK 2.0 · LITHOS · BLUE HORIZON</span>
              <span aria-hidden="true" className="text-slate-300">|</span>
              <Link
                to="/experiments"
                className="inline-flex items-center gap-1 font-medium text-[#2563EB] hover:underline"
              >
                <span>Experiments Lab</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CONCISE ABOUT PREVIEW (#about) */}
      <section
        id="about"
        className="scroll-mt-16 relative overflow-hidden bg-gradient-to-b from-[#FAFBFD] to-[#F5F7FB] py-20 sm:py-24 border-t border-[#0B1324]/[0.06]"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="glass-info rounded-[28px] p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-sm font-medium text-[#2563EB]">{ABOUT_COPY.eyebrow}</p>
                <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-semibold leading-[1.12] tracking-[-0.025em] text-[#0B1324]">
                  {ABOUT_COPY.heading}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-[1.72] text-slate-600">
                  {ABOUT_COPY.lead}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-5 lg:items-end">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#0B1324]">
                  {LEARNING_LOOP.map((step, idx) => (
                    <span key={step.id} className="inline-flex items-center gap-2">
                      <span className="text-[#0B1324]">{step.label}</span>
                      {idx < LEARNING_LOOP.length - 1 ? (
                        <ArrowRight className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                      ) : null}
                    </span>
                  ))}
                </div>

                <MagneticButton to="/about" variant="secondary">
                  <span>Read Full About</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOCUS AREAS PREVIEW (#focus) */}
      <section
        id="focus"
        className="scroll-mt-16 relative overflow-hidden bg-[#F4F7FC] py-20 sm:py-24 border-t border-[#0B1324]/[0.06]"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#2563EB]">Areas of Focus</p>
              <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1324]">
                Four domains guiding my curiosity.
              </h2>
            </div>

            <Link
              to="/focus"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Focus Areas</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FOCUS_AREAS.map((area) => (
              <Link key={area.id} to="/focus" className="group flex">
                <InteractiveCard
                  theme="light"
                  maxTiltDeg={2.5}
                  className="flex w-full flex-col justify-between rounded-2xl glass-info p-6 hover:ring-1 hover:ring-[#2563EB]/30 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/90 bg-white/85 text-[#0B1324] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                        <FocusMiniIcon id={area.id} />
                      </span>
                      <span className="font-mono text-xs tabular-nums text-slate-400">
                        {area.index}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-[#0B1324] group-hover:text-[#2563EB] transition-colors">
                      {area.shortTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {area.description}
                    </p>
                  </div>
                </InteractiveCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROJECTS PREVIEW (#projects) */}
      <section
        id="projects"
        className="scroll-mt-16 relative overflow-hidden bg-gradient-to-b from-[#EFF4FB] to-[#F6F8FC] py-20 sm:py-24 border-t border-[#0B1324]/[0.06]"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#2563EB]">Featured Projects</p>
              <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1324]">
                Ongoing builds and exploratory research.
              </h2>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <InteractiveCard
                key={project.id}
                theme="light"
                maxTiltDeg={2.2}
                className="group flex flex-col justify-between rounded-3xl glass-project hover:ring-1 hover:ring-[#2563EB]/30 transition-all"
              >
                <div>
                  <div className="p-3 pb-0">
                    <Link
                      to={project.route}
                      className="block relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#0F172A]"
                    >
                      <ArtImage
                        src={project.image}
                        alt={project.imageAlt}
                        fallbackTitle={project.title}
                        darkFallback
                        className="h-full w-full"
                        imgClassName="group-hover:scale-[1.04] transition-transform duration-700"
                      />
                    </Link>
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#0B1324]">{project.status}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-[-0.02em] text-[#0B1324] group-hover:text-[#2563EB] transition-colors">
                      <Link to={project.route}>{project.title}</Link>
                    </h3>

                    <p className="mt-2.5 text-sm leading-[1.68] text-slate-600">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <div className="border-t border-[#0B1324]/[0.07] pt-4 flex items-center justify-between gap-3">
                    <Link
                      to={project.route}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B1324] hover:text-[#2563EB] transition-colors"
                    >
                      <span>Open Project</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    {project.repositoryUrl ? (
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-slate-500 hover:text-[#2563EB] transition-colors"
                      >
                        GitHub ↗
                      </a>
                    ) : null}
                  </div>
                </div>
              </InteractiveCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5. JOURNEY & LAB PREVIEW (#journey) + CONTACT CTA */}
      <section
        id="journey"
        className="scroll-mt-16 relative overflow-hidden bg-gradient-to-b from-[#FAFBFD] to-[#F4F7FC] py-20 sm:py-24 border-t border-[#0B1324]/[0.06]"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#2563EB]">My Journey</p>
              <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1324]">
                Explore, experiment, build, improve.
              </h2>
            </div>

            <Link
              to="/journey"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Full Journey</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STAGES.map((stage) => (
              <Link
                key={stage.id}
                to="/journey"
                className="group glass-info rounded-2xl p-5 hover:ring-1 hover:ring-[#2563EB]/30 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/85 text-[#2563EB]">
                    <JourneyMiniIcon id={stage.id} />
                  </span>
                  <span className="font-mono text-xs tabular-nums text-slate-400">
                    {stage.index}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#0B1324] group-hover:text-[#2563EB] transition-colors">
                  {stage.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{stage.description}</p>
              </Link>
            ))}
          </div>

          {/* Dedicated Contact & Experiments Call-to-Action Card */}
          <div className="mt-14 glass-contact rounded-[28px] p-7 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-medium text-[#2563EB]">
                  {CONTACT_COPY.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#0B1324]">
                  {CONTACT_COPY.heading}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600">
                  {CONTACT_COPY.lead}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton to="/contact" variant="primary">
                  <span>Open Contact Page</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
                <MagneticButton to="/experiments" variant="secondary">
                  <span>Visit Experiments Lab</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
