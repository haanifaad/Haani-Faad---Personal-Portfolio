import { useState } from 'react';
import { ArrowUpRight, FlaskConical } from 'lucide-react';
import {
  EXPERIMENT_CATEGORIES,
  EXPERIMENTS,
  PERSONAL_CONFIG,
  type ExperimentItem,
} from '../data/portfolio';
import { MagneticButton } from '../components/MagneticButton';
import { PageHeroHeader } from '../components/layout/PageHeroHeader';
import { PageTransition } from '../components/transitions/PageTransition';

type ExperimentFilter = 'all' | ExperimentItem['category'];

export function ExperimentsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ExperimentFilter>('all');

  const visibleExperiments =
    selectedCategory === 'all'
      ? EXPERIMENTS
      : EXPERIMENTS.filter((item) => item.category === selectedCategory);

  return (
    <PageTransition>
      <PageHeroHeader
        eyebrow="Experiments"
        title="Digital Laboratory."
        lead="A dedicated space reserved for small prototypes, AI experiments, coding explorations, visual concepts, and technical demonstrations as they are built and verified."
        meta={['Prototypes', 'AI Experiments', 'Visual Concepts', 'Technical Demos']}
        sceneVariant="experiments"
        sceneAriaLabel="Abstract computational icosahedral glass lattice and orbital precision ring representing the digital laboratory"
      />

      <section className="relative bg-gradient-to-b from-[#FAFBFD] to-[#F4F7FC] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          {/* Extensible Category Filter Bar */}
          <div
            role="group"
            aria-label="Filter laboratory categories"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              aria-pressed={selectedCategory === 'all'}
              className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#0B1324] text-white'
                  : 'glass-info text-slate-600 hover:text-[#0B1324]'
              }`}
            >
              All Tracks
            </button>

            {EXPERIMENT_CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  aria-pressed={active}
                  className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0B1324] text-white'
                      : 'glass-info text-slate-600 hover:text-[#0B1324]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Extensible Registry Grid OR Honest Empty State */}
          {visibleExperiments.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleExperiments.map((experiment) => (
                <article
                  key={experiment.id}
                  className="glass-info rounded-3xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="capitalize">{experiment.category}</span>
                      <span className="text-[#2563EB] font-medium">{experiment.status}</span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-semibold text-[#0B1324]">
                      {experiment.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {experiment.summary}
                    </p>
                  </div>
                  {experiment.linkUrl ? (
                    <div className="mt-6 border-t border-[#0B1324]/[0.07] pt-4">
                      <a
                        href={experiment.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:underline"
                      >
                        <span>Inspect Experiment</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          ) : (
            <div
              data-testid="experiments-empty-state"
              className="mt-10 glass-project rounded-[32px] p-8 sm:p-12"
            >
              <div className="max-w-2xl">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2563EB]/[0.09] text-[#2563EB]">
                  <FlaskConical className="h-5 w-5" aria-hidden="true" />
                </span>

                <h2 className="mt-5 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B1324]">
                  Experiments will be published here as they become available.
                </h2>

                <p className="mt-3 text-[15px] leading-[1.72] text-slate-600">
                  No standalone lab demos are listed yet—this laboratory is intentionally kept free of placeholder or fictional entries. As new prototypes, AI studies, coding explorations, and visual concepts are ready to share, they will be published directly into this archive.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <MagneticButton to="/projects" variant="primary">
                    <span>Explore Active Projects</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>
                  <MagneticButton
                    href={PERSONAL_CONFIG.links.github}
                    external
                    variant="secondary"
                  >
                    <span>Follow on GitHub</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>
                </div>
              </div>

              {/* Planned Laboratory Tracks */}
              <div className="mt-10 border-t border-[#0B1324]/[0.07] pt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {EXPERIMENT_CATEGORIES.map((category, idx) => {
                  const highlighted = selectedCategory === category.id;
                  return (
                    <div
                      key={category.id}
                      className={`rounded-2xl p-4 transition-all ${
                        highlighted
                          ? 'bg-white ring-1 ring-[#2563EB]/35'
                          : 'bg-white/65 border border-[#0B1324]/[0.06]'
                      }`}
                    >
                      <span className="font-mono text-xs tabular-nums text-[#2563EB]">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-2 font-display text-sm font-semibold text-[#0B1324]">
                        {category.label}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                        {category.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
