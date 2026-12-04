import { limitSpeed, physics } from './bubble-simulation.mjs';

const threshold = 7;

export function bindBubbleDrag(layout, scene, bodyFor, canDrag) {
  let gesture;
  let suppressedPointer;

  function finish(event, cancelled = false) {
    if (!gesture || (event && event.pointerId !== gesture.pointerId)) return;
    const previous = gesture;
    gesture = undefined;
    if (!previous.dragged) return;
    suppressedPointer = previous.pointerId;
    const { body, button, pointerId } = previous;
    button.removeAttribute('data-dragging');
    if (button.hasPointerCapture(pointerId)) button.releasePointerCapture(pointerId);
    const recent = !cancelled && event.timeStamp - previous.lastTime < 90;
    body.vx = recent ? body.vx * .6 + previous.vx * .4 : 0;
    body.vy = recent ? body.vy * .6 + previous.vy * .4 : 0;
    limitSpeed(body, physics.speed);
  }

  layout.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressedPointer = undefined;
    const button = event.target.closest('button[data-bubble]');
    if (!button || event.pointerType === 'touch' || !canDrag() || gesture) return;
    const body = bodyFor(button);
    if (!body) return;
    // Keep the browser from starting native text selection or drag on this press.
    event.preventDefault();
    const rect = scene.getBoundingClientRect();
    gesture = {
      body, button, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY,
      offsetX: event.clientX - rect.left - body.x, offsetY: event.clientY - rect.top - body.y,
      x: body.x, y: body.y, vx: 0, vy: 0, lastTime: event.timeStamp, dragged: false
    };
  });
  document.addEventListener('pointermove', (event) => {
    if (!gesture || event.pointerId !== gesture.pointerId) return;
    if (!gesture.dragged) {
      if (Math.hypot(event.clientX - gesture.startX, event.clientY - gesture.startY) < threshold) return;
      gesture.dragged = true;
      gesture.button.dataset.dragging = '';
      // Capture real pointer gestures only. A cancelled pointer cannot be captured.
      try {
        gesture.button.setPointerCapture(event.pointerId);
      } catch (error) {
        if (error.name !== 'NotFoundError') throw error;
        finish(event, true);
        return;
      }
    }
    const rect = scene.getBoundingClientRect();
    const x = event.clientX - rect.left - gesture.offsetX;
    const y = event.clientY - rect.top - gesture.offsetY;
    const dt = Math.max((event.timeStamp - gesture.lastTime) / 1000, .008);
    gesture.vx = gesture.vx * .45 + (x - gesture.x) / dt * .55;
    gesture.vy = gesture.vy * .45 + (y - gesture.y) / dt * .55;
    Object.assign(gesture, { x, y, lastTime: event.timeStamp });
  });
  document.addEventListener('pointerup', (event) => finish(event));
  document.addEventListener('pointercancel', (event) => finish(event, true));
  layout.addEventListener('lostpointercapture', (event) => finish(event, true));
  layout.addEventListener('click', (event) => {
    if (event.detail > 0 && suppressedPointer === event.pointerId) {
      event.preventDefault();
      event.stopImmediatePropagation();
      suppressedPointer = undefined;
    }
  }, true);
  return { target: () => gesture, cancel: () => finish(undefined, true) };
}
