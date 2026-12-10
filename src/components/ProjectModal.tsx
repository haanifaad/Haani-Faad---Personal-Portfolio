import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ArtImage } from './ArtImage';
import { MagneticButton } from './MagneticButton';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060A14]/80 p-4 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20, scale: 0.98 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/12 bg-[#0F172A] text-slate-100 shadow-2xl"
          >
            {/* Top Artwork Header */}
            <div className="relative h-48 sm:h-60 w-full overflow-hidden bg-[#090F1D]">
              <ArtImage
                src={project.image}
                alt={project.imageAlt}
                fallbackTitle={project.title}
                darkFallback
                className="h-full w-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/25 to-transparent"
              />

              <button
                type="button"
                onClick={onClose}
                aria-label={`Close ${project.title} overview`}
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#090F1D]/75 text-white backdrop-blur-md hover:bg-white hover:text-[#0B1324] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
                <span className="font-mono tabular-nums text-[#60A5FA]">
                  Project {project.index}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-200">{project.status}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2.5 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white"
              >
                {project.title}
              </h3>

              <p className="mt-3 text-[15px] leading-[1.68] text-slate-300">
                {project.description}
              </p>

              <p className="mt-2.5 text-sm leading-[1.68] text-slate-400">
                {project.extendedContext}
              </p>

              {project.exploredFeatures && project.exploredFeatures.length > 0 ? (
                <div className="mt-6 border-t border-white/10 pt-5">
                  <h4 className="font-display text-sm font-semibold text-white">
                    Capabilities Being Explored
                  </h4>
                  <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {project.exploredFeatures.map((feature) => (
                      <div
                        key={feature.title}
                        className="border-t border-white/[0.08] pt-2.5"
                      >
                        <p className="text-sm font-medium text-slate-100">
                          {feature.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                          {feature.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-6 border-t border-white/10 pt-5">
                  <h4 className="font-display text-sm font-semibold text-white">
                    Current Areas of Exploration
                  </h4>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-slate-300">
                    {project.studyAreas.map((area, idx) => (
                      <span key={area} className="inline-flex items-center gap-3">
                        <span>{area}</span>
                        {idx < project.studyAreas.length - 1 ? (
                          <span aria-hidden="true" className="text-slate-600">
                            ·
                          </span>
                        ) : null}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <p className="text-xs text-slate-400">
                  Ongoing personal exploration — actively evolving in development.
                </p>

                <div className="flex items-center gap-3">
                  {project.repositoryUrl ? (
                    <MagneticButton
                      href={project.repositoryUrl}
                      external
                      variant="dark-primary"
                    >
                      <span>{project.repositoryLabel ?? 'View Repository'}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </MagneticButton>
                  ) : null}
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-white/35 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
