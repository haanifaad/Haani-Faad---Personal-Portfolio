import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import {
  ABOUT_COPY,
  APPROACH_PRINCIPLES,
  FOCUS_AREAS,
  LEARNING_LOOP,
  PERSONAL_CONFIG,
} from '../data/portfolio';
import { PageHeroHeader } from '../components/layout/PageHeroHeader';
import { MagneticButton } from '../components/MagneticButton';
import { PageTransition } from '../components/transitions/PageTransition';

export function AboutPage() {
  const prefersReducedMotion = useReducedMotion();
  const [activeLoopIdx, setActiveLoopIdx] = useState(0);
  const [activePrinciple, setActivePrinciple] = useState<string>(
    APPROACH_PRINCIPLES[0].index,
  );

  const activeLoopStep = LEARNING_LOOP[activeLoopIdx] ?? LEARNING_LOOP[0];

  return (
    <PageTransition>
      <PageHeroHeader
        eyebrow={ABOUT_COPY.eyebrow}
        title={ABOUT_COPY.heading}
        lead={ABOUT_COPY.lead}
        meta={[...PERSONAL_CONFIG.positioning]}
        sceneVariant="about"
        sceneAriaLabel="Floating translucent geometric glass prism and brushed platinum frames representing independent study"
        actions={
          <>
            <MagneticButton to="/projects" variant="primary">
              <span>Explore Projects</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton to="/journey" variant="secondary">
              <span>View Journey</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </>
        }
      />

      {/* Learning Philosophy & Development Approach */}
      <section className="relative bg-gradient-to-b from-[#FAFBFD] to-[#F5F7FB] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Column: Honest Framing & Interactive Explore -> Experiment -> Build -> Improve */}
            <div className="lg:col-span-5 space-y-6">
              <div className="glass-info rounded-3xl p-6 sm:p-7">
                <p className="text-xs font-medium text-[#2563EB]">Perspective</p>
                <p className="mt-3 text-base leading-[1.72] text-slate-600">
                  {ABOUT_COPY.secondary}
                </p>
              </div>

              <div className="glass-info rounded-3xl p-6 sm:p-7">
                <p className="text-xs font-medium text-slate-500">
                  Learning philosophy
                </p>

                <div
                  role="tablist"
                  aria-label="Learning philosophy stages"
                  className="mt-3.5 flex flex-wrap items-center gap-1.5"
                >
                  {LEARNING_LOOP.map((step, idx) => {
                    const selected = idx === activeLoopIdx;
                    return (
                      <div key={step.id} className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setActiveLoopIdx(idx)}
                          className={`rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                            selected
                              ? 'bg-[#2563EB] text-white shadow-[0_6px_16px_-6px_rgba(37,99,235,0.55)]'
                              : 'text-[#0B1324]/80 hover:bg-white hover:text-[#2563EB]'
                          }`}
                        >
                          {step.label}
                        </button>
                        {idx < LEARNING_LOOP.length - 1 ? (
                          <ArrowRight
                            className="h-3 w-3 text-slate-300 shrink-0"
                            aria-hidden="true"
                          />
                        ) : null}
                      </div>
                    );
                  })}
                </div>

                {/* Snappy fade-in without blank exit gap */}
                <div className="mt-4 border-t border-[#0B1324]/[0.07] pt-4 min-h-[72px]">
                  <motion.p
                    key={activeLoopStep.id}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 4 }}
                    animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    className="text-sm leading-relaxed text-slate-600"
                  >
                    <span className="font-mono text-xs tabular-nums text-[#2563EB] mr-2">
                      {activeLoopStep.index}
                    </span>{' '}
                    {activeLoopStep.note}
                  </motion.p>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Development Approach Editorial Stack */}
            <div className="lg:col-span-7">
              <p className="mb-4 text-xs font-medium text-slate-500">
                Development approach
              </p>
              <div className="flex flex-col gap-3">
                {APPROACH_PRINCIPLES.map((principle) => {
                  const isOpen = activePrinciple === principle.index;
                  return (
                    <div
                      key={principle.index}
                      className={`rounded-2xl transition-all duration-200 ${
                        isOpen
                          ? 'glass-info ring-1 ring-[#2563EB]/20'
                          : 'border border-[#0B1324]/[0.07] bg-white/65 hover:bg-white/90 hover:border-[#2563EB]/25'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setActivePrinciple(isOpen ? '' : principle.index)
                        }
                        aria-expanded={isOpen}
                        className="group flex w-full items-start justify-between gap-5 px-6 py-5 text-left cursor-pointer"
                      >
                        <div className="flex items-baseline gap-4">
                          <span
                            className={`font-mono text-xs tabular-nums ${
                              isOpen ? 'text-[#2563EB] font-medium' : 'text-slate-400'
                            }`}
                          >
                            {principle.index}
                          </span>
                          <div>
                            <h2 className="font-display text-lg sm:text-xl font-medium tracking-[-0.015em] text-[#0B1324] group-hover:text-[#2563EB] transition-colors">
                              {principle.title}
                            </h2>
                            <p className="mt-1 text-sm leading-relaxed text-slate-600">
                              {principle.summary}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                            isOpen
                              ? 'border-[#2563EB]/30 bg-[#2563EB]/[0.08] text-[#2563EB]'
                              : 'border-[#0B1324]/10 bg-white/75 text-slate-400 group-hover:border-[#2563EB]/30 group-hover:text-[#2563EB]'
                          }`}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <motion.div
                            initial={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                            animate={prefersReducedMotion ? undefined : { height: 'auto', opacity: 1 }}
                            exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="px-6 pb-5 pl-14 pr-12 text-sm leading-[1.7] text-slate-500">
                              {principle.detail}
                            </p>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Core Interests Grid linking into /focus */}
          <div className="mt-20 border-t border-[#0B1324]/[0.07] pt-14">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-medium text-[#2563EB]">Core Interests</p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#0B1324]">
                  Where technical study is concentrated.
                </h2>
                <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600">
                  {ABOUT_COPY.interestsIntro}
                </p>
              </div>
              <Link
                to="/focus"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
              >
                <span>Open Focus Areas</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FOCUS_AREAS.map((area) => (
                <Link
                  key={area.id}
                  to="/focus"
                  className="group glass-info rounded-2xl p-5 hover:ring-1 hover:ring-[#2563EB]/30 transition-all"
                >
                  <span className="font-mono text-xs tabular-nums text-[#2563EB]">
                    {area.index}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#0B1324] group-hover:text-[#2563EB] transition-colors">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {area.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
