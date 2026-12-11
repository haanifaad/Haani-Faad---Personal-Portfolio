import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { AmbientSceneVariant } from '../../data/portfolio';
import { LazyAmbient3DScene } from '../three/LazyAmbient3DScene';

interface PageHeroHeaderProps {
  eyebrow: string;
  title: string;
  lead: string;
  meta?: string[];
  backTo?: { label: string; to: string };
  sceneVariant?: AmbientSceneVariant;
  sceneAccentIndex?: number;
  sceneAriaLabel?: string;
  actions?: ReactNode;
}

export function PageHeroHeader({
  eyebrow,
  title,
  lead,
  meta,
  backTo,
  sceneVariant,
  sceneAccentIndex,
  sceneAriaLabel,
  actions,
}: PageHeroHeaderProps) {
  return (
    <section className="relative overflow-hidden ambient-pearl-field pt-28 pb-14 sm:pt-32 sm:pb-16 border-b border-[#0B1324]/[0.06]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-60 [mask-image:radial-gradient(ellipse_78%_75%_at_50%_20%,#000_45%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-14 h-[280px] w-[360px] rounded-full bg-[#2563EB]/[0.08] blur-[100px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        {backTo ? (
          <Link
            to={backTo.to}
            className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-[#2563EB] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{backTo.label}</span>
          </Link>
        ) : null}

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className={sceneVariant ? 'lg:col-span-7' : 'lg:col-span-9'}>
            <p className="text-sm font-medium text-[#2563EB]">{eyebrow}</p>

            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#0B1324]">
              {title}
            </h1>

            {meta && meta.length > 0 ? (
              <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-slate-500">
                {meta.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2.5">
                    <span>{item}</span>
                    {idx < meta.length - 1 ? (
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                    ) : null}
                  </span>
                ))}
              </div>
            ) : null}

            <p className="mt-5 max-w-2xl text-base sm:text-[17px] leading-[1.72] text-slate-600">
              {lead}
            </p>

            {actions ? (
              <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>
            ) : null}
          </div>

          {sceneVariant ? (
            <div className="lg:col-span-5">
              <LazyAmbient3DScene
                variant={sceneVariant}
                accentIndex={sceneAccentIndex}
                ariaLabel={sceneAriaLabel ?? `${title} spatial 3D glass composition`}
                className="h-[240px] sm:h-[280px] lg:h-[300px] w-full"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
