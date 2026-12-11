import type { SculptureMode } from '../data/portfolio';
import { clamp } from './portfolioLogic';

export interface SculptureModeParams {
  ringExpansion: number;
  nodeOrbitRadius: number;
  coreScale: number;
  spinMultiplier: number;
  tiltBiasX: number;
}

export interface SculptureScrollState {
  scrollExpansion: number;
  scrollRotationY: number;
  scrollElevationY: number;
}

export interface PointerTarget {
  targetRotX: number;
  targetRotY: number;
  proximityBoost: number;
}

export const SCULPTURE_MODES: { id: SculptureMode; label: string }[] = [
  { id: 'sculptural', label: 'Sculptural' },
  { id: 'unfolded', label: 'Unfolded' },
  { id: 'orbital', label: 'Orbital' },
];

/**
 * Pure deterministic parameters for each interactive 3D sculpture studio mode.
 */
export function getSculptureModeParams(mode: SculptureMode): SculptureModeParams {
  switch (mode) {
    case 'unfolded':
      return {
        ringExpansion: 1.24,
        nodeOrbitRadius: 2.05,
        coreScale: 1.12,
        spinMultiplier: 0.9,
        tiltBiasX: 0.24,
      };
    case 'orbital':
      return {
        ringExpansion: 1.12,
        nodeOrbitRadius: 1.88,
        coreScale: 0.96,
        spinMultiplier: 1.75,
        tiltBiasX: -0.18,
      };
    case 'sculptural':
    default:
      return {
        ringExpansion: 1.0,
        nodeOrbitRadius: 1.62,
        coreScale: 1.0,
        spinMultiplier: 1.0,
        tiltBiasX: 0.08,
      };
  }
}

/**
 * Maps normalized page scroll progress [0, 1] across the hero into smooth 3D sculptural choreography.
 */
export function computeSculptureScrollState(scrollProgress: number): SculptureScrollState {
  const t = clamp(scrollProgress, 0, 1);
  return {
    scrollExpansion: Number((1 + t * 0.22).toFixed(3)),
    scrollRotationY: Number((t * 1.15).toFixed(3)),
    scrollElevationY: Number((t * 0.34).toFixed(3)),
  };
}

/**
 * Computes restrained target rotation & proximity energy from normalized pointer coordinates [-1, 1].
 */
export function computeSculpturePointerTarget(
  normX: number,
  normY: number,
  isHovering: boolean,
): PointerTarget {
  const cx = clamp(normX, -1, 1);
  const cy = clamp(normY, -1, 1);
  const distFromCenter = Math.min(1, Math.hypot(cx, cy));
  const proximityBoost = isHovering ? Number((1 - distFromCenter * 0.55).toFixed(3)) : 0;

  return {
    targetRotY: Number((cx * 0.42).toFixed(3)),
    targetRotX: Number((-cy * 0.3).toFixed(3)),
    proximityBoost,
  };
}
