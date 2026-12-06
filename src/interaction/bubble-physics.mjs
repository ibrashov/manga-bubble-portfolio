import { clampCenterToBounds, createSimulation } from './bubble-simulation.mjs?v=1.0.3';
import { bindBubbleDrag } from './bubble-drag.mjs?v=1.0.3';

const pauseKey = 'manga-bubble-motion-paused';

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function mountBubblePhysics(layout, triggers, { onContentReveal, onTransitionComplete } = {}) {
  const scene = layout.closest('.manga-scene');
  const hub = layout.querySelector('.bubble-hub');
  const control = layout.querySelector('[data-motion-control]');
  const finePointer = matchMedia('(any-pointer: fine)');
  const coarsePointer = matchMedia('(any-pointer: coarse)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const layers = triggers.map((button) => button.parentElement);
  const indexById = new Map(triggers.map((button, i) => [button.dataset.bubble, i]));

  let simulation;
  let bounds;
  let spatialLayout = false;
  let sceneCapacityOk = false;
  let frame = null;
  let frameCount = 0;
  let previousTime;
  let userPaused = false;
  let keyboardFocus = false;

  function restorePausePreference() {
    try {
      userPaused = sessionStorage.getItem(pauseKey) === 'true';
    } catch {
      // Keep the page's preference if storage is unavailable.
    }
  }
  restorePausePreference();

  // Active expansion/collapse state for spatial layouts (desktop & tablet).
  let activeState = null;
  // Collapsing bodies returning smoothly to baseRadius when switching or closing.
  const collapsingMap = new Map();
  let settleRemaining = 0;

  function isMotionSupported() {
    return Boolean(spatialLayout && sceneCapacityOk && !reduced.matches);
  }

  function canDrag() {
    return Boolean(
      simulation
      && spatialLayout
      && sceneCapacityOk
      && !reduced.matches
      && !activeState
      && !document.hidden
    );
  }

  const drag = bindBubbleDrag(
    layout,
    scene,
    (button) => {
      const idx = triggers.indexOf(button);
      const body = simulation?.bodies[idx];
      if (!body || body.pinned || collapsingMap.has(body.id)) return undefined;
      return body;
    },
    canDrag,
    () => {
      settleRemaining = Math.max(settleRemaining, 1.5);
      ensureLoop();
    }
  );

  function computeBounds(sceneBounds) {
    if (sceneBounds.width < 680) {
      const topMargin = !control.hidden ? 56 : 10;
      return {
        left: 6,
        top: topMargin,
        right: Math.max(80, sceneBounds.width - 6),
        bottom: Math.max(120, sceneBounds.height - 10)
      };
    }
    const topMargin = !control.hidden ? 58 : 14;
    return {
      left: 12,
      top: topMargin,
      right: Math.max(80, sceneBounds.width - 12),
      bottom: Math.max(120, sceneBounds.height - 12)
    };
  }

  function computeExpandedRadius(sectionId, baseRadius, currentBounds) {
    const availW = currentBounds.right - currentBounds.left;
    const availH = currentBounds.bottom - currentBounds.top;
    const isProjects = sectionId === 'projects';
    const isAbout = sectionId === 'about';
    const isContact = sectionId === 'contact';
    if (availW < 450) {
      const maxSceneDiameter = Math.min(availW - 12, availH - 16);
      const desired = isProjects ? 368 : isAbout ? 360 : isContact ? 310 : 336;
      const diameter = Math.max(240, Math.min(desired, maxSceneDiameter));
      return diameter / 2;
    }
    const maxSceneDiameter = Math.min(availW - 8, availH - 8);
    const minDiameter = isProjects ? 445 : isContact ? 355 : 385;
    const maxDiameter = isAbout ? 540 : isProjects ? 530 : 480;
    const desired = Math.max(minDiameter, Math.min(baseRadius * 4, maxDiameter));
    const diameter = Math.max(260, Math.min(desired, maxSceneDiameter));
    return diameter / 2;
  }

  function computeTargetCenter(body, targetRadius, currentBounds) {
    let tx = body.x;
    let ty = body.y;
    if (!control.hidden) {
      const sceneRect = scene.getBoundingClientRect();
      const ctrlRect = control.getBoundingClientRect();
      const ctrlLeft = ctrlRect.left - sceneRect.left - 8;
      const ctrlBottom = ctrlRect.bottom - sceneRect.top + 8;
      if (tx + targetRadius > ctrlLeft && ty - targetRadius < ctrlBottom) {
        if (ctrlLeft - targetRadius >= currentBounds.left + targetRadius) {
          tx = Math.min(tx, ctrlLeft - targetRadius);
        } else {
          ty = Math.max(ty, ctrlBottom + targetRadius);
        }
      }
    }
    return clampCenterToBounds(tx, ty, targetRadius, currentBounds);
  }

  function paint() {
    if (!simulation) return;
    simulation.bodies.forEach((body, index) => {
      const layer = layers[index];
      layer.style.translate = (body.x - body.anchorX).toFixed(2) + 'px '
        + (body.y - body.anchorY).toFixed(2) + 'px';
      const isExpandedOrCollapsing = (activeState && activeState.id === body.id) || collapsingMap.has(body.id);
      if (isExpandedOrCollapsing) {
        layer.style.width = (body.radius * 2).toFixed(2) + 'px';
        layer.style.height = (body.radius * 2).toFixed(2) + 'px';
      } else {
        layer.style.removeProperty('width');
        layer.style.removeProperty('height');
      }
    });
  }

  function clearSpatialInlineStyles() {
    layers.forEach((layer) => {
      layer.style.removeProperty('translate');
      layer.style.removeProperty('width');
      layer.style.removeProperty('height');
    });
  }

  function updateTransitions(dt) {
    let changed = false;
    const finishedCallbacks = [];

    if (activeState && activeState.phase === 'expanding') {
      const wasBeforeReveal = activeState.elapsed < activeState.duration / 2;
      activeState.elapsed += dt;
      const progress = Math.min(1, activeState.elapsed / activeState.duration);
      // Size and center travel together so the boundary does not abruptly push the bubble inward.
      const eased = progress * progress * (3 - 2 * progress);
      const body = activeState.body;
      body.radius = activeState.startRadius + (activeState.targetRadius - activeState.startRadius) * eased;
      const cx = activeState.startX + (activeState.targetX - activeState.startX) * eased;
      const cy = activeState.startY + (activeState.targetY - activeState.startY) * eased;
      const clamped = clampCenterToBounds(cx, cy, body.radius, bounds);
      body.x = clamped.x;
      body.y = clamped.y;
      body.vx = 0;
      body.vy = 0;
      body.pinned = true;
      changed = true;
      if (wasBeforeReveal && progress >= .5) onContentReveal?.(activeState.token);
      if (progress >= 1) {
        body.radius = activeState.targetRadius;
        const finalPos = clampCenterToBounds(activeState.targetX, activeState.targetY, body.radius, bounds);
        body.x = finalPos.x;
        body.y = finalPos.y;
        activeState.phase = 'open';
        settleRemaining = 0.65;
        finishedCallbacks.push({ type: 'open', id: activeState.id, token: activeState.token });
      }
    }

    for (const [id, entry] of [...collapsingMap.entries()]) {
      entry.elapsed += dt;
      const progress = Math.min(1, entry.elapsed / entry.duration);
      const ease = easeInOutCubic(progress);
      const body = entry.body;
      body.pinned = false;
      body.radius = entry.startRadius + (body.baseRadius - entry.startRadius) * ease;
      changed = true;
      if (progress >= 1) {
        body.radius = body.baseRadius;
        collapsingMap.delete(id);
        settleRemaining = Math.max(settleRemaining, 1.1);
        finishedCallbacks.push({ type: 'close', id, token: entry.token, viaKeyboard: entry.viaKeyboard });
      }
    }

    if (settleRemaining > 0) {
      settleRemaining = Math.max(0, settleRemaining - dt);
      changed = true;
    }

    return { changed, finishedCallbacks };
  }

  function isAutonomousRunning() {
    return Boolean(
      simulation
      && isMotionSupported()
      && !userPaused
      && !keyboardFocus
      && !document.hidden
      && !activeState
    );
  }

  function needsAnimationFrame() {
    if (!simulation || document.hidden) return false;
    if (isAutonomousRunning()) return true;
    if (drag.target()) return true;
    if (activeState && activeState.phase === 'expanding') return true;
    if (collapsingMap.size > 0) return true;
    if (settleRemaining > 0) return true;
    return false;
  }

  function tick(now) {
    frame = null;
    if (!simulation) return;
    frameCount++;
    const rawElapsed = previousTime === undefined ? 1 / 60 : (now - previousTime) / 1000;
    const elapsed = Math.min(Math.max(rawElapsed, 0), 1 / 15);
    previousTime = now;

    const { changed, finishedCallbacks } = updateTransitions(elapsed);

    const target = drag.target();
    let boundedTarget;
    if (target && bounds) {
      const r = target.body.radius;
      boundedTarget = {
        body: target.body,
        x: Math.max(bounds.left + r, Math.min(bounds.right - r, target.x)),
        y: Math.max(bounds.top + r, Math.min(bounds.bottom - r, target.y))
      };
    }

    const autonomous = isAutonomousRunning();
    const shouldStep = autonomous || changed || collapsingMap.size > 0 || settleRemaining > 0 || Boolean(boundedTarget);
    if (shouldStep) {
      simulation.setPaused(false);
      const stepped = simulation.advance(elapsed > 0 ? elapsed : 1 / 120, boundedTarget, {
        floating: autonomous
      });
      if (stepped || changed) paint();
    }

    for (const item of finishedCallbacks) {
      onTransitionComplete?.(item);
    }

    if (needsAnimationFrame()) {
      // Completing a preview can restore focus and already queue the next frame.
      ensureLoop();
    } else {
      previousTime = undefined;
      simulation.setPaused(true);
    }
  }

  function ensureLoop() {
    if (frame === null && simulation && !document.hidden) {
      simulation.setPaused(false);
      frame = requestAnimationFrame(tick);
    }
  }

  function stop() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    previousTime = undefined;
    simulation?.setPaused(true);
    drag.cancel();
  }

  function sync() {
    const supported = isMotionSupported();
    control.hidden = !supported;
    const labelText = userPaused ? control.dataset.resume : control.dataset.pause;
    const labelEl = control.querySelector('.motion-label');
    if (labelEl) labelEl.textContent = labelText;
    else control.textContent = labelText;
    control.setAttribute('aria-label', labelText);
    control.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
    const autonomous = isAutonomousRunning();
    layout.dataset.motion = autonomous
      ? 'running'
      : !supported
        ? 'static'
        : 'paused';
    layout.dataset.draggable = canDrag() ? 'true' : 'false';

    if (!needsAnimationFrame()) {
      stop();
    } else if (frame === null) {
      simulation?.setPaused(false);
      frame = requestAnimationFrame(tick);
    }
  }

  function measureBaseAnchors(sceneBounds) {
    // Temporarily clear inline translates/widths so we measure true CSS anchor geometry.
    const saved = layers.map((layer) => ({
      translate: layer.style.translate,
      width: layer.style.width,
      height: layer.style.height
    }));
    clearSpatialInlineStyles();
    const anchors = triggers.map((button, idx) => {
      const layerRect = layers[idx].getBoundingClientRect();
      return {
        id: button.dataset.bubble,
        x: layerRect.left - sceneBounds.left + layerRect.width / 2,
        y: layerRect.top - sceneBounds.top + layerRect.height / 2,
        radius: layerRect.width / 2
      };
    });
    layers.forEach((layer, idx) => {
      if (saved[idx].translate) layer.style.translate = saved[idx].translate;
      if (saved[idx].width) layer.style.width = saved[idx].width;
      if (saved[idx].height) layer.style.height = saved[idx].height;
    });
    return anchors;
  }

  function refresh() {
    const sceneBounds = scene.getBoundingClientRect();
    const anchors = measureBaseAnchors(sceneBounds);
    const cssReady = anchors.every((a) => a.radius >= 24 && a.radius < sceneBounds.width * 0.48);
    spatialLayout = Boolean(cssReady && sceneBounds.width >= 260 && sceneBounds.height >= 260);
    if (!spatialLayout) {
      sceneCapacityOk = false;
      control.hidden = true;
      stop();
      activeState = null;
      collapsingMap.clear();
      settleRemaining = 0;
      simulation = undefined;
      clearSpatialInlineStyles();
      layout.dataset.sceneMode = 'flow';
      sync();
      return;
    }

    layout.dataset.sceneMode = 'spatial';
    sceneCapacityOk = sceneBounds.width >= 280 && sceneBounds.height >= 300;
    control.hidden = !isMotionSupported();
    bounds = computeBounds(sceneBounds);

    if (simulation) {
      simulation.resize(anchors, bounds, { preserveOffsets: true });
      if (activeState) {
        const body = activeState.body;
        const nextRadius = computeExpandedRadius(activeState.id, body.baseRadius, bounds);
        activeState.targetRadius = nextRadius;
        if (activeState.phase === 'open') {
          body.radius = nextRadius;
        }
        const nextCenter = computeTargetCenter(body, activeState.targetRadius, bounds);
        activeState.targetX = nextCenter.x;
        activeState.targetY = nextCenter.y;
        if (activeState.phase === 'open') {
          body.x = nextCenter.x;
          body.y = nextCenter.y;
        }
        body.pinned = true;
        simulation.solveNow();
        settleRemaining = Math.max(settleRemaining, 0.35);
      }
    } else {
      simulation = createSimulation(anchors, bounds, { floating: isMotionSupported() });
      simulation.resize(anchors, bounds);
      if (layout.dataset.expanded) {
        const expId = layout.dataset.expanded;
        const idx = indexById.get(expId);
        if (idx !== undefined) {
          const body = simulation.bodies[idx];
          const targetRadius = computeExpandedRadius(expId, body.baseRadius, bounds);
          const targetCenter = computeTargetCenter(body, targetRadius, bounds);
          body.radius = targetRadius;
          body.x = targetCenter.x;
          body.y = targetCenter.y;
          body.pinned = true;
          activeState = {
            id: expId,
            body,
            phase: 'open',
            startX: targetCenter.x,
            startY: targetCenter.y,
            targetX: targetCenter.x,
            targetY: targetCenter.y,
            startRadius: targetRadius,
            targetRadius,
            elapsed: 1,
            duration: 1,
            token: 0
          };
          simulation.solveNow();
        }
      }
    }

    paint();
    sync();
  }

  function expandBubble(sectionId, token) {
    if (!spatialLayout || !simulation) {
      return { spatial: false, immediate: true };
    }
    drag.cancel();

    // If another bubble was expanded, move it into collapsingMap from its current interpolated state.
    if (activeState && activeState.id !== sectionId) {
      const prev = activeState;
      prev.body.pinned = false;
      if (reduced.matches) {
        prev.body.radius = prev.body.baseRadius;
        collapsingMap.delete(prev.id);
      } else {
        collapsingMap.set(prev.id, {
          body: prev.body,
          startRadius: prev.body.radius,
          elapsed: 0,
          duration: 0.42,
          token: 0
        });
      }
      activeState = null;
    }

    collapsingMap.delete(sectionId);
    const idx = indexById.get(sectionId);
    const body = simulation.bodies[idx];
    if (!body) return { spatial: false, immediate: true };

    body.vx = 0;
    body.vy = 0;
    body.pinned = true;

    const targetRadius = computeExpandedRadius(sectionId, body.baseRadius, bounds);
    const targetCenter = computeTargetCenter(body, targetRadius, bounds);

    if (reduced.matches) {
      body.radius = targetRadius;
      body.x = targetCenter.x;
      body.y = targetCenter.y;
      activeState = {
        id: sectionId,
        body,
        phase: 'open',
        startX: targetCenter.x,
        startY: targetCenter.y,
        targetX: targetCenter.x,
        targetY: targetCenter.y,
        startRadius: targetRadius,
        targetRadius,
        elapsed: 1,
        duration: 1,
        token
      };
      // Settle neighboring bubbles immediately without animated drift.
      for (let i = 0; i < 60; i++) {
        simulation.setPaused(false);
        simulation.advance(1 / 120, undefined, { floating: false });
      }
      simulation.solveNow();
      paint();
      sync();
      return { spatial: true, immediate: true, targetDiameter: targetRadius * 2 };
    }

    activeState = {
      id: sectionId,
      body,
      phase: 'expanding',
      startX: body.x,
      startY: body.y,
      targetX: targetCenter.x,
      targetY: targetCenter.y,
      startRadius: body.radius,
      targetRadius,
      elapsed: 0,
      duration: 0.54,
      token
    };
    settleRemaining = Math.max(settleRemaining, 0.8);
    paint();
    sync();
    return { spatial: true, immediate: false, targetDiameter: targetRadius * 2 };
  }

  function collapseBubble(sectionId, token, { viaKeyboard = false } = {}) {
    if (!spatialLayout || !simulation) {
      activeState = null;
      collapsingMap.clear();
      return { spatial: false, immediate: true };
    }

    const idx = indexById.get(sectionId);
    const body = idx !== undefined ? simulation.bodies[idx] : activeState?.body;
    if (activeState && (!sectionId || activeState.id === sectionId)) {
      activeState = null;
    }
    if (!body) {
      sync();
      return { spatial: true, immediate: true };
    }

    body.pinned = false;
    body.vx = 0;
    body.vy = 0;

    if (reduced.matches) {
      collapsingMap.delete(body.id);
      body.radius = body.baseRadius;
      // Gently resolve overlaps without resetting displaced positions to anchors abruptly, or settle if static.
      simulation.solveNow();
      paint();
      sync();
      return { spatial: true, immediate: true };
    }

    collapsingMap.set(body.id, {
      body,
      startRadius: body.radius,
      elapsed: 0,
      duration: 0.42,
      token,
      viaKeyboard
    });
    settleRemaining = Math.max(settleRemaining, 1.2);
    paint();
    sync();
    return { spatial: true, immediate: false };
  }

  // Track whether focus came from keyboard modality vs pointer modality
  let lastPointerDownTime = 0;
  let pointerRestoredTarget = null;

  control.addEventListener('click', () => {
    userPaused = !userPaused;
    try {
      sessionStorage.setItem(pauseKey, String(userPaused));
    } catch {
      // Pausing still works on this page if storage is unavailable.
    }
    sync();
  });
  document.addEventListener('pointerdown', (event) => {
    lastPointerDownTime = performance.now();
    pointerRestoredTarget = null;
    if (keyboardFocus) {
      keyboardFocus = false;
      sync();
    }
    // Ensure animation loop runs during manual drag & release inertia even if autonomous float is paused
    if (event.isPrimary && (event.pointerType === 'touch' || event.button === 0) && canDrag() && event.target.closest('button[data-bubble]')) {
      queueMicrotask(() => {
        if (drag.target()) {
          settleRemaining = Math.max(settleRemaining, 1.5);
          ensureLoop();
        }
      });
    }
  }, true);
  document.addEventListener('pointermove', () => {
    if (drag.target()) {
      settleRemaining = Math.max(settleRemaining, 1.5);
      ensureLoop();
    }
  }, true);
  document.addEventListener('pointerup', () => {
    if (drag.target()) {
      settleRemaining = Math.max(settleRemaining, 1.6);
      ensureLoop();
    }
  }, true);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Tab' || event.key.startsWith('Arrow')) {
      lastPointerDownTime = 0;
      pointerRestoredTarget = null;
    }
  }, true);
  layout.addEventListener('focusin', (event) => {
    if (event.target.dataset?.focusRestore === 'pointer') {
      pointerRestoredTarget = event.target;
      keyboardFocus = false;
    } else if (event.target.dataset?.focusRestore === 'keyboard') {
      pointerRestoredTarget = null;
      keyboardFocus = true;
    } else {
      pointerRestoredTarget = null;
      const recentPointer = performance.now() - lastPointerDownTime < 350;
      keyboardFocus = !recentPointer && triggers.includes(event.target) && event.target.matches(':focus-visible');
    }
    sync();
  });
  layout.addEventListener('focusout', () => {
    queueMicrotask(() => {
      const activeEl = document.activeElement;
      if (activeEl && activeEl === pointerRestoredTarget) {
        keyboardFocus = false;
      } else {
        keyboardFocus = triggers.includes(activeEl) && activeEl.matches(':focus-visible');
      }
      sync();
    });
  });
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('blur', drag.cancel);
  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      // The history entry can retain a focus lock from the previous visit.
      keyboardFocus = false;
      restorePausePreference();
    }
    refresh();
  });
  window.addEventListener('load', refresh);
  finePointer.addEventListener('change', refresh);
  coarsePointer.addEventListener('change', refresh);
  reduced.addEventListener('change', refresh);
  const observer = new ResizeObserver(refresh);
  observer.observe(scene);
  if (hub) observer.observe(hub);
  window.visualViewport?.addEventListener('resize', refresh);
  refresh();

  function getDiagnostics() {
    const sceneRect = scene.getBoundingClientRect();
    const suspensionReasons = [];
    if (!spatialLayout) suspensionReasons.push('viewport-narrow');
    else if (!sceneCapacityOk) suspensionReasons.push('scene-capacity-insufficient');
    if (reduced.matches) suspensionReasons.push('reduced-motion');
    if (userPaused) suspensionReasons.push('user-paused');
    if (keyboardFocus) suspensionReasons.push('keyboard-focus');
    if (activeState) suspensionReasons.push('expanded-preview');
    if (document.hidden) suspensionReasons.push('document-hidden');
    return {
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight,
        devicePixelRatio: window.devicePixelRatio
      },
      scene: {
        width: Math.round(sceneRect.width),
        height: Math.round(sceneRect.height),
        top: Math.round(sceneRect.top),
        bottom: Math.round(sceneRect.bottom)
      },
      layoutMode: layout.dataset.sceneMode || 'unknown',
      spatialLayout,
      sceneCapacityOk,
      physicsSupported: spatialLayout && sceneCapacityOk,
      physicsInitialized: Boolean(simulation),
      autonomousMotionEligible: isMotionSupported(),
      continuousMotionRunning: isAutonomousRunning(),
      pointerDraggingEnabled: canDrag(),
      mouseDraggingEligible: canDrag() && finePointer.matches,
      touchDraggingEligible: canDrag() && (coarsePointer.matches || navigator.maxTouchPoints > 0),
      motionAttr: layout.dataset.motion,
      userPaused,
      reducedMotion: reduced.matches,
      pointerCapabilities: {
        fine: finePointer.matches,
        coarse: coarsePointer.matches,
        desktopMotion: isMotionSupported(),
        mobileMotion: isMotionSupported()
      },
      pointerState: drag.getState(),
      expandedBubble: layout.dataset.expanded || null,
      animationState: {
        activePhase: activeState?.phase || null,
        collapsing: [...collapsingMap.keys()],
        settleRemaining: Number(settleRemaining.toFixed(2))
      },
      keyboardFocusLock: keyboardFocus,
      pageVisibility: document.visibilityState,
      suspensionReasons,
      bodyCount: simulation?.bodies.length ?? 0,
      recentFrameCount: frameCount,
      bodies: (simulation?.bodies ?? []).map((b) => ({
        id: b.id,
        x: Number(b.x.toFixed(2)),
        y: Number(b.y.toFixed(2)),
        vx: Number(b.vx.toFixed(2)),
        vy: Number(b.vy.toFixed(2)),
        radius: Number(b.radius.toFixed(2)),
        pinned: b.pinned
      }))
    };
  }

  return {
    expandBubble,
    collapseBubble,
    isSpatial: () => spatialLayout,
    getSimulation: () => simulation,
    getDiagnostics
  };
}
