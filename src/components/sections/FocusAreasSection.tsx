import { motion, useReducedMotion } from 'motion/react';
import { BrainCircuit, Code2, Gamepad2, ShieldCheck } from 'lucide-react';
import { FOCUS_AREAS, type FocusArea } from '../../data/portfolio';
import { InteractiveCard } from '../InteractiveCard';

function FocusIcon({ id }: { id: FocusArea['id'] }) {
  switch (id) {
    case 'ai':
      return <BrainCircuit className="h-5 w-5" aria-hidden="true" />;
    case 'software':
      return <Code2 className="h-5 w-5" aria-hidden="true" />;
    case 'cybersecurity':
      return <ShieldCheck className="h-5 w-5" aria-hidden="true" />;
    case 'gamedev':
      return <Gamepad2 className="h-5 w-5" aria-hidden="true" />;
  }
}

function FocusMotif({ motif }: { motif: FocusArea['motif'] }) {
  switch (motif) {
    case 'neural':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 80"
          className="h-16 w-24 text-[#0B1324]/[0.1] group-hover:text-[#2563EB]/35 transition-colors duration-300"
          fill="none"
        >
          <path
            d="M16 20 L60 14 L104 28 M16 20 L60 44 L104 28 M16 60 L60 44 L104 62 M16 60 L60 14"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <circle cx="16" cy="20" r="3.5" fill="currentColor" />
          <circle cx="16" cy="60" r="3.5" fill="currentColor" />
          <circle cx="60" cy="14" r="3.5" fill="currentColor" />
          <circle cx="60" cy="44" r="4" fill="currentColor" />
          <circle cx="104" cy="28" r="3.5" fill="currentColor" />
          <circle cx="104" cy="62" r="3.5" fill="currentColor" />
        </svg>
      );
    case 'architecture':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 80"
          className="h-16 w-24 text-[#0B1324]/[0.1] group-hover:text-[#2563EB]/35 transition-colors duration-300"
          fill="none"
        >
          <rect x="12" y="14" width="38" height="22" rx="3" stroke="currentColor" strokeWidth="1.25" />
          <rect x="70" y="14" width="38" height="22" rx="3" stroke="currentColor" strokeWidth="1.25" />
          <rect x="34" y="48" width="52" height="20" rx="3" stroke="currentColor" strokeWidth="1.25" />
          <path d="M31 36 V44 H60 V48 M89 36 V44 H60" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'shield':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 80"
          className="h-16 w-24 text-[#0B1324]/[0.1] group-hover:text-[#2563EB]/35 transition-colors duration-300"
          fill="none"
        >
          <path
            d="M60 10 L96 22 V42 C96 58 80 68 60 74 C40 68 24 58 24 42 V22 L60 10Z"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M60 20 L84 28 V42 C84 52 73 60 60 64 C47 60 36 52 36 42 V28 L60 20Z"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />
          <circle cx="60" cy="41" r="4" fill="currentColor" />
        </svg>
      );
    case 'terrain':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 80"
          className="h-16 w-24 text-[#0B1324]/[0.1] group-hover:text-[#2563EB]/35 transition-colors duration-300"
          fill="none"
        >
          <path
            d="M8 62 Q32 32 56 46 T112 26"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M8 70 Q36 46 62 56 T112 42"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M8 52 Q28 18 52 34 T112 14"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />
        </svg>
      );
  }
}

const ICON_HOVER_MOTION: Record<FocusArea['id'], string> = {
  ai: 'group-hover:scale-110 group-hover:rotate-6',
  software: 'group-hover:-translate-y-0.5 group-hover:scale-105',
  cybersecurity: 'group-hover:scale-110',
  gamedev: 'group-hover:-rotate-6 group-hover:scale-105',
};

export function FocusAreasSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="focus"
      className="relative bg-[#F7F8FA] py-24 sm:py-28 lg:py-32 border-t border-[#0B1324]/[0.07]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2563EB]">Areas of Focus</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1324]">
              Four domains guiding my technical curiosity.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-600">
            Studying across disciplines reveals how ideas from intelligence, engineering, security, and interactive worlds reinforce one another.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {FOCUS_AREAS.map((area, idx) => (
            <motion.div
              key={area.id}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex"
            >
              <InteractiveCard
                theme="light"
                maxTiltDeg={3}
                className="group flex w-full flex-col justify-between rounded-2xl border border-[#0B1324]/[0.09] bg-white p-7 sm:p-8 hover:border-[#2563EB]/35 hover:shadow-[0_20px_48px_-28px_rgba(37,99,235,0.22)] transition-all duration-300"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#0B1324]/[0.09] bg-[#F7F8FA] text-[#0B1324] group-hover:border-[#2563EB]/30 group-hover:bg-[#2563EB] group-hover:text-white transition-all duration-300 ${ICON_HOVER_MOTION[area.id]}`}
                      >
                        <FocusIcon id={area.id} />
                      </div>
                      <span className="font-mono text-xs tabular-nums text-slate-400">
                        {area.index}
                      </span>
                    </div>

                    <div className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <FocusMotif motif={area.motif} />
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#0B1324] group-hover:text-[#2563EB] transition-colors duration-200">
                    {area.title}
                  </h3>

                  <p className="mt-3 text-[15px] leading-[1.68] text-slate-600">
                    {area.description}
                  </p>
                </div>

                <div className="mt-7 border-t border-[#0B1324]/[0.07] pt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                  {area.explorations.map((item, itemIdx) => (
                    <span key={item} className="inline-flex items-center gap-2.5">
                      {itemIdx > 0 ? (
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                      ) : null}
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </InteractiveCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
