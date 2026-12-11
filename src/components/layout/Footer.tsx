import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { FOOTER_NAV_LINKS, PERSONAL_CONFIG } from '../../data/portfolio';

export function Footer() {
  const location = useLocation();

  const handleBackToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="relative border-t border-[#0B1324]/[0.07] bg-gradient-to-b from-[#F5F7FC] to-[#FAFBFD]">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          {/* Identity */}
          <div className="md:col-span-4">
            <Link
              to="/"
              className="font-display text-lg font-semibold tracking-tight text-[#0B1324] hover:text-[#2563EB] transition-colors"
            >
              {PERSONAL_CONFIG.name}
            </Link>
            <p className="mt-2 text-sm text-slate-600">{PERSONAL_CONFIG.headline}</p>
            <p className="mt-1 text-xs text-slate-500">
              {PERSONAL_CONFIG.positioning.join(' · ')}
            </p>
          </div>

          {/* Site Pages */}
          <div className="md:col-span-5">
            <p className="text-xs font-medium text-slate-500">Pages</p>
            <nav
              aria-label="Footer navigation"
              className="mt-3 flex flex-wrap gap-x-5 gap-y-2.5 text-sm"
            >
              {FOOTER_NAV_LINKS.map((item) => {
                const active =
                  item.route === '/'
                    ? location.pathname === '/'
                    : location.pathname === item.route ||
                      location.pathname.startsWith(`${item.route}/`);
                return (
                  <Link
                    key={item.route}
                    to={item.route}
                    className={`whitespace-nowrap transition-colors ${
                      active
                        ? 'font-medium text-[#2563EB]'
                        : 'text-slate-600 hover:text-[#0B1324]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Real External Profiles & Back to Top */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <a
                href={`mailto:${PERSONAL_CONFIG.email}`}
                className="inline-flex items-center gap-1 hover:text-[#2563EB] transition-colors whitespace-nowrap"
              >
                <span>Email</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_CONFIG.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#2563EB] transition-colors whitespace-nowrap"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_CONFIG.links.kaggle}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#2563EB] transition-colors whitespace-nowrap"
              >
                <span>Kaggle</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <button
              type="button"
              onClick={handleBackToTop}
              className="group inline-flex items-center gap-2 rounded-xl border border-[#0B1324]/12 bg-white/85 px-3.5 py-2 text-xs font-medium text-[#0B1324] hover:border-[#2563EB]/45 hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <div className="mt-10 border-t border-[#0B1324]/[0.06] pt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} {PERSONAL_CONFIG.name}</span>
          <span>{PERSONAL_CONFIG.email}</span>
        </div>
      </div>
    </footer>
  );
}
