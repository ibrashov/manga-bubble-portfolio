import assert from 'node:assert/strict';
import test from 'node:test';
import { clampCenterToBounds, createSimulation, makeBody, physics, resolveCollision } from '../src/interaction/bubble-simulation.mjs';

const bounds = { left: 10, top: 58, right: 1430, bottom: 830 };
const anchors = [
  ['about', 694, 412, 200], ['projects', 1036, 325, 115],
  ['skills', 404, 136, 72], ['education', 927, 704, 84],
  ['achievements', 392, 325, 84], ['activities', 404, 584, 72],
  ['future', 1120, 550, 78], ['contact', 623, 696, 60]
].map(([id, x, y, radius]) => ({ id, x, y, radius }));

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const anchorDistance = (b) => Math.hypot(b.x - b.anchorX, b.y - b.anchorY);
const speed = (b) => Math.hypot(b.vx, b.vy);
const runSteps = (sim, count, drag) => {
  for (let i = 0; i < count; i++) sim.advance(physics.step, drag);
};

function assertBounds(body, limits = bounds) {
  assert.ok([body.x, body.y, body.vx, body.vy].every(Number.isFinite));
  assert.ok(body.x - body.radius >= limits.left - 1e-7);
  assert.ok(body.y - body.radius >= limits.top - 1e-7);
  assert.ok(body.x + body.radius <= limits.right + 1e-7);
  assert.ok(body.y + body.radius <= limits.bottom + 1e-7);
}

test('eight movable bodies start at valid measured centers with positive radii and masses', () => {
  const sim = createSimulation(anchors, bounds);
  assert.deepEqual(sim.bodies.map(({ id, x, y, radius }) => ({ id, x, y, radius })), anchors);
  assert.deepEqual(sim.bodies.map((b) => b.mass), [3, 1, 1, 1, 1, 1, 1, 1]);
  assert.ok(sim.bodies.every((b) => b.radius > 0 && b.anchorStrength > 0 && speed(b) === 0));
  sim.bodies.forEach((body) => assertBounds(body));
  runSteps(sim, 240);
  assert.ok(sim.bodies.every((b) => anchorDistance(b) > 1));
});

test('category-to-category collision reflects approach and corrects penetration', () => {
  const a = makeBody({ id: 'skills', x: 100, y: 150, radius: 30 }, 0);
  const b = makeBody({ id: 'projects', x: 150, y: 150, radius: 30 }, 1);
  a.vx = 110;
  b.vx = -110;
  resolveCollision(a, b);
  assert.ok(a.vx < 0 && b.vx > 0);
  assert.ok(Math.abs(distance(a, b) - 65) < 1e-8);
  assert.ok(Math.abs(a.vx + b.vx) < 1e-8);
});

test('category and Profile exchange momentum in both directions, with a 3:1 correction ratio', () => {
  for (const profileMoving of [false, true]) {
    const a = makeBody({ id: 'about', x: 100, y: 150, radius: 60 }, 0);
    const b = makeBody({ id: 'projects', x: 175, y: 150, radius: 30 }, 1);
    a.vx = profileMoving ? 120 : 0;
    b.vx = profileMoving ? 0 : -120;
    const momentum = a.mass * a.vx + b.mass * b.vx;
    resolveCollision(a, b);
    assert.ok(a.vx !== 0 && b.vx !== 0);
    assert.ok(Math.abs((b.x - 175) / (100 - a.x) - 3) < 1e-8);
    assert.ok(Math.abs(a.mass * a.vx + b.mass * b.vx - momentum) < 1e-8);
  }
});

test('coincident centers resolve to finite separated positions', () => {
  const a = makeBody(anchors[0], 0);
  const b = makeBody({ ...anchors[1], x: a.x, y: a.y }, 1);
  resolveCollision(a, b);
  assert.equal(distance(a, b), a.radius + b.radius + physics.gap);
  assert.ok([a.x, a.y, b.x, b.y, speed(a), speed(b)].every(Number.isFinite));
});

test('dragging the Profile displaces a neighboring category, while dragging a category can displace the Profile', () => {
  for (const index of [0, 1]) {
    const sim = createSimulation(anchors, bounds, { floating: false });
    const body = sim.bodies[index];
    const neighbor = sim.bodies[1 - index];
    runSteps(sim, 120, { body, x: neighbor.anchorX, y: neighbor.anchorY });
    assert.ok(anchorDistance(body) > 25);
    assert.ok(anchorDistance(neighbor) > 5);
    assert.ok(distance(body, neighbor) >= body.radius + neighbor.radius - .5);
  }
});

test('release inertia continues briefly, damping and the anchors restore both masses', () => {
  const sim = createSimulation(anchors, bounds, { floating: false });
  const [profile, projects] = sim.bodies;
  assert.ok(profile.anchorStrength > projects.anchorStrength);
  for (const body of [profile, projects]) {
    body.vy = -200;
    const y = body.y;
    runSteps(sim, 8);
    assert.ok(body.y < y - 5);
    assert.ok(speed(body) < 200);
    assert.ok(anchorDistance(body) > 5);
    runSteps(sim, 480);
    assert.ok(anchorDistance(body) < .5 && speed(body) < .5);
  }
});

test('speed caps and walls hold during a full-scene drag', () => {
  const sim = createSimulation(anchors, bounds);
  const profile = sim.bodies[0];
  profile.vx = 8000;
  profile.vy = -8000;
  for (let i = 0; i < 1200; i++) {
    sim.advance(physics.step, { body: profile, x: i % 240 < 120 ? -500 : 2200, y: -900 });
    for (const body of sim.bodies) {
      assertBounds(body);
      assert.ok(speed(body) <= (body === profile ? physics.dragSpeed : physics.speed) + 1e-6);
    }
  }
});

test('large deltas are capped and long-running idle motion stays finite and separated', () => {
  const sim = createSimulation(anchors, bounds);
  assert.equal(sim.advance(Infinity), 0);
  assert.equal(sim.advance(-1), 0);
  assert.equal(sim.advance(300), 8);
  for (let i = 0; i < 1800; i++) {
    sim.advance(1 / 60);
    for (const [index, body] of sim.bodies.entries()) {
      assertBounds(body);
      for (const other of sim.bodies.slice(index + 1)) {
        assert.ok(distance(body, other) >= body.radius + other.radius - .5);
      }
    }
  }
});

test('resizing adopts new anchors and radii, including the mobile-to-desktop rebuild', () => {
  const sim = createSimulation(anchors, bounds);
  runSteps(sim, 180);
  const smaller = anchors.map((a) => ({ ...a, x: a.x * .8, y: a.y * .8, radius: a.radius * .8 }));
  const resized = { left: 8, top: 45, right: 1144, bottom: 664 };
  sim.resize(smaller, resized);
  assert.deepEqual(sim.bodies.map((b) => [b.anchorX, b.anchorY, b.radius]), smaller.map((a) => [a.x, a.y, a.radius]));
  sim.bodies.forEach((body) => assertBounds(body, resized));
  sim.resize(anchors, bounds);
  assert.equal(sim.bodies[0].mass, 3);
  sim.bodies.forEach((body) => assertBounds(body));
});

test('suspension preserves positions, and resuming discards stale frame time', () => {
  const sim = createSimulation(anchors, bounds);
  runSteps(sim, 100);
  const before = sim.bodies.map((body) => ({ ...body }));
  sim.setPaused(true);
  assert.equal(sim.advance(15), 0);
  assert.deepEqual(sim.bodies, before);
  sim.setPaused(false);
  assert.equal(sim.advance(physics.step), 1);
  assert.notDeepEqual(sim.bodies, before);
});

test('desktop resizing preserves a held displacement and velocity when space allows', () => {
  const sim = createSimulation(anchors, bounds, { floating: false });
  const body = sim.bodies[0];
  runSteps(sim, 65, { body, x: body.anchorX + 78, y: body.anchorY - 20 });
  const originalOffset = body.x - body.anchorX;
  const speedBefore = speed(body);
  const shifted = anchors.map((anchor) => ({ ...anchor, x: anchor.x + 8 }));
  sim.resize(shifted, { ...bounds, right: bounds.right + 8 }, { preserveOffsets: true });
  assert.ok(originalOffset > 30);
  assert.ok(Math.abs(body.x - body.anchorX - originalOffset) < 1);
  assert.ok(Math.abs(speed(body) - speedBefore) < 1);
});

test('in-place expansion grows pinned body radius, pushes neighboring bubbles without overlap, and holds steady', () => {
  const sim = createSimulation(anchors, bounds, { floating: true });
  assert.equal(sim.bodies.length, 8);
  const projects = sim.bodies.find((b) => b.id === 'projects');
  const profile = sim.bodies.find((b) => b.id === 'about');
  const future = sim.bodies.find((b) => b.id === 'future');

  // Displace projects toward center-left first, then expand from displaced position
  projects.x = 560;
  projects.y = 430;
  projects.vx = 0;
  projects.vy = 0;
  projects.pinned = true;

  const startRadius = projects.baseRadius;
  const targetRadius = 240;
  const targetCenter = clampCenterToBounds(projects.x, projects.y, targetRadius, bounds);

  for (let stepIdx = 1; stepIdx <= 65; stepIdx++) {
    const t = stepIdx / 65;
    projects.radius = startRadius + (targetRadius - startRadius) * t;
    projects.x = 560 + (targetCenter.x - 560) * t;
    projects.y = 430 + (targetCenter.y - 430) * t;
    sim.advance(physics.step, undefined, { floating: false });
    assert.equal(sim.bodies.length, 8);
    for (const body of sim.bodies) {
      assertBounds(body);
    }
  }

  // Settle while expanded
  runSteps(sim, 120);
  assert.equal(projects.x, targetCenter.x);
  assert.equal(projects.y, targetCenter.y);
  assert.equal(speed(projects), 0);
  // Profile and neighbors must have moved clear of expanded Projects
  assert.ok(distance(projects, profile) >= projects.radius + profile.radius + 3.5);
  assert.ok(distance(projects, future) >= projects.radius + future.radius + 3.5);
  assert.ok(sim.bodies.every((b) => speed(b) < 2));

  // Collapse smoothly and return toward anchors
  projects.pinned = false;
  for (let stepIdx = 1; stepIdx <= 50; stepIdx++) {
    const t = stepIdx / 50;
    projects.radius = targetRadius + (startRadius - targetRadius) * t;
    sim.advance(physics.step, undefined, { floating: false });
  }
  projects.radius = startRadius;
  for (let i = 0; i < 480; i++) {
    sim.advance(physics.step, undefined, { floating: false });
  }
  assert.ok(anchorDistance(projects) < 1.5);
  assert.ok(anchorDistance(profile) < 1.5);
});
