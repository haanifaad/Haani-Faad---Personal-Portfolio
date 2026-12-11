import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, EXPERIMENTS } from '../data/portfolio';
import {
  calculateCardTilt,
  calculateMagneticOffset,
  filterProjectsByCategory,
  resolveActiveSection,
  resolveJourneyStageIndex,
  shouldSkipIntro,
} from './portfolioLogic';
import {
  computeSculpturePointerTarget,
  computeSculptureScrollState,
  getSculptureModeParams,
} from './sculptureConfig';
import {
  getProjectBySlug,
  getRouteMeta,
  resolveActiveNavId,
  resolveHybridNavAction,
} from './navigationLogic';

test('filterProjectsByCategory returns expected project subsets', () => {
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

test('resolveActiveSection maps scroll position to current section accurately', () => {
  const sections = [
    { id: 'home' as const, top: 0, height: 800 },
    { id: 'about' as const, top: 800, height: 700 },
    { id: 'focus' as const, top: 1500, height: 800 },
    { id: 'projects' as const, top: 2300, height: 1100 },
    { id: 'journey' as const, top: 3400, height: 800 },
    { id: 'contact' as const, top: 4200, height: 600 },
  ];

  assert.equal(resolveActiveSection(0, 900, sections, 4800), 'home');
  assert.equal(resolveActiveSection(650, 900, sections, 4800), 'about');
  assert.equal(resolveActiveSection(2150, 900, sections, 4800), 'projects');
  assert.equal(resolveActiveSection(3920, 900, sections, 4800), 'contact');
});

test('calculateMagneticOffset clamps displacement within maxOffset bounds', () => {
  const rect = { left: 100, top: 100, width: 200, height: 50 };
  const centered = calculateMagneticOffset(200, 125, rect, 6);
  assert.deepEqual(centered, { x: 0, y: 0 });

  const farEdge = calculateMagneticOffset(600, -100, rect, 6);
  assert.deepEqual(farEdge, { x: 6, y: -6 });
});

test('calculateCardTilt maps pointer coordinates to subtle tilt angles and glow positions', () => {
  const rect = { left: 0, top: 0, width: 400, height: 200 };
  const center = calculateCardTilt(200, 100, rect, 4);
  assert.deepEqual(center, { rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });

  const topRight = calculateCardTilt(400, 0, rect, 4);
  assert.equal(topRight.rotateX, 4);
  assert.equal(topRight.rotateY, 4);
  assert.equal(topRight.glowX, 100);
  assert.equal(topRight.glowY, 0);
});

test('shouldSkipIntro respects reduced motion and ?autostart=1 query param', () => {
  assert.equal(shouldSkipIntro('', false), false);
  assert.equal(shouldSkipIntro('?autostart=1', false), true);
  assert.equal(shouldSkipIntro('', true), true);
});

test('resolveJourneyStageIndex maps scroll progress [0..1] cleanly across 4 stages', () => {
  assert.equal(resolveJourneyStageIndex(0, 4), 0);
  assert.equal(resolveJourneyStageIndex(0.3, 4), 1);
  assert.equal(resolveJourneyStageIndex(0.65, 4), 2);
  assert.equal(resolveJourneyStageIndex(1, 4), 3);
});

test('getSculptureModeParams distinguishes sculptural, unfolded, and orbital modes', () => {
  const sculptural = getSculptureModeParams('sculptural');
  const unfolded = getSculptureModeParams('unfolded');
  const orbital = getSculptureModeParams('orbital');

  assert.ok(unfolded.ringExpansion > sculptural.ringExpansion);
  assert.ok(orbital.spinMultiplier > sculptural.spinMultiplier);
  assert.ok(unfolded.nodeOrbitRadius > sculptural.nodeOrbitRadius);
});

test('computeSculptureScrollState smoothly unfolds and elevates sculpture with scroll', () => {
  const top = computeSculptureScrollState(0);
  const mid = computeSculptureScrollState(0.5);
  const end = computeSculptureScrollState(1.5);

  assert.equal(top.scrollRotationY, 0);
  assert.ok(mid.scrollExpansion > top.scrollExpansion);
  assert.ok(end.scrollElevationY > mid.scrollElevationY);
  assert.equal(end.scrollRotationY, computeSculptureScrollState(1).scrollRotationY);
});

test('computeSculpturePointerTarget clamps extreme pointer positions and boosts proximity on hover', () => {
  const idle = computeSculpturePointerTarget(0, 0, false);
  const hoverCenter = computeSculpturePointerTarget(0, 0, true);
  const extreme = computeSculpturePointerTarget(5, -5, true);

  assert.equal(idle.proximityBoost, 0);
  assert.equal(hoverCenter.proximityBoost, 1);
  assert.ok(Math.abs(extreme.targetRotY) <= 0.45);
  assert.ok(Math.abs(extreme.targetRotX) <= 0.3);
});

test('resolveHybridNavAction enforces homepage single-click scroll, double-click routing, and dedicated-page direct routing', () => {
  // Homepage single clicks
  assert.deepEqual(resolveHybridNavAction('/', 'home', 'click'), {
    type: 'scroll',
    sectionId: 'home',
  });
  assert.deepEqual(resolveHybridNavAction('/', 'about', 'click'), {
    type: 'scroll',
    sectionId: 'about',
  });
  assert.deepEqual(resolveHybridNavAction('/', 'focus', 'click'), {
    type: 'scroll',
    sectionId: 'focus',
  });
  assert.deepEqual(resolveHybridNavAction('/', 'projects', 'click'), {
    type: 'scroll',
    sectionId: 'projects',
  });
  assert.deepEqual(resolveHybridNavAction('/', 'journey', 'click'), {
    type: 'scroll',
    sectionId: 'journey',
  });
  // Contact always opens /contact directly
  assert.deepEqual(resolveHybridNavAction('/', 'contact', 'click'), {
    type: 'route',
    path: '/contact',
  });

  // Homepage double clicks navigate to dedicated routes
  assert.deepEqual(resolveHybridNavAction('/', 'about', 'dblclick'), {
    type: 'route',
    path: '/about',
  });
  assert.deepEqual(resolveHybridNavAction('/', 'focus', 'dblclick'), {
    type: 'route',
    path: '/focus',
  });
  assert.deepEqual(resolveHybridNavAction('/', 'projects', 'dblclick'), {
    type: 'route',
    path: '/projects',
  });
  assert.deepEqual(resolveHybridNavAction('/', 'journey', 'dblclick'), {
    type: 'route',
    path: '/journey',
  });

  // Dedicated page single clicks always navigate directly
  assert.deepEqual(resolveHybridNavAction('/about', 'home', 'click'), {
    type: 'route',
    path: '/',
  });
  assert.deepEqual(resolveHybridNavAction('/about', 'projects', 'click'), {
    type: 'route',
    path: '/projects',
  });
  assert.deepEqual(resolveHybridNavAction('/projects/spark', 'journey', 'click'), {
    type: 'route',
    path: '/journey',
  });

  // Secondary accessible page-opening button always opens dedicated route
  assert.deepEqual(resolveHybridNavAction('/', 'about', 'open-page'), {
    type: 'route',
    path: '/about',
  });
});

test('resolveActiveNavId highlights nested project routes and homepage scroll section accurately', () => {
  assert.equal(resolveActiveNavId('/', 'focus'), 'focus');
  assert.equal(resolveActiveNavId('/about', 'home'), 'about');
  assert.equal(resolveActiveNavId('/projects', 'home'), 'projects');
  assert.equal(resolveActiveNavId('/projects/spark', 'home'), 'projects');
  assert.equal(resolveActiveNavId('/projects/lithos', 'home'), 'projects');
  assert.equal(resolveActiveNavId('/projects/blue-horizon', 'home'), 'projects');
  assert.equal(resolveActiveNavId('/focus', 'home'), 'focus');
  assert.equal(resolveActiveNavId('/journey', 'home'), 'journey');
  assert.equal(resolveActiveNavId('/contact', 'home'), 'contact');
  assert.equal(resolveActiveNavId('/experiments', 'home'), null);
});

test('all ten routes expose unique titles and honest experiments registry starts empty', () => {
  const routes = [
    '/',
    '/about',
    '/projects',
    '/projects/spark',
    '/projects/lithos',
    '/projects/blue-horizon',
    '/focus',
    '/journey',
    '/experiments',
    '/contact',
  ];
  const titles = new Set(routes.map((route) => getRouteMeta(route).title));
  assert.equal(titles.size, routes.length);

  assert.equal(getProjectBySlug('spark')?.title, 'SPARK 2.0');
  assert.equal(getProjectBySlug('lithos')?.title, 'LITHOS');
  assert.equal(getProjectBySlug('blue-horizon')?.title, 'BLUE HORIZON');
  assert.equal(EXPERIMENTS.length, 0);
});
