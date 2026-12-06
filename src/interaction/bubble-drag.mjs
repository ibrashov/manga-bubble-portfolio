import { limitSpeed, physics } from './bubble-simulation.mjs?v=1.0.3';

const mouseThreshold = 7;
const touchThreshold = 9;

export function bindBubbleDrag(layout, scene, bodyFor, canDrag, onActivity) {
  let gesture;
  let suppressedPointer;
  let suppressedType;
  let pressedOutsideBubble = false;
  const activeTouches = new Set();

  function startGesture(event, button, body) {
    const rect = scene.getBoundingClientRect();
    gesture = {
      body,
      button,
      pointerId: event.pointerId,
      pointerType: event.pointerType,
      startX: event.clientX,
      startY: event.clientY,
      offsetX: event.clientX - rect.left - body.x,
      offsetY: event.clientY - rect.top - body.y,
      x: body.x,
      y: body.y,
      vx: 0,
      vy: 0,
      lastTime: event.timeStamp,
      dragged: false
    };
    onActivity?.();
  }

  function finish(event, cancelled = false) {
    pressedOutsideBubble = false;
    if (!gesture || (event && event.pointerId !== undefined && event.pointerId !== gesture.pointerId)) return;
    const previous = gesture;
    gesture = undefined;
    if (!previous.dragged) return;
    suppressedPointer = previous.pointerId;
    suppressedType = previous.pointerType;
    const { body, button, pointerId } = previous;
    button.removeAttribute('data-dragging');
    try {
      if (button.hasPointerCapture(pointerId)) button.releasePointerCapture(pointerId);
    } catch {}
    const recent = !cancelled && event && event.timeStamp - previous.lastTime < 140;
    body.vx = recent ? body.vx * .6 + previous.vx * .4 : 0;
    body.vy = recent ? body.vy * .6 + previous.vy * .4 : 0;
    limitSpeed(body, physics.speed);
    onActivity?.();
  }

  // Prevent native HTML5 drag or text selection from hijacking bubble pointer drags,
  // without calling preventDefault() on pointerdown (which would block first-load window/frame focus).
  layout.addEventListener('dragstart', (event) => {
    if (event.target.closest('button[data-bubble]')) event.preventDefault();
  });
  document.addEventListener('selectstart', (event) => {
    if (gesture) event.preventDefault();
  });
  document.addEventListener('keydown', () => {
    suppressedPointer = undefined;
    suppressedType = undefined;
  }, true);
  window.addEventListener('scroll', () => {
    if (gesture && !gesture.dragged) finish(undefined, true);
  }, { passive: true });

  document.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch') {
      activeTouches.add(event.pointerId);
      if (activeTouches.size > 1 || !event.isPrimary) {
        // Multi-touch / pinch gesture: abort any single-finger drag cleanly.
        if (gesture) finish(undefined, true);
        return;
      }
    }
    if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;
    suppressedPointer = undefined;
    suppressedType = undefined;
    const button = event.target.closest?.('button[data-bubble]');
    if (!button || !layout.contains(button)) {
      pressedOutsideBubble = true;
      return;
    }
    pressedOutsideBubble = false;
    if (!canDrag()) return;
    if (gesture) finish(undefined, true);
    const body = bodyFor(button);
    if (!body) return;
    startGesture(event, button, body);
  }, true);

  document.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch' && activeTouches.size > 1) {
      if (gesture) finish(undefined, true);
      return;
    }
    if (!event.isPrimary) return;

    // Support touchpad tap-to-drag or OS-consumed window-activation press where pointermove
    // arrives with primary button held (buttons & 1) before any pointerdown was delivered to the page.
    if (!gesture) {
      if (event.pointerType !== 'touch' && !pressedOutsideBubble && (event.buttons & 1) === 1 && canDrag()) {
        const targetEl = event.target?.closest ? event.target : document.elementFromPoint(event.clientX, event.clientY);
        const button = targetEl?.closest?.('button[data-bubble]');
        if (button && layout.contains(button)) {
          const body = bodyFor(button);
          if (body) startGesture(event, button, body);
        }
      }
      return;
    }

    if (event.pointerId !== gesture.pointerId) return;

    // If a mouse/touchpad released its button without firing pointerup, finish cleanly instead of sticking.
    if (event.pointerType === 'mouse' && event.buttons !== undefined && (event.buttons & 1) === 0) {
      finish(event);
      return;
    }

    if (!gesture.dragged) {
      const moveThreshold = gesture.pointerType === 'touch' ? touchThreshold : mouseThreshold;
      if (Math.hypot(event.clientX - gesture.startX, event.clientY - gesture.startY) < moveThreshold) return;
      gesture.dragged = true;
      gesture.button.dataset.dragging = '';
      try {
        gesture.button.setPointerCapture(event.pointerId);
      } catch {}
    }

    const rect = scene.getBoundingClientRect();
    const x = event.clientX - rect.left - gesture.offsetX;
    const y = event.clientY - rect.top - gesture.offsetY;
    const dt = Math.max((event.timeStamp - gesture.lastTime) / 1000, .008);
    gesture.vx = gesture.vx * .45 + (x - gesture.x) / dt * .55;
    gesture.vy = gesture.vy * .45 + (y - gesture.y) / dt * .55;
    Object.assign(gesture, { x, y, lastTime: event.timeStamp });
    onActivity?.();
  });

  function onTouchEnd(event, cancelled = false) {
    if (event.pointerType === 'touch') activeTouches.delete(event.pointerId);
    finish(event, cancelled);
  }
  document.addEventListener('pointerup', (event) => onTouchEnd(event, false));
  document.addEventListener('pointercancel', (event) => onTouchEnd(event, true));
  // Note: do NOT abort mouse/touchpad drags on lostpointercapture while the primary button remains held,
  // because laptop touchpads and first-load window-focus transitions can drop capture mid-gesture while
  // document pointermove continues delivering accurate coordinates.

  layout.addEventListener('click', (event) => {
    const pointerDriven = event.detail > 0 || suppressedType === 'touch';
    if (pointerDriven && suppressedPointer !== undefined && (suppressedPointer === event.pointerId || event.pointerId === undefined || event.pointerId === -1)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      suppressedPointer = undefined;
      suppressedType = undefined;
    }
  }, true);

  return {
    target: () => gesture,
    cancel: () => {
      activeTouches.clear();
      finish(undefined, true);
    },
    getState: () => ({
      active: Boolean(gesture),
      dragged: Boolean(gesture?.dragged),
      bubbleId: gesture?.body?.id ?? null,
      pointerType: gesture?.pointerType ?? null
    })
  };
}
