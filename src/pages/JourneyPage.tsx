import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, Compass, FlaskConical, Hammer, RefreshCw } from 'lucide-react';
import { JOURNEY_STAGES, type JourneyStage } from '../data/portfolio';
import { resolveJourneyStageIndex } from '../utils/portfolioLogic';
import { MagneticButton } from '../components/MagneticButton';
import { PageHeroHeader } from '../components/layout/PageHeroHeader';
import { PageTransition } from '../components/transitions/PageTransition';

function StageIcon({ id }: { id: JourneyStage['id'] }) {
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

export function JourneyPage() {
  const prefersReducedMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const [selectedStageIdx, setSelectedStageIdx] = useState(0);
  const [userPinned, setUserPinned] = useState(false);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 68%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (userPinned || prefersReducedMotion) return;
    const nextIdx = resolveJourneyStageIndex(latest, JOURNEY_STAGES.length);
    if (nextIdx !== selectedStageIdx) {
      setSelectedStageIdx(nextIdx);
    }
  });

  const activeStage = JOURNEY_STAGES[selectedStageIdx] ?? JOURNEY_STAGES[0];

  const handleSelectStage = (idx: number) => {
    setUserPinned(true);
    setSelectedStageIdx(idx);
  };

  return (
    <PageTransition>
      <PageHeroHeader
        eyebrow="Journey"
        title="A continuous loop from curiosity to craft."
        lead="Rather than a fixed resume of dates, my journey is an ongoing cycle—moving from open exploration and hands-on experimentation into building and refining real projects."
        meta={['Explore', 'Experiment', 'Build', 'Improve']}
        sceneVariant="journey"
        sceneAccentIndex={selectedStageIdx}
        sceneAriaLabel="Animated connecting helical glass tube and four orbital milestone rings representing the learning journey"
      />

      <section
        ref={timelineRef}
        className="relative bg-gradient-to-b from-[#FAFBFD] to-[#F4F7FC] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          {/* Desktop Scroll-Linked Connecting Rail */}
          <div
            aria-hidden="true"
            className="hidden lg:grid grid-cols-4 items-center gap-6 mb-6 px-6"
          >
            <div className="relative col-span-4 h-[2px] bg-[#0B1324]/[0.09] rounded-full">
              <motion.div
                style={
                  prefersReducedMotion
                    ? { scaleX: (selectedStageIdx + 1) / JOURNEY_STAGES.length }
                    : {
                        scaleX: userPinned
                          ? (selectedStageIdx + 1) / JOURNEY_STAGES.length
                          : lineScale,
                      }
                }
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full origin-left rounded-full bg-[#2563EB]"
              />
              <div className="absolute inset-0 grid grid-cols-4 items-center">
                {JOURNEY_STAGES.map((stage, idx) => (
                  <div key={stage.id} className="flex items-center">
                    <span
                      className={`h-2.5 w-2.5 rounded-full border-2 transition-colors duration-200 ${
                        idx <= selectedStageIdx
                          ? 'border-[#2563EB] bg-[#2563EB]'
                          : 'border-[#0B1324]/20 bg-white'
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Four Interactive Milestones */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STAGES.map((stage, idx) => {
              const isActive = idx === selectedStageIdx;
              const isPassed = idx <= selectedStageIdx;

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleSelectStage(idx)}
                  aria-pressed={isActive}
                  className={`group relative flex flex-col text-left rounded-3xl p-6 transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'glass-info ring-1 ring-[#2563EB]/45 shadow-[0_20px_48px_-28px_rgba(37,99,235,0.3)]'
                      : 'glass-info opacity-85 hover:opacity-100 hover:ring-1 hover:ring-[#2563EB]/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border transition-colors ${
                        isActive
                          ? 'border-[#2563EB] bg-[#2563EB] text-white'
                          : isPassed
                            ? 'border-[#2563EB]/30 bg-[#2563EB]/[0.08] text-[#2563EB]'
                            : 'border-white/90 bg-white/85 text-slate-600'
                      }`}
                    >
                      <StageIcon id={stage.id} />
                    </span>
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isActive ? 'text-[#2563EB] font-medium' : 'text-slate-400'
                      }`}
                    >
                      {stage.index}
                    </span>
                  </div>

                  <h2 className="mt-6 font-display text-xl font-semibold tracking-tight text-[#0B1324] group-hover:text-[#2563EB] transition-colors">
                    {stage.title}
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {stage.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Focused Stage Reflection Panel */}
          <motion.div
            key={activeStage.id}
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 glass-project rounded-3xl p-7 sm:p-10"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs tabular-nums text-[#2563EB]">
                  Stage {activeStage.index}
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B1324]">
                  {activeStage.title}
                </h2>
                <p className="mt-4 text-[15px] leading-[1.72] text-slate-600">
                  {activeStage.practice}
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:border-l lg:border-[#0B1324]/[0.07] lg:pl-8">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Guiding questions
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
                    {activeStage.guidingQuestions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500">
                    In practice
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
                    {activeStage.signals.map((sig) => (
                      <li key={sig}>{sig}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bottom Cross-Navigation */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#0B1324]/[0.07] pt-8">
            <p className="text-sm text-slate-600">
              See how this cycle takes shape across active builds and lab explorations.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton to="/projects" variant="primary">
                <span>View Projects</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <MagneticButton to="/experiments" variant="secondary">
                <span>Experiments Lab</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
