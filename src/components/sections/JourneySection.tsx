import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { Compass, FlaskConical, Hammer, RefreshCw } from 'lucide-react';
import { JOURNEY_STAGES, type JourneyStage } from '../../data/portfolio';
import { resolveJourneyStageIndex } from '../../utils/portfolioLogic';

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

export function JourneySection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedStageIdx, setSelectedStageIdx] = useState(0);
  const [userPinned, setUserPinned] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (userPinned || prefersReducedMotion) return;
    const nextIdx = resolveJourneyStageIndex(latest, JOURNEY_STAGES.length);
    if (nextIdx !== selectedStageIdx) {
      setSelectedStageIdx(nextIdx);
    }
  });

  const activeStage = JOURNEY_STAGES[selectedStageIdx] ?? JOURNEY_STAGES[0];

  const handleStageSelect = (index: number) => {
    setUserPinned(true);
    setSelectedStageIdx(index);
  };

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative bg-white py-24 sm:py-28 lg:py-32 border-t border-[#0B1324]/[0.07]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#2563EB]">My Journey</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1324]">
            A continuous loop from curiosity to craft.
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-slate-600">
            Every experiment moves through four repeating stages—starting with open exploration and closing with honest refinement.
          </p>
        </div>

        {/* Dedicated Scroll-Linked Connecting Progression Rail (Desktop) */}
        <div className="mt-14">
          <div
            aria-hidden="true"
            className="hidden lg:grid grid-cols-4 items-center gap-6 mb-5 px-6"
          >
            <div className="relative col-span-4 h-[2px] bg-[#0B1324]/[0.09] rounded-full">
              <motion.div
                style={
                  prefersReducedMotion
                    ? { scaleX: (selectedStageIdx + 1) / JOURNEY_STAGES.length }
                    : { scaleX: userPinned ? (selectedStageIdx + 1) / JOURNEY_STAGES.length : lineScale }
                }
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full origin-left rounded-full bg-[#2563EB]"
              />
              <div className="absolute inset-0 grid grid-cols-4 items-center">
                {JOURNEY_STAGES.map((stage, idx) => {
                  const active = idx <= selectedStageIdx;
                  return (
                    <div key={stage.id} className="flex items-center">
                      <span
                        className={`h-2.5 w-2.5 rounded-full border-2 transition-colors duration-250 ${
                          active
                            ? 'border-[#2563EB] bg-[#2563EB]'
                            : 'border-[#0B1324]/20 bg-white'
                        }`}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {JOURNEY_STAGES.map((stage, idx) => {
              const isActive = idx === selectedStageIdx;
              const isPassed = idx <= selectedStageIdx;

              return (
                <motion.button
                  key={stage.id}
                  type="button"
                  onClick={() => handleStageSelect(idx)}
                  aria-pressed={isActive}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group relative flex flex-col text-left rounded-2xl border p-6 transition-all duration-250 cursor-pointer ${
                    isActive
                      ? 'border-[#2563EB]/45 bg-[#F7F9FF] shadow-[0_16px_40px_-28px_rgba(37,99,235,0.35)]'
                      : 'border-[#0B1324]/[0.09] bg-white hover:border-[#0B1324]/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-200 ${
                        isActive
                          ? 'border-[#2563EB] bg-[#2563EB] text-white'
                          : isPassed
                            ? 'border-[#2563EB]/35 bg-[#2563EB]/[0.08] text-[#2563EB]'
                            : 'border-[#0B1324]/12 bg-[#F7F8FA] text-slate-600 group-hover:text-[#0B1324]'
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

                  <h3
                    className={`mt-6 font-display text-xl font-semibold tracking-tight transition-colors ${
                      isActive ? 'text-[#0B1324]' : 'text-[#0B1324]/85 group-hover:text-[#0B1324]'
                    }`}
                  >
                    {stage.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {stage.description}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Focused Stage Reflection Strip */}
        <div className="mt-8 rounded-2xl border border-[#0B1324]/[0.09] bg-[#F7F8FA] p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10"
            >
              <div className="flex items-baseline gap-3 shrink-0">
                <span className="font-mono text-xs tabular-nums text-[#2563EB]">
                  Stage {activeStage.index}
                </span>
                <span className="font-display text-lg font-semibold text-[#0B1324]">
                  {activeStage.title}
                </span>
              </div>
              <p className="max-w-2xl text-sm sm:text-[15px] leading-[1.7] text-slate-600">
                {activeStage.practice}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
