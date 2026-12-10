import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import {
  ALL_NAV_ITEMS,
  PERSONAL_CONFIG,
  PRIMARY_NAV_ITEMS,
  type SectionId,
} from '../data/portfolio';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (sectionId: SectionId) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDarkBand = activeSection === 'projects';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (sectionId: SectionId) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? isDarkBand
              ? 'border-b border-white/10 bg-[#090F1D]/82 text-white backdrop-blur-xl'
              : 'border-b border-[#0B1324]/[0.08] bg-[#F7F8FA]/82 text-[#0B1324] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent text-[#0B1324]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
          {/* Zone 1: Single-element personal wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className={`font-display text-lg font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors ${
              isDarkBand && scrolled ? 'text-white hover:text-[#60A5FA]' : 'text-[#0B1324] hover:text-[#2563EB]'
            }`}
          >
            {PERSONAL_CONFIG.name}
          </a>

          {/* Zone 2: Five concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isDarkBand && scrolled
                      ? isActive
                        ? 'text-white'
                        : 'text-slate-300 hover:text-white'
                      : isActive
                        ? 'text-[#0B1324]'
                        : 'text-slate-600 hover:text-[#0B1324]'
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'active-nav-indicator'}
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full ${
                        isDarkBand && scrolled ? 'bg-[#60A5FA]' : 'bg-[#2563EB]'
                      }`}
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (desktop) + mobile menu toggle */}
          <div className="flex items-center shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('contact');
              }}
              aria-current={activeSection === 'contact' ? 'location' : undefined}
              className={`hidden md:inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                activeSection === 'contact'
                  ? 'bg-[#2563EB] text-white'
                  : isDarkBand && scrolled
                    ? 'bg-white text-[#0B1324] hover:bg-[#60A5FA] hover:text-[#090F1D]'
                    : 'bg-[#0B1324] text-white hover:bg-[#2563EB]'
              }`}
            >
              <span>Contact</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-lg md:hidden transition-colors cursor-pointer ${
                isDarkBand && scrolled
                  ? 'text-white hover:bg-white/10'
                  : 'text-[#0B1324] hover:bg-[#0B1324]/[0.06]'
              }`}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 md:hidden bg-[#090F1D]/95 backdrop-blur-xl text-white flex flex-col justify-between px-6 py-5"
          >
            <div className="flex items-center justify-between h-11">
              <span className="font-display text-lg font-semibold tracking-tight text-white">
                {PERSONAL_CONFIG.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-200 hover:bg-white/10 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile section navigation" className="flex flex-col gap-2 my-auto">
              {ALL_NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, x: -16 }}
                    animate={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-2xl font-display font-medium tracking-tight transition-colors ${
                      isActive
                        ? 'bg-white/[0.08] text-[#60A5FA]'
                        : 'text-slate-200 hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs tabular-nums text-slate-400">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="border-t border-white/10 pt-5 text-sm text-slate-400">
              {PERSONAL_CONFIG.email}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
