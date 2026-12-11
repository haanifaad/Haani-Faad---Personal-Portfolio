import { ArrowLeft } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { PageTransition } from '../components/transitions/PageTransition';

export function NotFoundPage() {
  return (
    <PageTransition>
      <section className="ambient-pearl-field flex min-h-[70vh] items-center justify-center px-6 pt-28 pb-20">
        <div className="glass-info max-w-lg rounded-3xl p-8 sm:p-10 text-center">
          <p className="font-mono text-xs tabular-nums text-[#2563EB]">404</p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B1324]">
            Page not found.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            The route you requested does not exist in this portfolio. Return to the homepage or explore projects directly.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton to="/" variant="primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return Home</span>
            </MagneticButton>
            <MagneticButton to="/projects" variant="secondary">
              <span>View Projects</span>
            </MagneticButton>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
