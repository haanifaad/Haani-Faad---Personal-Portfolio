import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { ABOUT_COPY, APPROACH_PRINCIPLES } from '../../data/portfolio';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<string>(APPROACH_PRINCIPLES[0].index);

  return (
    <section
      id="about"
      className="relative bg-white py-24 sm:py-28 lg:py-32 border-t border-[#0B1324]/[0.07]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Narrative Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <motion.p
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm font-medium text-[#2563EB]"
              >
                {ABOUT_COPY.eyebrow}
              </motion.p>

              <motion.h2
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 font-display text-3xl sm:text-4xl font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1324]"
              >
                {ABOUT_COPY.heading}
              </motion.h2>

              <motion.p
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 text-base leading-[1.7] text-slate-600"
              >
                {ABOUT_COPY.lead}
              </motion.p>

              <motion.p
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 text-sm leading-[1.7] text-slate-500"
              >
                {ABOUT_COPY.secondary}
              </motion.p>
            </div>
          </div>

          {/* Right Interactive Approach Principles */}
          <div className="lg:col-span-7">
            <p className="mb-4 text-xs font-medium text-slate-500">
              How I approach learning & building
            </p>
            <div className="divide-y divide-[#0B1324]/[0.09] border-y border-[#0B1324]/[0.09]">
              {APPROACH_PRINCIPLES.map((principle, idx) => {
                const isOpen = activeIndex === principle.index;
                return (
                  <motion.div
                    key={principle.index}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
                    whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(isOpen ? '' : principle.index)
                      }
                      aria-expanded={isOpen}
                      className="group flex w-full items-start justify-between gap-6 py-6 text-left transition-colors cursor-pointer"
                    >
                      <div className="flex items-baseline gap-5">
                        <span
                          className={`font-mono text-xs tabular-nums transition-colors duration-200 ${
                            isOpen
                              ? 'text-[#2563EB] font-medium'
                              : 'text-slate-400 group-hover:text-[#0B1324]'
                          }`}
                        >
                          {principle.index}
                        </span>
                        <div>
                          <h3
                            className={`font-display text-lg sm:text-xl font-medium tracking-[-0.015em] transition-colors duration-200 ${
                              isOpen
                                ? 'text-[#0B1324]'
                                : 'text-[#0B1324]/85 group-hover:text-[#2563EB]'
                            }`}
                          >
                            {principle.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                            {principle.summary}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                          isOpen
                            ? 'border-[#2563EB]/30 bg-[#2563EB]/[0.06] text-[#2563EB]'
                            : 'border-[#0B1324]/10 text-slate-400 group-hover:border-[#0B1324]/25 group-hover:text-[#0B1324]'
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
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pl-9 pr-12 text-sm leading-[1.7] text-slate-500">
                            {principle.detail}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
