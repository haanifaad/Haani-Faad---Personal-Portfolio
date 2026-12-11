import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../../data/portfolio';
import { ArtImage } from '../ArtImage';
import { MagneticButton } from '../MagneticButton';
import { PageHeroHeader } from '../layout/PageHeroHeader';
import { PageTransition } from '../transitions/PageTransition';

interface ProjectDetailTemplateProps {
  project: ProjectItem;
}

export function ProjectDetailTemplate({ project }: ProjectDetailTemplateProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedFeatureIdx, setSelectedFeatureIdx] = useState(0);

  const activeFeature =
    project.exploredFeatures?.[selectedFeatureIdx] ?? project.exploredFeatures?.[0];

  const currentIdx = PROJECTS.findIndex((item) => item.id === project.id);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];

  return (
    <PageTransition>
      <PageHeroHeader
        eyebrow={`Project ${project.index} · ${project.category}`}
        title={project.title}
        lead={project.description}
        meta={[project.status, ...project.studyAreas.slice(0, 3)]}
        backTo={{ label: 'Back to Projects', to: '/projects' }}
        sceneVariant={project.sceneVariant}
        sceneAriaLabel={`${project.title} abstract optical 3D visual identity`}
        actions={
          <>
            {project.repositoryUrl ? (
              <MagneticButton
                href={project.repositoryUrl}
                external
                variant="primary"
              >
                <span>{project.repositoryLabel ?? 'View Repository'}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            ) : null}
            <MagneticButton to="/contact" variant="secondary">
              <span>Discuss This Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </>
        }
      />

      <section className="relative bg-gradient-to-b from-[#FAFBFD] to-[#F4F7FC] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-12">
          {/* Visual Concept Hero Frame */}
          <div className="glass-project rounded-3xl p-3 sm:p-4">
            <div className="relative aspect-[16/9] max-h-[520px] w-full overflow-hidden rounded-2xl bg-[#0F172A]">
              <ArtImage
                src={project.image}
                alt={project.imageAlt}
                fallbackTitle={project.title}
                darkFallback
                priority
                className="h-full w-full"
              />
            </div>
          </div>

          {/* Honest Status Clarification */}
          <div className="glass-info rounded-2xl px-6 py-5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
            <span className="text-xs font-semibold text-[#2563EB] whitespace-nowrap shrink-0">
              Status · {project.status}
            </span>
            <p className="text-sm leading-relaxed text-slate-600">
              {project.honestyNote}
            </p>
          </div>

          {/* Overview & Vision Split */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="glass-info rounded-3xl p-7 sm:p-8">
              <p className="text-xs font-medium text-[#2563EB]">Overview</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0B1324]">
                What is being explored
              </h2>
              <p className="mt-4 text-[15px] leading-[1.72] text-slate-600">
                {project.extendedContext}
              </p>
            </div>

            <div className="glass-info rounded-3xl p-7 sm:p-8">
              <p className="text-xs font-medium text-[#2563EB]">Direction & Vision</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0B1324]">
                Long-term design intent
              </h2>
              <p className="mt-4 text-[15px] leading-[1.72] text-slate-600">
                {project.vision}
              </p>

              <div className="mt-6 border-t border-[#0B1324]/[0.07] pt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                {project.studyAreas.map((area, idx) => (
                  <span key={area} className="inline-flex items-center gap-2.5">
                    <span>{area}</span>
                    {idx < project.studyAreas.length - 1 ? (
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                    ) : null}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Explored Capabilities (SPARK 2.0) */}
          {project.exploredFeatures && project.exploredFeatures.length > 0 ? (
            <div className="glass-project rounded-3xl p-7 sm:p-9">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
                <div className="lg:w-3/5">
                  <p className="text-xs font-medium text-[#2563EB]">
                    Capabilities in Development
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0B1324]">
                    Select a capability to inspect its focus.
                  </h2>

                  <div
                    role="tablist"
                    aria-label={`${project.title} capabilities being developed`}
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {project.exploredFeatures.map((feature, idx) => {
                      const active = idx === selectedFeatureIdx;
                      return (
                        <button
                          key={feature.title}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSelectedFeatureIdx(idx)}
                          className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer ${
                            active
                              ? 'bg-[#2563EB] text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.55)]'
                              : 'border border-[#0B1324]/[0.09] bg-white/80 text-slate-700 hover:border-[#2563EB]/35 hover:text-[#2563EB]'
                          }`}
                        >
                          {feature.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:w-2/5 border-t border-[#0B1324]/[0.07] pt-5 lg:border-t-0 lg:border-l lg:border-[#0B1324]/[0.07] lg:pl-8 lg:pt-1">
                  {activeFeature ? (
                    <motion.div
                      key={activeFeature.title}
                      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 4 }}
                      animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                      transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p className="font-mono text-xs tabular-nums text-[#2563EB]">
                        0{selectedFeatureIdx + 1}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-semibold text-[#0B1324]">
                        {activeFeature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {activeFeature.note}
                      </p>
                    </motion.div>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}

          {/* Project-Specific Architectural / Research / Gameplay Sections */}
          {project.detailSections.map((section) => (
            <div key={section.heading} className="glass-info rounded-3xl p-7 sm:p-9">
              <p className="text-xs font-medium text-[#2563EB]">{section.eyebrow}</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B1324]">
                {section.heading}
              </h2>
              <div className="mt-3 max-w-3xl space-y-3 text-[15px] leading-[1.72] text-slate-600">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {section.items && section.items.length > 0 ? (
                <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {section.items.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-[#0B1324]/[0.07] bg-white/80 p-5"
                    >
                      {item.stage ? (
                        <p className="text-xs font-medium text-[#2563EB]">
                          {item.stage}
                        </p>
                      ) : null}
                      <h3 className="mt-1.5 font-display text-base font-semibold text-[#0B1324]">
                        {item.label}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          ))}

          {/* Development Progress Grid */}
          <div className="glass-info rounded-3xl p-7 sm:p-9">
            <p className="text-xs font-medium text-[#2563EB]">Current Progress</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0B1324]">
              Honest state of development
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {project.progressNotes.map((item) => (
                <div
                  key={item.area}
                  className="rounded-2xl border border-[#0B1324]/[0.07] bg-white/75 p-5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#0B1324]">{item.area}</span>
                    <span className="text-[#2563EB]">{item.state}</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Adjacent Project Navigation */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
            <Link
              to={prevProject.route}
              className="group glass-info rounded-2xl p-5 flex items-center justify-between hover:ring-1 hover:ring-[#2563EB]/30 transition-all"
            >
              <div>
                <p className="text-xs text-slate-500 inline-flex items-center gap-1.5">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous Project</span>
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-[#0B1324] group-hover:text-[#2563EB] transition-colors">
                  {prevProject.title}
                </p>
              </div>
              <span className="font-mono text-xs tabular-nums text-slate-400">
                {prevProject.index}
              </span>
            </Link>

            <Link
              to={nextProject.route}
              className="group glass-info rounded-2xl p-5 flex items-center justify-between hover:ring-1 hover:ring-[#2563EB]/30 transition-all"
            >
              <span className="font-mono text-xs tabular-nums text-slate-400">
                {nextProject.index}
              </span>
              <div className="text-right">
                <p className="text-xs text-slate-500 inline-flex items-center gap-1.5 justify-end">
                  <span>Next Project</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-[#0B1324] group-hover:text-[#2563EB] transition-colors">
                  {nextProject.title}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
