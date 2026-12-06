# Touch Interaction & Gesture Disambiguation (Step 14B)

## Separated eligibility flags (`bubble-physics.mjs`)

- **`spatialLayout`:** Measured directly from actual rendered CSS radii (`>= 24px`) and scene dimensions (`>= 260 × 260`).
- **`sceneCapacityOk`:** `sceneBounds.width >= 280 && sceneBounds.height >= 300`.
- **`autonomousMotionEligible`:** `spatialLayout && sceneCapacityOk && !reducedMotion` — independent of `(any-pointer: fine)`.
- **`mouseDraggingEligible` / `touchDraggingEligible`:** Enabled when `simulation && spatialLayout && sceneCapacityOk && !reducedMotion && !activeState && !document.hidden`.
- **Amplitude scaling (`bubble-simulation.mjs`):** `floatScale = width >= 680 ? 1 : clamp(width / 600, 0.58, 1)` keeps desktop physics byte-identical while restraining mobile drift cleanly inside narrower gaps.

## Distinguishing tap, drag, scroll, pinch, and dismissal

1. **Ordinary page scrolling:** `touch-action: none` is applied **only** to `.bubble` buttons when `[data-motion="running"]` or `[data-draggable="true"]` — never to `body`, `.manga-scene`, `.bubble-hub`, or `.bubble-preview`. Swiping on the background, gaps, header, footer, or inside scrollable preview content scrolls natively.
2. **Short tap vs. deliberate touch drag (`bubble-drag.mjs`):** Touch uses a `9px` movement threshold (mouse/touchpad retains `7px`). Below `9px`, `pointerup` leaves `dragged === false` and triggers normal `click` to open the bubble. At `>= 9px`, `setPointerCapture` locks the drag, updates velocity for bounded inertia (`< 140ms` window), and suppresses the trailing `click`.
3. **Multi-touch & pinch safety:** `activeTouches` tracks active touch `pointerId`s. If a second finger touches the screen (`activeTouches.size > 1` or `!event.isPrimary`), any active single-finger drag cancels cleanly without inertia, and `outsidePress` in `bubble-preview.mjs` resets to `null` so pinching never dismisses an open preview.
4. **Scroll & cancel guards:** Any `scroll` during an unconfirmed press cancels drag intent; `pointercancel`, `blur`, and `pagehide` cleanly clear `data-dragging` and release pointer capture.
5. **Outside-tap vs. inside-tap dismissal (`bubble-preview.mjs`):** Dismisses only when `pointerdown` started outside `.bubble-preview` / interactive controls, pointer movement stayed `< 7px`, AND `window.scrollX`/`window.scrollY` moved `< 4px`.
