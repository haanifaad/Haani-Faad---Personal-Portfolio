import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PERSONAL_CONFIG } from '../data/portfolio';
import { shouldSkipIntro } from '../utils/portfolioLogic';

export function IntroLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    // Skip intro loader on direct nested routes so deep links render immediately
    const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
    if (normalizedPath !== '/') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !shouldSkipIntro(window.location.search, reduced);
  });

  useEffect(() => {
    if (!visible || prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 560);

    return () => window.clearTimeout(timer);
  }, [visible, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#FAFBFD] px-6 text-[#0B1324]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[340px] w-[340px] rounded-full bg-gradient-to-tr from-[#2563EB]/14 via-[#93C5FD]/20 to-[#818CF8]/10 blur-3xl"
          />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center gap-4 text-center"
          >
            <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B1324]">
              {PERSONAL_CONFIG.name}
            </span>
            <div className="h-[2px] w-40 overflow-hidden rounded-full bg-[#0B1324]/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full origin-left bg-[#2563EB]"
              />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
