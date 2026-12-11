import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectFilterCategory,
} from '../data/portfolio';
import { filterProjectsByCategory } from '../utils/portfolioLogic';
import { ArtImage } from '../components/ArtImage';
import { InteractiveCard } from '../components/InteractiveCard';
import { MagneticButton } from '../components/MagneticButton';
import { PageHeroHeader } from '../components/layout/PageHeroHeader';
import { PageTransition } from '../components/transitions/PageTransition';

export function ProjectsPage() {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('all');

  const visibleProjects = filterProjectsByCategory(PROJECTS, activeFilter);

  return (
    <PageTransition>
      <PageHeroHeader
        eyebrow="Projects"
        title="Ongoing builds and exploratory research."
        lead="Every project below is an active independent build or research direction in development—documented transparently without claiming finished commercial releases."
        meta={['SPARK 2.0', 'LITHOS', 'BLUE HORIZON']}
        actions={
          <div
            role="group"
            aria-label="Filter projects by category"
            className="glass-info inline-flex items-center gap-1 rounded-2xl p-1"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={isSelected}
                  className={`relative rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-white'
                      : 'text-slate-600 hover:text-[#0B1324]'
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'projects-page-filter-bg'}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#0B1324]"
                    />
                  ) : null}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        }
      />

      <section className="relative bg-gradient-to-b from-[#EFF4FB] to-[#F7F9FD] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col gap-8">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project) => (
                <motion.article
                  key={project.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                  animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                >
                  <InteractiveCard
                    theme="light"
                    maxTiltDeg={1.6}
                    className="group rounded-3xl glass-project hover:ring-1 hover:ring-[#2563EB]/30 transition-all"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
                      <div className="lg:col-span-6 p-3.5 sm:p-4 flex">
                        <Link
                          to={project.route}
                          className="relative w-full overflow-hidden rounded-2xl bg-[#0F172A] block"
                        >
                          <ArtImage
                            src={project.image}
                            alt={project.imageAlt}
                            fallbackTitle={project.title}
                            darkFallback
                            className="aspect-[16/10] lg:aspect-auto lg:h-full w-full"
                            imgClassName="group-hover:scale-[1.035] transition-transform duration-700"
                          />
                        </Link>
                      </div>

                      <div className="lg:col-span-6 flex flex-col justify-between p-6 pt-2 sm:p-8 lg:pl-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                            <span className="font-mono tabular-nums font-medium text-[#2563EB]">
                              Project {project.index}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{project.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-[#0B1324]">
                              {project.status}
                            </span>
                          </div>

                          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0B1324] group-hover:text-[#2563EB] transition-colors">
                            <Link to={project.route}>{project.title}</Link>
                          </h2>

                          <p className="mt-4 text-[15px] leading-[1.7] text-slate-600">
                            {project.description}
                          </p>

                          <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                            {project.studyAreas.map((area, areaIdx) => (
                              <span key={area} className="inline-flex items-center gap-2.5">
                                <span>{area}</span>
                                {areaIdx < project.studyAreas.length - 1 ? (
                                  <span aria-hidden="true" className="text-slate-300">
                                    ·
                                  </span>
                                ) : null}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                          <MagneticButton to={project.route} variant="primary">
                            <span>View Project Details</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </MagneticButton>

                          {project.repositoryUrl ? (
                            <MagneticButton
                              href={project.repositoryUrl}
                              external
                              variant="secondary"
                            >
                              <span>GitHub Repository</span>
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </MagneticButton>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </InteractiveCard>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          {/* Link to Digital Laboratory */}
          <div className="mt-14 glass-info rounded-3xl p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#2563EB]">Digital Laboratory</p>
              <p className="mt-1 font-display text-xl font-semibold text-[#0B1324]">
                Looking for smaller technical prototypes?
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Visit the Experiments page for future coding studies, visual concepts, and lab demonstrations.
              </p>
            </div>
            <MagneticButton to="/experiments" variant="secondary">
              <span>Open Experiments</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
