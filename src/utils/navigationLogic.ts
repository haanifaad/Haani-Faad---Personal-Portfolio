import {
  PERSONAL_CONFIG,
  PROJECTS,
  type ProjectItem,
  type SectionId,
} from '../data/portfolio';

export interface RouteMeta {
  title: string;
  description: string;
}

export type HybridNavAction =
  | { type: 'scroll'; sectionId: SectionId }
  | { type: 'route'; path: string };

const HYBRID_ROUTE_MAP: Partial<Record<SectionId, string>> = {
  about: '/about',
  focus: '/focus',
  projects: '/projects',
  journey: '/journey',
};

const DIRECT_ROUTE_MAP: Record<SectionId, string> = {
  home: '/',
  about: '/about',
  focus: '/focus',
  projects: '/projects',
  journey: '/journey',
  contact: '/contact',
};

/**
 * Resolves the active navigation highlight based on the current route pathname
 * and (when on `/`) the currently visible homepage section.
 */
export function resolveActiveNavId(
  pathname: string,
  homeActiveSection: SectionId,
): SectionId | null {
  const normalized = pathname.replace(/\/+$/, '') || '/';

  if (normalized === '/') {
    return homeActiveSection;
  }
  if (normalized === '/about') return 'about';
  if (normalized === '/focus') return 'focus';
  if (normalized === '/projects' || normalized.startsWith('/projects/')) {
    return 'projects';
  }
  if (normalized === '/journey') return 'journey';
  if (normalized === '/contact') return 'contact';
  return null;
}

/**
 * Implements the hybrid scroll + multi-page navigation rules:
 * - On `/`:
 *   - Single-click on `home` scrolls to top (`#home`)
 *   - Single-click on `about | focus | projects | journey` smoothly scrolls on `/`
 *   - Double-click on `about | focus | projects | journey` navigates to its dedicated route
 *   - Single-click on `contact` opens `/contact` directly
 * - On any dedicated route (pathname !== `/`):
 *   - Single-click on any nav item navigates directly to its route
 */
export function resolveHybridNavAction(
  pathname: string,
  itemId: SectionId,
  interaction: 'click' | 'dblclick' | 'open-page',
): HybridNavAction {
  const isHome = (pathname.replace(/\/+$/, '') || '/') === '/';

  if (interaction === 'open-page') {
    return { type: 'route', path: DIRECT_ROUTE_MAP[itemId] };
  }

  if (!isHome) {
    return { type: 'route', path: DIRECT_ROUTE_MAP[itemId] };
  }

  // Homepage behavior
  if (itemId === 'contact') {
    return { type: 'route', path: '/contact' };
  }

  if (itemId === 'home') {
    return { type: 'scroll', sectionId: 'home' };
  }

  if (interaction === 'dblclick') {
    const dedicated = HYBRID_ROUTE_MAP[itemId];
    if (dedicated) {
      return { type: 'route', path: dedicated };
    }
  }

  return { type: 'scroll', sectionId: itemId };
}

/**
 * Returns unique document title and meta description for every route.
 */
export function getRouteMeta(pathname: string): RouteMeta {
  const normalized = pathname.replace(/\/+$/, '') || '/';

  switch (normalized) {
    case '/':
      return {
        title: `${PERSONAL_CONFIG.name} — Exploring ideas. Building what's next.`,
        description: PERSONAL_CONFIG.heroIntro,
      };
    case '/about':
      return {
        title: `About — ${PERSONAL_CONFIG.name}`,
        description:
          'Independent technology learner exploring how systems work, experimenting with ideas, and building practical software projects.',
      };
    case '/projects':
      return {
        title: `Projects — ${PERSONAL_CONFIG.name}`,
        description:
          'Ongoing personal projects and exploratory initiatives: SPARK 2.0, LITHOS, and BLUE HORIZON.',
      };
    case '/projects/spark':
      return {
        title: `SPARK 2.0 — Personal AI Assistant | ${PERSONAL_CONFIG.name}`,
        description:
          'An ambitious personal AI assistant project in development exploring intelligent assistance, multimodal interaction, and extensible tools.',
      };
    case '/projects/lithos':
      return {
        title: `LITHOS — AI Research & Experimentation | ${PERSONAL_CONFIG.name}`,
        description:
          'An exploratory AI research initiative studying intelligent systems, model behavior, and unified intelligence concepts.',
      };
    case '/projects/blue-horizon':
      return {
        title: `BLUE HORIZON — Game Development | ${PERSONAL_CONFIG.name}`,
        description:
          'An open-world game development project in development exploring expansive coastal worlds, atmosphere, and interactive gameplay systems.',
      };
    case '/focus':
      return {
        title: `Areas of Focus — ${PERSONAL_CONFIG.name}`,
        description:
          'Four domains guiding technical curiosity: Artificial Intelligence & Machine Learning, Software & Web Development, Cybersecurity, and Game Development.',
      };
    case '/journey':
      return {
        title: `Journey — ${PERSONAL_CONFIG.name}`,
        description:
          'A continuous development and learning loop across four stages: Explore, Experiment, Build, and Improve.',
      };
    case '/experiments':
      return {
        title: `Experiments — Digital Laboratory | ${PERSONAL_CONFIG.name}`,
        description:
          'An extensible digital laboratory for future prototypes, AI experiments, coding explorations, visual concepts, and technical demonstrations.',
      };
    case '/contact':
      return {
        title: `Contact — ${PERSONAL_CONFIG.name}`,
        description:
          'Get in touch with Haani Faad via email, GitHub, or Kaggle.',
      };
    default:
      return {
        title: `${PERSONAL_CONFIG.name} — Portfolio`,
        description: PERSONAL_CONFIG.heroIntro,
      };
  }
}

export function getProjectBySlug(slug: string | undefined): ProjectItem | undefined {
  if (!slug) return undefined;
  return PROJECTS.find((project) => project.id === slug);
}
