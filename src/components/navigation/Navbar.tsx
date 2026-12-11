import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, FlaskConical, Menu, X } from 'lucide-react';
import {
  ALL_NAV_ITEMS,
  PERSONAL_CONFIG,
  PRIMARY_NAV_ITEMS,
  type NavItem,
  type SectionId,
} from '../../data/portfolio';
import {
  resolveActiveNavId,
  resolveHybridNavAction,
} from '../../utils/navigationLogic';

interface NavbarProps {
  homeActiveSection: SectionId;
  onScrollToSection: (sectionId: SectionId) => void;
}

export function Navbar({ homeActiveSection, onScrollToSection }: NavbarProps) {
  const prefersReducedMotion = useReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastNavTimeRef = useRef<number>(0);

  const isHome = (location.pathname.replace(/\/+$/, '') || '/') === '/';
  const activeNavId = resolveActiveNavId(location.pathname, homeActiveSection);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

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

  const executeHybridAction = (
    itemId: SectionId,
    interaction: 'click' | 'dblclick' | 'open-page',
  ) => {
    const action = resolveHybridNavAction(location.pathname, itemId, interaction);
    if (action.type === 'route') {
      const now = performance.now();
      if (now - lastNavTimeRef.current < 160 && location.pathname === action.path) {
        return;
      }
      lastNavTimeRef.current = now;
      setMobileOpen(false);
      navigate(action.path);
    } else {
      setMobileOpen(false);
      onScrollToSection(action.sectionId);
    }
  };

  const handleDesktopItemClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem,
  ) => {
    // Allow modifier clicks (Cmd/Ctrl+click) to open native browser tab cleanly
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    executeHybridAction(item.id, 'click');
  };

  const handleDesktopItemDoubleClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem,
  ) => {
    if (!isHome || !item.supportsHybridHomeScroll) return;
    event.preventDefault();
    event.stopPropagation();
    executeHybridAction(item.id, 'dblclick');
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled || !isHome
            ? 'glass-nav text-[#0B1324]'
            : 'border-b border-transparent bg-transparent text-[#0B1324]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
          {/* Zone 1: Single-element personal wordmark */}
          <Link
            to="/"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              if (isHome) {
                e.preventDefault();
                onScrollToSection('home');
              }
            }}
            className="font-display text-lg font-semibold tracking-tight text-[#0B1324] hover:text-[#2563EB] whitespace-nowrap shrink-0 transition-colors select-none"
          >
            {PERSONAL_CONFIG.name}
          </Link>

          {/* Zone 2: Five concise single-line hybrid navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-7"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = activeNavId === item.id;
              const showHybridOpener = isHome && item.supportsHybridHomeScroll;

              return (
                <div
                  key={item.id}
                  className="group/navitem relative inline-flex items-center gap-0.5 shrink-0"
                >
                  <a
                    href={isHome && item.supportsHybridHomeScroll ? item.href : item.route}
                    onClick={(e) => handleDesktopItemClick(e, item)}
                    onDoubleClick={(e) => handleDesktopItemDoubleClick(e, item)}
                    title={
                      showHybridOpener
                        ? `Click to scroll to ${item.label} · Double-click to open ${item.label} page`
                        : item.label
                    }
                    aria-current={isActive ? (isHome ? 'location' : 'page') : undefined}
                    className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors select-none ${
                      isActive
                        ? 'text-[#0B1324]'
                        : 'text-slate-600 hover:text-[#0B1324]'
                    }`}
                  >
                    {item.label}
                    {isActive ? (
                      <motion.span
                        layoutId={prefersReducedMotion ? undefined : 'active-nav-indicator'}
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#2563EB]"
                      />
                    ) : null}
                  </a>

                  {/* Accessible secondary page-opening control beside hybrid homepage links */}
                  {showHybridOpener ? (
                    <button
                      type="button"
                      onClick={() => executeHybridAction(item.id, 'open-page')}
                      aria-label={`Open ${item.label} page`}
                      title={`Open dedicated ${item.label} page`}
                      className="inline-flex h-5 w-5 items-center justify-center rounded-md text-slate-400 opacity-55 transition-all duration-150 hover:bg-[#2563EB]/[0.08] hover:text-[#2563EB] hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
                    >
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (Contact opens /contact directly) + mobile menu toggle */}
          <div className="flex items-center shrink-0">
            <Link
              to="/contact"
              aria-current={activeNavId === 'contact' ? 'page' : undefined}
              className={`hidden md:inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 select-none ${
                activeNavId === 'contact'
                  ? 'bg-[#2563EB] text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.55)]'
                  : 'bg-[#0B1324] text-white hover:bg-[#2563EB] shadow-[0_8px_20px_-10px_rgba(11,19,36,0.4)]'
              }`}
            >
              <span>Contact</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl md:hidden text-[#0B1324] hover:bg-[#0B1324]/[0.06] transition-colors cursor-pointer"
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

      {/* Light Frosted Pearl Mobile Navigation Drawer (Touch-first: no double-click required) */}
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
            className="fixed inset-0 z-50 md:hidden bg-[#FAFBFD]/95 backdrop-blur-2xl text-[#0B1324] flex flex-col justify-between px-6 py-5 overflow-y-auto"
          >
            <div className="flex items-center justify-between h-11 shrink-0">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="font-display text-lg font-semibold tracking-tight text-[#0B1324]"
              >
                {PERSONAL_CONFIG.name}
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#0B1324] hover:bg-[#0B1324]/[0.06] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-col gap-2 my-6">
              {ALL_NAV_ITEMS.map((item, idx) => {
                const isActive = activeNavId === item.id;
                const showPageAction = isHome && item.supportsHybridHomeScroll;

                return (
                  <motion.div
                    key={item.id}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, x: -12 }}
                    animate={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.035, duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className={`flex items-center justify-between gap-2 rounded-2xl px-4 py-2 transition-colors ${
                      isActive ? 'glass-info' : 'hover:bg-white/70'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => executeHybridAction(item.id, 'click')}
                      className={`flex-1 py-2 text-left font-display text-xl font-medium tracking-tight transition-colors cursor-pointer ${
                        isActive ? 'text-[#2563EB]' : 'text-[#0B1324]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {showPageAction ? (
                        <span className="ml-2 text-xs font-sans font-normal text-slate-400">
                          Scroll
                        </span>
                      ) : null}
                    </button>

                    {showPageAction ? (
                      <button
                        type="button"
                        onClick={() => executeHybridAction(item.id, 'open-page')}
                        aria-label={`Open ${item.label} page`}
                        className="inline-flex h-11 items-center gap-1 rounded-xl border border-[#0B1324]/10 bg-white/85 px-3 text-xs font-medium text-[#0B1324] hover:border-[#2563EB]/40 hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Open</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    ) : (
                      <span className="font-mono text-xs tabular-nums text-slate-400 pr-1">
                        0{idx + 1}
                      </span>
                    )}
                  </motion.div>
                );
              })}

              {/* Direct access to Digital Laboratory (/experiments) on mobile */}
              <div className="mt-2 border-t border-[#0B1324]/[0.07] pt-3">
                <Link
                  to="/experiments"
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                    location.pathname === '/experiments'
                      ? 'glass-info text-[#2563EB]'
                      : 'text-slate-700 hover:bg-white/70'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <FlaskConical className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    <span>Experiments Lab</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </Link>
              </div>
            </nav>

            <div className="border-t border-[#0B1324]/[0.08] pt-4 text-sm text-slate-500 shrink-0">
              {PERSONAL_CONFIG.email}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
