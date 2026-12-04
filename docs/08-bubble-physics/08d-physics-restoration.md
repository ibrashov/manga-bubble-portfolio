# Step 08D — Live Physics Restoration and Outside-Click Dismissal

## Owner feedback addressed

After Step 08C, the owner confirmed that the collapse ghost bubble was eliminated, in-place expansion worked as intended, and direct bubble switching worked, but reported:

1. **Autonomous floating remained static** in the owner's browser session.
2. **Holding and dragging bubbles remained unavailable** (only clicking to expand worked).
3. **New feature requested**: Clicking empty space outside an expanded bubble should close it, while clicking another bubble must still switch directly in one click.

## Root causes identified

1. **Duplicate `4210` HTTP servers & browser cache ambiguity**: Two separate `python.exe -m http.server 4210` processes were bound simultaneously on `127.0.0.1:4210` (an earlier `15:17` process and a later `15:43` process) without `Cache-Control: no-store`, allowing stale cached scripts or inconsistent responses in an existing browser tab.
2. **Tight coupling between autonomous animation and pointer dragging**: `bindBubbleDrag` previously checked `() => layout.dataset.motion === 'running'`, coupling manual pointer dragging to autonomous floating. Any temporary suspension of autonomous floating (such as `userPaused`, `keyboardFocus`, or zoomed spatial widths between `46rem` and `62rem`) also disabled manual dragging.
3. **Paused-mode `requestAnimationFrame` wakeup**: When autonomous floating was paused (`userPaused = true`), dragging or releasing a bubble needed `ensureLoop()` on `pointerdown`/`pointermove`/`pointerup` so manual dragging, collisions, and release inertia still animate smoothly.

## Implementation changes

- **[src/interaction/bubble-physics.mjs](../../src/interaction/bubble-physics.mjs)**:
  - Separated `canDrag()` (`simulation && spatialScene.matches && finePointer.matches && !reduced.matches && !activeState && !document.hidden`) from `isAutonomousRunning()`.
  - Added `layout.dataset.draggable = canDrag() ? 'true' : 'false'` and `ensureLoop()` on `pointerdown`/`pointermove`/`pointerup` so manual dragging and release inertia run even when autonomous floating is paused.
  - Added `getDiagnostics()` (exposed via `window.__bubbleDiagnostics()` and `?debug=physics`) and `frameCount` tracking.
  - Switched `pageshow` listener to `refresh` for clean bfcache/navigation recovery.
- **[src/interaction/bubble-preview.mjs](../../src/interaction/bubble-preview.mjs)**:
  - Added outside-click dismissal using `outsidePress` (`pointerdown` + `click` target classification and `< 7 px` movement check + empty text-selection check):
    - Clicking empty scene background (sky, campus, mountains, sakura, space between bubbles) closes the expanded bubble with the seamless collapse animation.
    - Clicking inside `.bubble-preview`, on any `button[data-bubble]`, on `[data-motion-control]`, or dragging/selecting text never triggers outside-click dismissal.
    - Clicking another collapsed bubble directly closes the previous bubble and expands the newly selected bubble in one click.
- **[src/styles/bubble-motion.css](../../src/styles/bubble-motion.css)**:
  - Applied `cursor: grab; user-select: none; touch-action: none;` to `[data-draggable="true"] .bubble` as well as `[data-motion="running"] .bubble`.
