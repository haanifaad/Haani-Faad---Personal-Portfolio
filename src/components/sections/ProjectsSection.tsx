import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectFilterCategory,
  type ProjectItem,
} from '../../data/portfolio';
import { filterProjectsByCategory } from '../../utils/portfolioLogic';
import { ArtImage } from '../ArtImage';
import { InteractiveCard } from '../InteractiveCard';
import { MagneticButton } from '../MagneticButton';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('all');
  const [selectedSparkFeatureIdx, setSelectedSparkFeatureIdx] = useState(0);

  const visibleProjects = filterProjectsByCategory(PROJECTS, activeFilter);
  const sparkProject = visibleProjects.find((p) => p.featured);
  const secondaryProjects = visibleProjects.filter((p) => !p.featured);

  const activeSparkFeature =
    sparkProject?.exploredFeatures?.[selectedSparkFeatureIdx] ??
    sparkProject?.exploredFeatures?.[0];

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#090F1D] py-24 sm:py-28 lg:py-32 text-slate-100"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid-dark opacity-70 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_20%,#000_45%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#2563EB]/[0.11] blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        {/* Header & Interactive Category Filter */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#60A5FA]">Featured Projects</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold leading-[1.14] tracking-[-0.025em] text-white">
              Ongoing builds and exploratory research.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-400">
              Each initiative below is an active personal project in development—shaped through iteration, technical curiosity, and hands-on experimentation.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-1 self-start rounded-xl border border-white/10 bg-white/[0.04] p-1 backdrop-blur-md lg:self-auto"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={isSelected}
                  className={`relative rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'project-filter-bg'}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#2563EB]"
                    />
                  ) : null}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Primary Featured Project: SPARK 2.0 */}
        <AnimatePresence mode="popLayout">
          {sparkProject ? (
            <motion.article
              key={sparkProject.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12"
            >
              <InteractiveCard
                theme="dark"
                maxTiltDeg={1.8}
                className="group rounded-2xl border border-white/12 bg-[#111A2E]/90 backdrop-blur-xl hover:border-[#60A5FA]/40 transition-colors duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
                  {/* Media Side */}
                  <div className="relative lg:col-span-7 overflow-hidden bg-[#0B1222]">
                    <ArtImage
                      src={sparkProject.image}
                      alt={sparkProject.imageAlt}
                      fallbackTitle={sparkProject.title}
                      darkFallback
                      className="aspect-[16/10] lg:aspect-auto lg:h-full w-full"
                      imgClassName="group-hover:scale-[1.035] transition-transform duration-700"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090F1D]/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#111A2E]/65"
                    />
                  </div>

                  {/* Narrative Side */}
                  <div className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-9">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
                        <span className="font-mono tabular-nums text-[#60A5FA]">
                          Project {sparkProject.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{sparkProject.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-200">{sparkProject.status}</span>
                      </div>

                      <h3 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-white">
                        {sparkProject.title}
                      </h3>

                      <p className="mt-4 text-[15px] leading-[1.7] text-slate-300">
                        {sparkProject.description}
                      </p>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      {sparkProject.repositoryUrl ? (
                        <MagneticButton
                          href={sparkProject.repositoryUrl}
                          external
                          variant="dark-primary"
                          cursorLabel="GitHub"
                        >
                          <span>View Repository</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </MagneticButton>
                      ) : null}

                      <MagneticButton
                        variant="dark-secondary"
                        onClick={() => onSelectProject(sparkProject)}
                        ariaLabel={`Inspect ${sparkProject.title} project details`}
                        cursorLabel="Inspect"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Inspect Project</span>
                      </MagneticButton>
                    </div>
                  </div>
                </div>

                {/* Interactive Explored Capabilities Strip */}
                {sparkProject.exploredFeatures ? (
                  <div className="border-t border-white/10 p-6 sm:px-9 sm:py-7">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
                      <div className="lg:w-3/5">
                        <p className="text-xs font-medium text-slate-400">
                          Features being explored — select to inspect
                        </p>
                        <div
                          role="tablist"
                          aria-label="SPARK 2.0 features being explored"
                          className="mt-3.5 flex flex-wrap gap-2"
                        >
                          {sparkProject.exploredFeatures.map((feature, idx) => {
                            const active = idx === selectedSparkFeatureIdx;
                            return (
                              <button
                                key={feature.title}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => setSelectedSparkFeatureIdx(idx)}
                                className={`rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                                  active
                                    ? 'bg-[#2563EB] text-white'
                                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                                }`}
                              >
                                {feature.title}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="lg:w-2/5 border-t border-white/10 pt-4 lg:border-t-0 lg:border-l lg:border-white/10 lg:pl-8 lg:pt-0">
                        <AnimatePresence mode="wait">
                          {activeSparkFeature ? (
                            <motion.div
                              key={activeSparkFeature.title}
                              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
                              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                              transition={{ duration: 0.2 }}
                            >
                              <p className="font-display text-sm font-semibold text-white">
                                {activeSparkFeature.title}
                              </p>
                              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                                {activeSparkFeature.note}
                              </p>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                ) : null}
              </InteractiveCard>
            </motion.article>
          ) : null}
        </AnimatePresence>

        {/* Secondary Projects Row: LITHOS & BLUE HORIZON */}
        {secondaryProjects.length > 0 ? (
          <div
            className={`mt-6 grid grid-cols-1 gap-6 ${
              secondaryProjects.length > 1 ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-3xl'
            }`}
          >
            <AnimatePresence mode="popLayout">
              {secondaryProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex"
                >
                  <InteractiveCard
                    theme="dark"
                    maxTiltDeg={2.5}
                    className="group flex w-full flex-col justify-between rounded-2xl border border-white/12 bg-[#111A2E]/90 backdrop-blur-xl hover:border-[#60A5FA]/40 transition-colors duration-300"
                  >
                    <div>
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B1222]">
                        <ArtImage
                          src={project.image}
                          alt={project.imageAlt}
                          fallbackTitle={project.title}
                          darkFallback
                          className="h-full w-full"
                          imgClassName="group-hover:scale-[1.04] transition-transform duration-700"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111A2E] via-transparent to-transparent"
                        />
                      </div>

                      <div className="p-7 sm:p-8">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
                          <span className="font-mono tabular-nums text-[#60A5FA]">
                            Project {project.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-200">{project.status}</span>
                        </div>

                        <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white group-hover:text-[#93C5FD] transition-colors">
                          {project.title}
                        </h3>

                        <p className="mt-3.5 text-[15px] leading-[1.7] text-slate-300">
                          {project.description}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
                          {project.studyAreas.slice(0, 3).map((area, areaIdx) => (
                            <span key={area} className="inline-flex items-center gap-2.5">
                              <span>{area}</span>
                              {areaIdx < Math.min(project.studyAreas.length, 3) - 1 ? (
                                <span aria-hidden="true" className="text-slate-600">
                                  ·
                                </span>
                              ) : null}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-7 pb-7 sm:px-8 sm:pb-8">
                      <div className="border-t border-white/10 pt-5 flex items-center justify-between gap-4">
                        <span className="text-xs text-slate-400 whitespace-nowrap">
                          Ongoing exploration
                        </span>

                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          aria-label={`Inspect ${project.title} project details`}
                          data-cursor-label="Inspect"
                          className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Inspect Project</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </InteractiveCard>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        ) : null}
      </div>
    </section>
  );
}
