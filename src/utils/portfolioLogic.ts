import type { ProjectFilterCategory, ProjectItem, SectionId } from '../data/portfolio';

export interface SectionMetric {
  id: SectionId;
  top: number;
  height: number;
}

export interface RectBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface Offset2D {
  x: number;
  y: number;
}

export interface TiltAngles {
  rotateX: number;
  rotateY: number;
  glowX: number;
  glowY: number;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectFilterCategory,
): ProjectItem[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.filterKey === category);
}

/**
 * Resolves the active navigation section based on viewport scroll position
 * and ordered section document offsets.
 */
export function resolveActiveSection(
  scrollY: number,
  viewportHeight: number,
  sections: SectionMetric[],
  documentHeight?: number,
): SectionId {
  if (sections.length === 0) {
    return 'home';
  }

  // If near the bottom of the document, activate the final section (contact)
  if (
    typeof documentHeight === 'number' &&
    documentHeight > 0 &&
    scrollY + viewportHeight >= documentHeight - 48
  ) {
    return sections[sections.length - 1].id;
  }

  const probeY = scrollY + viewportHeight * 0.32;
  let activeId: SectionId = sections[0].id;

  for (const section of sections) {
    if (probeY >= section.top - 24) {
      activeId = section.id;
    }
  }

  return activeId;
}

/**
 * Calculates restrained magnetic translation offset relative to an element's center.
 */
export function calculateMagneticOffset(
  cursorX: number,
  cursorY: number,
  rect: RectBounds,
  maxOffset = 6,
): Offset2D {
  if (rect.width <= 0 || rect.height <= 0 || maxOffset <= 0) {
    return { x: 0, y: 0 };
  }

  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  const normalizedX = clamp((cursorX - centerX) / (rect.width / 2), -1, 1);
  const normalizedY = clamp((cursorY - centerY) / (rect.height / 2), -1, 1);

  return {
    x: Number((normalizedX * maxOffset).toFixed(2)),
    y: Number((normalizedY * maxOffset).toFixed(2)),
  };
}

/**
 * Calculates subtle 3D perspective tilt angles and spotlight percentages for cards.
 */
export function calculateCardTilt(
  cursorX: number,
  cursorY: number,
  rect: RectBounds,
  maxTiltDeg = 4,
): TiltAngles {
  if (rect.width <= 0 || rect.height <= 0) {
    return { rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 };
  }

  const relX = clamp((cursorX - rect.left) / rect.width, 0, 1);
  const relY = clamp((cursorY - rect.top) / rect.height, 0, 1);

  const rotateY = Number(((relX - 0.5) * 2 * maxTiltDeg).toFixed(2));
  const rotateX = Number(((0.5 - relY) * 2 * maxTiltDeg).toFixed(2));

  return {
    rotateX,
    rotateY,
    glowX: Number((relX * 100).toFixed(1)),
    glowY: Number((relY * 100).toFixed(1)),
  };
}

/**
 * Determines whether the lightweight opening typographic loader should be bypassed
 * (e.g. reduced motion preference or `?autostart=1`).
 */
export function shouldSkipIntro(search: string, prefersReducedMotion: boolean): boolean {
  if (prefersReducedMotion) {
    return true;
  }
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}

/**
 * Computes active journey stage index (0..count-1) from normalized scroll progress [0, 1].
 */
export function resolveJourneyStageIndex(progress: number, stageCount: number): number {
  if (stageCount <= 1) {
    return 0;
  }
  const clamped = clamp(progress, 0, 0.9999);
  return Math.floor(clamped * stageCount);
}
