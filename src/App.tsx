import { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'motion/react';
import type { SectionId } from './data/portfolio';
import { usePageMeta } from './hooks/usePageMeta';
import { CustomCursor } from './components/CustomCursor';
import { IntroLoader } from './components/IntroLoader';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/layout/Footer';
import { BackToTop } from './components/layout/BackToTop';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { SparkPage } from './pages/SparkPage';
import { LithosPage } from './pages/LithosPage';
import { BlueHorizonPage } from './pages/BlueHorizonPage';
import { FocusPage } from './pages/FocusPage';
import { JourneyPage } from './pages/JourneyPage';
import { ExperimentsPage } from './pages/ExperimentsPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

function PortfolioShell() {
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const previousPathRef = useRef<string>(location.pathname);
  const [homeActiveSection, setHomeActiveSection] = useState<SectionId>('home');

  usePageMeta(location.pathname);

  const handleScrollToSection = useCallback((sectionId: SectionId) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      setHomeActiveSection('home');
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      const navOffset = 68;
      const targetTop = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - navOffset,
      );
      window.scrollTo({ top: targetTop, behavior: reduced ? 'auto' : 'smooth' });
    }
    setHomeActiveSection(sectionId);
  }, []);

  // Scroll to top cleanly and shift accessible focus on route transitions
  useEffect(() => {
    if (previousPathRef.current !== location.pathname) {
      previousPathRef.current = location.pathname;
      window.scrollTo({ top: 0, behavior: 'auto' });
      if (location.pathname === '/') {
        setHomeActiveSection('home');
      }
      // Move focus gently to main landmark for keyboard & screen-reader continuity
      window.requestAnimationFrame(() => {
        mainRef.current?.focus({ preventScroll: true });
      });
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#0B1324] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <IntroLoader />
      <CustomCursor />

      <Navbar
        homeActiveSection={homeActiveSection}
        onScrollToSection={handleScrollToSection}
      />

      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        className="flex-1 outline-none"
      >
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <HomePage
                  onActiveSectionChange={setHomeActiveSection}
                  onScrollToSection={handleScrollToSection}
                />
              }
            />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/spark" element={<SparkPage />} />
            <Route path="/projects/lithos" element={<LithosPage />} />
            <Route path="/projects/blue-horizon" element={<BlueHorizonPage />} />
            <Route path="/focus" element={<FocusPage />} />
            <Route path="/journey" element={<JourneyPage />} />
            <Route path="/experiments" element={<ExperimentsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <PortfolioShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
