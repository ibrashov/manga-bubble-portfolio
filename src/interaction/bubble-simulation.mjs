export const physics = Object.freeze({
  step: 1 / 120, maxFrame: 1 / 15, iterations: 12, gap: 5,
  restitution: .59, wallRestitution: .24, anchor: 25, profileAnchor: 32,
  damping: 6.2, expandDamping: 14.5, dragSpring: 180, dragDamping: 20, speed: 520, dragSpeed: 820
});

export function makeBody({ id, x, y, radius }, index) {
  const profile = id === 'about';
  return {
    id, x, y, radius, baseRadius: radius, anchorX: x, anchorY: y, vx: 0, vy: 0,
    pinned: false,
    mass: profile ? 3 : 1,
    anchorStrength: profile ? physics.profileAnchor : physics.anchor,
    float: profile ? 3.5 : 6,
    phase: index * 2.39996,
    frequency: .59 + .036 * index
  };
}

export function limitSpeed(body, maximum) {
  const speed = Math.hypot(body.vx, body.vy);
  if (speed > maximum) {
    body.vx *= maximum / speed;
    body.vy *= maximum / speed;
  }
}

export function clampCenterToBounds(x, y, radius, bounds) {
  const minX = bounds.left + radius;
  const maxX = bounds.right - radius;
  const minY = bounds.top + radius;
  const maxY = bounds.bottom - radius;
  return {
    x: minX <= maxX ? Math.max(minX, Math.min(maxX, x)) : (bounds.left + bounds.right) / 2,
    y: minY <= maxY ? Math.max(minY, Math.min(maxY, y)) : (bounds.top + bounds.bottom) / 2
  };
}

function constrain(body, bounds) {
  if (body.pinned) {
    const clamped = clampCenterToBounds(body.x, body.y, body.radius, bounds);
    body.x = clamped.x;
    body.y = clamped.y;
    body.vx = 0;
    body.vy = 0;
    return;
  }
  const { radius } = body;
  const clamped = clampCenterToBounds(body.x, body.y, radius, bounds);
  const { x, y } = clamped;
  if ((body.x - x) * body.vx > 0) body.vx *= -physics.wallRestitution;
  if ((body.y - y) * body.vy > 0) body.vy *= -physics.wallRestitution;
  body.x = x;
  body.y = y;
}

export function resolveCollision(a, b, { gap = physics.gap, dampedContacts = false } = {}) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const minimum = a.radius + b.radius + gap;
  const distance = Math.hypot(dx, dy);
  if (distance >= minimum) return;
  let nx = 1;
  let ny = 0;
  if (distance > 1e-6) {
    nx = dx / distance;
    ny = dy / distance;
  } else {
    const adx = b.anchorX - a.anchorX;
    const ady = b.anchorY - a.anchorY;
    const adist = Math.hypot(adx, ady);
    if (adist > 1e-6) {
      nx = adx / adist;
      ny = ady / adist;
    }
  }
  const inverseA = a.pinned ? 0 : 1 / a.mass;
  const inverseB = b.pinned ? 0 : 1 / b.mass;
  const inverseSum = inverseA + inverseB;
  if (inverseSum <= 0) return;
  const correction = (minimum - distance) / inverseSum;
  a.x -= nx * correction * inverseA;
  a.y -= ny * correction * inverseA;
  b.x += nx * correction * inverseB;
  b.y += ny * correction * inverseB;
  const relativeSpeed = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
  if (relativeSpeed >= 0) return;
  const pinnedContact = a.pinned || b.pinned || dampedContacts;
  const restitution = !pinnedContact && relativeSpeed < -35 ? physics.restitution : 0;
  const impulse = -(1 + restitution) * relativeSpeed / inverseSum;
  a.vx -= nx * impulse * inverseA;
  a.vy -= ny * impulse * inverseA;
  b.vx += nx * impulse * inverseB;
  b.vy += ny * impulse * inverseB;
}

function computeFloatScale(bounds) {
  if (!bounds) return 1;
  const width = bounds.right - bounds.left;
  return width >= 680 ? 1 : Math.min(1, Math.max(0.58, width / 600));
}

export function createSimulation(anchors, initialBounds, { floating = true } = {}) {
  const bodies = anchors.map(makeBody);
  let bounds = initialBounds;
  let floatScale = computeFloatScale(initialBounds);
  let time = 0;
  let remainder = 0;
  let paused = false;

  function hasPinnedBody() {
    return bodies.some((b) => b.pinned);
  }

  function solveContacts() {
    const pinnedActive = hasPinnedBody();
    const gap = pinnedActive ? 4 : physics.gap;
    for (let pass = 0; pass < physics.iterations; pass++) {
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          resolveCollision(bodies[i], bodies[j], { gap, dampedContacts: pinnedActive });
        }
      }
      for (const body of bodies) constrain(body, bounds);
    }
  }

  function step(drag, options = {}) {
    const floatEnabled = options.floating ?? floating;
    const pinnedBody = bodies.find((b) => b.pinned);
    time += physics.step;
    for (const body of bodies) {
      if (body.pinned) {
        body.vx = 0;
        body.vy = 0;
        constrain(body, bounds);
        continue;
      }
      const held = drag?.body === body;
      const amplitude = floatEnabled && !pinnedBody ? body.float * floatScale : 0;
      const phase = time * body.frequency + body.phase;
      const targetX = held ? drag.x : body.anchorX + amplitude * Math.sin(phase);
      const targetY = held ? drag.y : body.anchorY + amplitude * Math.sin(phase * .79 + body.phase) * .7;

      // While a bubble is expanded (pinned), neighboring bubbles move only as pushed by collision contacts
      // and damp smoothly to rest without anchor forces fighting the expanded geometry.
      const spring = held ? physics.dragSpring : pinnedBody ? 0 : body.anchorStrength;
      const dampingRate = held ? physics.dragDamping : pinnedBody ? physics.expandDamping : physics.damping;
      const decay = Math.exp(-dampingRate * physics.step);
      let ax = (targetX - body.x) * spring;
      let ay = (targetY - body.y) * spring;

      // Tangential glide around heavy Profile so returning category bubbles never jam dead-center behind it.
      if (!held && !pinnedBody && body.id !== 'about') {
        const profile = bodies[0];
        if (profile && profile.id === 'about') {
          const rx = body.x - profile.x;
          const ry = body.y - profile.y;
          const rDist = Math.hypot(rx, ry);
          const contactDist = profile.radius + body.radius + physics.gap + 22;
          if (rDist > 1e-4 && rDist < contactDist) {
            const nx = rx / rDist;
            const ny = ry / rDist;
            const toTargetX = targetX - body.x;
            const toTargetY = targetY - body.y;
            const radialDot = toTargetX * nx + toTargetY * ny;
            if (radialDot < -10) {
              // Anchor lies across Profile; add gentle tangential steering around the shorter side.
              const cross = nx * toTargetY - ny * toTargetX;
              const sign = cross >= 0 ? 1 : -1;
              const tx = -ny * sign;
              const ty = nx * sign;
              const steer = Math.min(7200, Math.max(1600, -radialDot * 22));
              ax += tx * steer;
              ay += ty * steer;
            }
          }
        }
      }

      body.vx = (body.vx + ax * physics.step) * decay;
      body.vy = (body.vy + ay * physics.step) * decay;
      const speedCap = held ? physics.dragSpeed : pinnedBody ? 360 : physics.speed;
      limitSpeed(body, speedCap);
      body.x += body.vx * physics.step;
      body.y += body.vy * physics.step;
    }
    solveContacts();
    for (const body of bodies) {
      if (body.pinned) {
        body.vx = 0;
        body.vy = 0;
      } else {
        const speedCap = drag?.body === body ? physics.dragSpeed : pinnedBody ? 360 : physics.speed;
        limitSpeed(body, speedCap);
      }
    }
  }

  return {
    bodies,
    getBounds() {
      return bounds;
    },
    advance(elapsed, drag, options) {
      if (paused || !Number.isFinite(elapsed) || elapsed <= 0) return 0;
      remainder += Math.min(elapsed, physics.maxFrame);
      let steps = 0;
      while (remainder >= physics.step && steps < 8) {
        step(drag, options);
        remainder -= physics.step;
        steps++;
      }
      return steps;
    },
    solveNow() {
      solveContacts();
    },
    setPaused(value) {
      // Keep substep time across consecutive running frames on fast displays.
      if (paused === value) return;
      paused = value;
      remainder = 0;
    },
    resize(nextAnchors, nextBounds, { preserveOffsets = false } = {}) {
      bounds = nextBounds;
      floatScale = computeFloatScale(nextBounds);
      nextAnchors.forEach(({ x, y, radius }, i) => {
        const body = bodies[i];
        const dx = preserveOffsets ? body.x - body.anchorX : 0;
        const dy = preserveOffsets ? body.y - body.anchorY : 0;
        if (!preserveOffsets && !body.pinned) body.vx = body.vy = 0;
        body.anchorX = x;
        body.anchorY = y;
        body.baseRadius = radius;
        if (!body.pinned) {
          body.x = x + dx;
          body.y = y + dy;
          body.radius = radius;
        } else {
          const clamped = clampCenterToBounds(body.x, body.y, body.radius, bounds);
          body.x = clamped.x;
          body.y = clamped.y;
        }
      });
      solveContacts();
    }
  };
}
