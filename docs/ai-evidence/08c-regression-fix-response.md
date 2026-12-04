# Step 08C — Regression fix response (Antigravity)

Implemented by Antigravity on 2026-12-04.

## Root causes and fixes

1. **Dragging regression**: `desktopMotion` in `src/interaction/bubble-physics.mjs` required `(min-width: 68rem) and (min-height: 42rem)` (`1088 × 672px`), disabling physics/dragging on standard `1280 × 720`, `1366 × 768`, and `1080p @ 150%` DPI laptop viewports (`~630px` inner height) even though `site.css` rendered the desktop spatial layout at `62.01rem`. Aligned `desktopMotion` to `(min-width: 62.01rem) and (min-height: 30rem) and (any-pointer: fine)` and preserved pointer-close focus modality so pointer-initiated close never pauses dragging.
2. **Ghost bubble during collapse**: `close()` in `src/interaction/bubble-preview.mjs` previously set `trigger.hidden = false` immediately while `#bubble-preview` remained mounted and visible inside the same `<li>` for `420 ms`, stacking two full-size circles vertically inside `<li>` and pushing the fading `#bubble-preview` over the footer. Kept `trigger.hidden = true` throughout spatial collapse so `<li>` renders only one continuous circle, and atomically hid `#bubble-preview` and restored `trigger.hidden = false` in `finishClose()`.

## Verification

- `npm.cmd run build`, `git diff --check`, 12/12 unit tests (`tests/bubble-simulation.test.mjs`), Step 08C regression suite (`tests/browser-08c.test.mjs`, including 55 mixed interaction cycles and intermediate collapse frame checks), Step 07/08B regression suite (`tests/browser-08b.test.mjs`), and visible non-headless Edge manual scenario all passed with zero console or network errors.
- Saved [08c-regression-fixes.md](../08-bubble-physics/08c-regression-fixes.md), [08c-verification.md](../08-bubble-physics/08c-verification.md), screenshots in `docs/08-bubble-physics/screenshots/08c/`, and [08c-regression-demo.mp4](../08-bubble-physics/08c-regression-demo.mp4).
