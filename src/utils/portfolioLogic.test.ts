import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/portfolio';
import {
  calculateCardTilt,
  calculateMagneticOffset,
  filterProjectsByCategory,
  resolveActiveSection,
  resolveJourneyStageIndex,
  shouldSkipIntro,
} from './portfolioLogic';

test('filterProjectsByCategory returns all or filtered projects accurately', () => {
  assert.equal(filterProjectsByCategory(PROJECTS, 'all').length, 3);
  const aiProjects = filterProjectsByCategory(PROJECTS, 'ai');
  assert.deepEqual(
    aiProjects.map((p) => p.id),
    ['spark', 'lithos'],
  );
  const gameProjects = filterProjectsByCategory(PROJECTS, 'game');
  assert.deepEqual(
    gameProjects.map((p) => p.id),
    ['blue-horizon'],
  );
});

test('resolveActiveSection identifies the active section at top, mid-scroll, and bottom', () => {
  const sections = [
    { id: 'home' as const, top: 0, height: 900 },
    { id: 'about' as const, top: 900, height: 800 },
    { id: 'focus' as const, top: 1700, height: 800 },
    { id: 'projects' as const, top: 2500, height: 1200 },
    { id: 'journey' as const, top: 3700, height: 900 },
    { id: 'contact' as const, top: 4600, height: 700 },
  ];

  assert.equal(resolveActiveSection(0, 900, sections, 5300), 'home');
  assert.equal(resolveActiveSection(750, 900, sections, 5300), 'about');
  assert.equal(resolveActiveSection(2400, 900, sections, 5300), 'projects');
  assert.equal(resolveActiveSection(4400, 900, sections, 5300), 'contact');
});

test('calculateMagneticOffset clamps pull strictly within maxOffset', () => {
  const rect = { left: 100, top: 200, width: 200, height: 60 };
  assert.deepEqual(calculateMagneticOffset(200, 230, rect, 6), { x: 0, y: 0 });
  assert.deepEqual(calculateMagneticOffset(300, 260, rect, 6), { x: 6, y: 6 });
  assert.deepEqual(calculateMagneticOffset(0, 0, rect, 6), { x: -6, y: -6 });
});

test('calculateCardTilt returns balanced tilt angles and spotlight coordinates', () => {
  const rect = { left: 0, top: 0, width: 400, height: 300 };
  assert.deepEqual(calculateCardTilt(200, 150, rect, 4), {
    rotateX: 0,
    rotateY: 0,
    glowX: 50,
    glowY: 50,
  });

  const topRight = calculateCardTilt(400, 0, rect, 4);
  assert.equal(topRight.rotateY, 4);
  assert.equal(topRight.rotateX, 4);
  assert.equal(topRight.glowX, 100);
  assert.equal(topRight.glowY, 0);
});

test('shouldSkipIntro respects autostart query param and reduced motion', () => {
  assert.equal(shouldSkipIntro('', false), false);
  assert.equal(shouldSkipIntro('?autostart=1', false), true);
  assert.equal(shouldSkipIntro('', true), true);
});

test('resolveJourneyStageIndex maps scroll progress across stages cleanly', () => {
  assert.equal(resolveJourneyStageIndex(0, 4), 0);
  assert.equal(resolveJourneyStageIndex(0.24, 4), 0);
  assert.equal(resolveJourneyStageIndex(0.25, 4), 1);
  assert.equal(resolveJourneyStageIndex(0.6, 4), 2);
  assert.equal(resolveJourneyStageIndex(1, 4), 3);
});
