import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BrainCircuit, Code2, Gamepad2, ShieldCheck } from 'lucide-react';
import { FOCUS_AREAS, PROJECTS, type FocusArea } from '../data/portfolio';
import { InteractiveCard } from '../components/InteractiveCard';
import { PageHeroHeader } from '../components/layout/PageHeroHeader';
import { PageTransition } from '../components/transitions/PageTransition';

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

function FocusMotif({ motif, active }: { motif: FocusArea['motif']; active: boolean }) {
  const tone = active
    ? 'text-[#2563EB]/60'
    : 'text-[#0B1324]/[0.14] group-hover:text-[#2563EB]/45';

  switch (motif) {
    case 'neural':
      return (
        <svg aria-hidden="true" viewBox="0 0 120 80" className={`h-16 w-24 transition-colors ${tone}`} fill="none">
          <path d="M16 20 L60 14 L104 28 M16 20 L60 44 L104 28 M16 60 L60 44 L104 62 M16 60 L60 14" stroke="currentColor" strokeWidth="1.25" />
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
        <svg aria-hidden="true" viewBox="0 0 120 80" className={`h-16 w-24 transition-colors ${tone}`} fill="none">
          <rect x="12" y="14" width="38" height="22" rx="3" stroke="currentColor" strokeWidth="1.25" />
          <rect x="70" y="14" width="38" height="22" rx="3" stroke="currentColor" strokeWidth="1.25" />
          <rect x="34" y="48" width="52" height="20" rx="3" stroke="currentColor" strokeWidth="1.25" />
          <path d="M31 36 V44 H60 V48 M89 36 V44 H60" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'shield':
      return (
        <svg aria-hidden="true" viewBox="0 0 120 80" className={`h-16 w-24 transition-colors ${tone}`} fill="none">
          <path d="M60 10 L96 22 V42 C96 58 80 68 60 74 C40 68 24 58 24 42 V22 L60 10Z" stroke="currentColor" strokeWidth="1.25" />
          <path d="M60 20 L84 28 V42 C84 52 73 60 60 64 C47 60 36 52 36 42 V28 L60 20Z" stroke="currentColor" strokeWidth="1.1" strokeDasharray="3 3" />
          <circle cx="60" cy="41" r="4" fill="currentColor" />
        </svg>
      );
    case 'terrain':
      return (
        <svg aria-hidden="true" viewBox="0 0 120 80" className={`h-16 w-24 transition-colors ${tone}`} fill="none">
          <path d="M8 62 Q32 32 56 46 T112 26" stroke="currentColor" strokeWidth="1.25" />
          <path d="M8 70 Q36 46 62 56 T112 42" stroke="currentColor" strokeWidth="1.25" />
          <path d="M8 52 Q28 18 52 34 T112 14" stroke="currentColor" strokeWidth="1.1" strokeDasharray="3 3" />
        </svg>
      );
  }
}

export function FocusPage() {
  const [selectedIdx, setSelectedIdx] = useState(0);

  return (
    <PageTransition>
      <PageHeroHeader
        eyebrow="Areas of Focus"
        title="Four domains guiding my technical curiosity."
        lead="Exploring across artificial intelligence, software engineering, cybersecurity, and interactive worlds reveals how ideas from each discipline reinforce the others."
        meta={FOCUS_AREAS.map((a) => a.shortTitle)}
        sceneVariant="focus"
        sceneAccentIndex={selectedIdx}
        sceneAriaLabel="Interactive 3D spatial constellation of four crystal forms representing Haani Faad's four areas of focus"
      />

      <section className="relative bg-gradient-to-b from-[#F4F7FC] to-[#FAFBFD] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          {/* Interactive Domain Selector Strip (syncs with the 3D constellation node highlight) */}
          <div
            role="group"
            aria-label="Highlight a focus area in the 3D visual"
            className="mb-10 flex flex-wrap items-center gap-2"
          >
            {FOCUS_AREAS.map((area, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  aria-pressed={active}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0B1324] text-white'
                      : 'glass-info text-slate-600 hover:text-[#0B1324]'
                  }`}
                >
                  {area.index}. {area.shortTitle}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {FOCUS_AREAS.map((area, idx) => {
              const isSelected = idx === selectedIdx;
              const relatedProjects = PROJECTS.filter((p) =>
                area.relatedProjectIds.includes(p.id),
              );

              return (
                <InteractiveCard
                  key={area.id}
                  theme="light"
                  maxTiltDeg={2.4}
                  className={`group flex flex-col justify-between rounded-3xl glass-info p-7 sm:p-8 transition-all duration-300 ${
                    isSelected
                      ? 'ring-1 ring-[#2563EB]/45 shadow-[0_24px_56px_-26px_rgba(37,99,235,0.26)]'
                      : 'hover:ring-1 hover:ring-[#2563EB]/25'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setSelectedIdx(idx)}
                        aria-label={`Highlight ${area.title}`}
                        className="flex items-center gap-3.5 text-left cursor-pointer"
                      >
                        <span
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border transition-colors ${
                            isSelected
                              ? 'border-[#2563EB] bg-[#2563EB] text-white'
                              : 'border-white/90 bg-white/85 text-[#0B1324] group-hover:bg-[#2563EB] group-hover:text-white'
                          }`}
                        >
                          <FocusIcon id={area.id} />
                        </span>
                        <span className="font-mono text-xs tabular-nums text-[#2563EB]">
                          {area.index}
                        </span>
                      </button>

                      <FocusMotif motif={area.motif} active={isSelected} />
                    </div>

                    <h2 className="mt-6 font-display text-2xl font-semibold tracking-[-0.02em] text-[#0B1324]">
                      {area.title}
                    </h2>

                    <p className="mt-3 text-[15px] leading-[1.7] text-slate-600">
                      {area.description}
                    </p>

                    <p className="mt-3 text-sm leading-[1.7] text-slate-500">
                      {area.extendedDescription}
                    </p>

                    <div className="mt-6 border-t border-[#0B1324]/[0.07] pt-5">
                      <p className="text-xs font-medium text-slate-500">
                        Questions guiding study
                      </p>
                      <ul className="mt-2.5 space-y-2 text-sm text-slate-600">
                        {area.questions.map((question) => (
                          <li key={question} className="leading-relaxed">
                            {question}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-[#0B1324]/[0.07] pt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                      {area.explorations.map((topic, tIdx) => (
                        <span key={topic} className="inline-flex items-center gap-2.5">
                          <span>{topic}</span>
                          {tIdx < area.explorations.length - 1 ? (
                            <span aria-hidden="true" className="text-slate-300">
                              ·
                            </span>
                          ) : null}
                        </span>
                      ))}
                    </div>

                    {relatedProjects.length > 0 ? (
                      <div className="flex items-center gap-3">
                        {relatedProjects.map((proj) => (
                          <Link
                            key={proj.id}
                            to={proj.route}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline whitespace-nowrap"
                          >
                            <span>{proj.title}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </InteractiveCard>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
