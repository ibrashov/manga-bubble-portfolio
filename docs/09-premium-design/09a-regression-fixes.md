# Step 09A — First-Load Physics and Laptop Touchpad Regression Fixes

## Owner-reported defects

During manual testing of the uncommitted Step 09 changes, the owner reported two critical regressions:

1. **Defect A — Physics unavailable before the first expansion**: After initially opening the website, bubbles could not be dragged until after opening a bubble preview.
2. **Defect B — Laptop touchpad dragging does not work**: Holding and moving bubbles with a laptop touchpad failed or dropped mid-gesture.

## Confirmed root causes

1. **First-load `pointerdown` `preventDefault()` blocking window/frame focus (`src/interaction/bubble-drag.mjs`)**:
   - `bubble-drag.mjs` previously called `event.preventDefault()` on `pointerdown`. Per the W3C Pointer Events specification, canceling `pointerdown` suppresses compatibility `mousedown` focus activation. When loading the page from the address bar, Reload button, DevTools, or a side-by-side window where `document.hasFocus()` was initially `false`, pressing a bubble did not focus the document cleanly, whereas clicking a bubble to open its preview explicitly called `heading.focus()`, focusing the document for subsequent drags.
2. **`lostpointercapture` unconditionally aborting active touchpad & window-activation drags (`src/interaction/bubble-drag.mjs`)**:
   - `layout.addEventListener('lostpointercapture', (e) => finish(e, true))` immediately aborted any active drag whenever Chromium dropped pointer capture during first-load window activation, touchpad palm-rejection checks, or multi-finger clickpad presses—even while `(event.buttons & 1) === 1` remained held and `document` `pointermove` continued delivering valid coordinates.
3. **Touchpad tap-to-drag / OS-consumed activation press & short `90 ms` release window (`src/interaction/bubble-drag.mjs`)**:
   - When an initial press was consumed by OS window activation (`WM_MOUSEACTIVATE`) or touchpad tap-twice-and-drag initiation, `pointermove` arrived over a bubble with `(event.buttons & 1) === 1` without a preceding `pointerdown` on the page, and was ignored. In addition, the `90 ms` velocity sample cutoff truncated natural laptop clickpad release pauses (`~100–130 ms`).
4. **Arbitrary `62.01rem` (`992px`) motion threshold & portrait aspect ratio on narrower desktop viewports (`src/interaction/bubble-physics.mjs`, `src/styles/site.css`)**:
   - On narrower desktop / split-screen browser windows (`736px–992px`, such as `900 × 700`, `960 × 800`, `980 × 850`, `992 × 768` where the header wraps into multiple rows), `.bubble-hub` used the spatial 2D layout, yet `desktopMotion` required `min-width: 62.01rem`, disabling autonomous floating (`floatMoved = 0.00`) and hiding the motion control on initial load. Simultaneously, `.bubble-hub` inherited portrait `aspect-ratio: 4 / 4.2` below `62.01rem`, causing vertical overflow (`~974px` tall at `960×800`) that competed with touchpad gestures.
5. **`.bubble-hub` observation & broken `Cache-Control` wrapper on port `4214`**:
   - `ResizeObserver` observed only `.manga-scene` (`min-height: calc(100svh - 68px)`) rather than `.bubble-hub`, and the Step 08D Python server one-liner set `end_headers` on a `functools.partial` callable rather than subclassing `SimpleHTTPRequestHandler`, resulting in `Cache-Control: null`.

## Why previous tests missed the problems

- Previous tests only verified narrow viewports down to `1024 × 600` (`> 992.16px`), missing `900 × 700`–`992 × 768` split-screen/multi-row-header desktop windows.
- Previous drag helpers dispatched idealized synthetic mouse sequences without testing mid-drag `lostpointercapture` while `buttons === 1`, `buttons === 1` `pointermove` initiation without prior `pointerdown`, or independent fresh page loads for each of the eight bubbles before any preview activation.

## Exact code changes

- **[src/interaction/bubble-drag.mjs](../../src/interaction/bubble-drag.mjs)**:
  - Removed `event.preventDefault()` from `pointerdown`; prevented native HTML5 drag and text selection via `dragstart` and `selectstart` listeners plus CSS `user-select: none`.
  - Removed the `lostpointercapture` abort so active drags continue smoothly via `document` `pointermove` as long as `(event.buttons & 1) === 1` holds, while finishing cleanly on `pointerup`, `pointercancel`, `blur`, or `pointermove` with `(event.buttons & 1) === 0`.
  - Added `buttons & 1` `pointermove` gesture initiation over `button[data-bubble]` (guarded by `!pressedOutsideBubble`) for touchpad tap-to-drag and OS window-activating presses, widened the release inertia sample window from `90 ms` to `140 ms`, and exposed `getState()` for diagnostics.
- **[src/interaction/bubble-physics.mjs](../../src/interaction/bubble-physics.mjs)**:
  - Replaced the `62.01rem` viewport gate with actual spatial scene capacity (`spatialScene.matches && sceneBounds.width >= 680 && sceneBounds.height >= 350`) + `finePointer.matches` + `!reduced.matches`.
  - Observed both `.manga-scene` and `.bubble-hub` in `ResizeObserver`, added `window.addEventListener('load', refresh)`, guarded `measureBaseAnchors()` against pre-CSS radii, and extended `window.__bubbleDiagnostics()` with `layoutMode`, `sceneCapacityOk`, and `pointerState`.
- **[src/styles/site.css](../../src/styles/site.css)**:
  - Added `user-select: none; -webkit-user-select: none; -webkit-user-drag: none;` on `.bubble`.
  - Applied the landscape `1200 / 690` height-clamped constellation to `@media (min-width: 46rem) and (min-aspect-ratio: 11 / 10)` so `900×700`–`992×768` desktop windows fit cleanly without vertical scroll overflow, while `768×1024` portrait tablets retain `4 / 4.2`.
