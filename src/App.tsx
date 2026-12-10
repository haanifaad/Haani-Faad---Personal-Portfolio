import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ALL_NAV_ITEMS, type ProjectItem, type SectionId } from './data/portfolio';
import { resolveActiveSection } from './utils/portfolioLogic';
import { CustomCursor } from './components/CustomCursor';
import { IntroLoader } from './components/IntroLoader';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { FocusAreasSection } from './components/sections/FocusAreasSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { JourneySection } from './components/sections/JourneySection';
import { ContactSection } from './components/sections/ContactSection';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const handleNavigate = useCallback((sectionId: SectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
    setActiveSection(sectionId);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      const metrics = ALL_NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        return {
          id: item.id,
          top: el ? el.offsetTop : 0,
          height: el ? el.offsetHeight : 0,
        };
      });

      const resolved = resolveActiveSection(
        window.scrollY,
        window.innerHeight,
        metrics,
        document.documentElement.scrollHeight,
      );

      setActiveSection((prev) => (prev === resolved ? prev : resolved));
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F8FA] text-[#0B1324]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <IntroLoader />
        <CustomCursor />

        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        <main id="main-content">
          <HeroSection onNavigate={handleNavigate} />
          <AboutSection />
          <FocusAreasSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <JourneySection />
        </main>

        <ContactSection onNavigate={handleNavigate} />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
