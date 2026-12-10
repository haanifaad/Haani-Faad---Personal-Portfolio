import type { MouseEvent } from 'react';
import { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { ArrowDown, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PERSONAL_CONFIG, type SectionId } from '../../data/portfolio';
import { ArtImage } from '../ArtImage';
import { InteractiveCard } from '../InteractiveCard';
import { MagneticButton } from '../MagneticButton';

interface HeroSectionProps {
  onNavigate: (sectionId: SectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(35);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 28 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 28 });

  const ambientGlow = useMotionTemplate`radial-gradient(640px circle at ${smoothX}% ${smoothY}%, rgba(37, 99, 235, 0.085), transparent 68%)`;

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const xPct = ((event.clientX - rect.left) / rect.width) * 100;
    const yPct = ((event.clientY - rect.top) / rect.height) * 100;
    pointerX.set(xPct);
    pointerY.set(yPct);
  };

  const reveal = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#F7F8FA] pt-28 pb-16 sm:pt-32 sm:pb-20 lg:min-h-[860px] lg:pt-36 lg:pb-20 flex flex-col justify-between"
    >
      {/* Subtle architectural background grid & cursor-responsive ambient cobalt field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-70 [mask-image:radial-gradient(ellipse_78%_70%_at_50%_30%,#000_55%,transparent_100%)]"
      />
      {!prefersReducedMotion ? (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: ambientGlow }}
        />
      ) : null}

      <div className="relative mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Identity, Headline, Intro, CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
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

              <motion.div {...reveal(0.1)} className="mt-7">
                <p className="font-display text-sm sm:text-base font-semibold tracking-[0.16em] text-[#2563EB]">
                  {PERSONAL_CONFIG.displayName}
                </p>
                <h1 className="mt-3 font-display text-[2.5rem] sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.06] tracking-[-0.03em] text-[#0B1324]">
                  {PERSONAL_CONFIG.headline}
                </h1>
              </motion.div>

              <motion.p
                {...reveal(0.18)}
                className="mt-6 max-w-xl text-base sm:text-[17px] leading-[1.7] text-slate-600"
              >
                {PERSONAL_CONFIG.heroIntro}
              </motion.p>
            </div>

            <motion.div
              {...reveal(0.26)}
              className="mt-10 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                href="#projects"
                variant="primary"
                cursorLabel="Explore"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('projects');
                }}
              >
                <span>Explore My Work</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                variant="secondary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
              >
                <span>Get in Touch</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column: Art-Directed Interactive Optical Visual */}
          <motion.div
            {...reveal(0.2)}
            className="lg:col-span-5 flex"
          >
            <InteractiveCard
              theme="light"
              maxTiltDeg={3.5}
              className="w-full rounded-2xl border border-[#0B1324]/[0.09] bg-white p-2.5 shadow-[0_24px_60px_-30px_rgba(11,19,36,0.2)] flex flex-col"
            >
              <div className="relative flex-1 overflow-hidden rounded-[10px] min-h-[280px] sm:min-h-[360px] lg:min-h-[420px]">
                <ArtImage
                  src={PERSONAL_CONFIG.heroImage}
                  alt={PERSONAL_CONFIG.heroImageAlt}
                  fallbackTitle="Haani Faad — Architectural Optics"
                  priority
                  className="h-full w-full"
                  imgClassName="hover:scale-[1.03] transition-transform duration-700"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090F1D]/75 via-[#090F1D]/25 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 text-xs text-slate-100">
                  <span className="font-medium tracking-tight">
                    Ongoing Explorations
                  </span>
                  <span className="text-slate-300">
                    AI · Software · Worlds
                  </span>
                </div>
              </div>
            </InteractiveCard>
          </motion.div>
        </div>

        {/* Bottom Scroll Indicator Row */}
        <motion.div
          {...reveal(0.34)}
          className="mt-14 lg:mt-20 flex items-center justify-between border-t border-[#0B1324]/[0.08] pt-6"
        >
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="group inline-flex items-center gap-2.5 text-sm font-medium text-slate-600 hover:text-[#2563EB] transition-colors cursor-pointer"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#0B1324]/15 group-hover:border-[#2563EB]/40 transition-colors">
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </span>
            <span>Scroll to explore</span>
          </button>

          <p className="hidden sm:block text-xs text-slate-500">
            SPARK 2.0 · LITHOS · BLUE HORIZON
          </p>
        </motion.div>
      </div>
    </section>
  );
}
