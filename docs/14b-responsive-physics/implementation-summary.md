# Step 14B Implementation Summary — Responsive Spatial Bubble Layout and Mobile Interactive Physics

- **Date:** December 6, 2026
- **Baseline protected:** `v1.0.0` (`b80af0714ffcc78a208a36309c00e6b646abfe7b`) remains untouched; deployed website at `https://anuar-portfolio.infinityfreeapp.com/` was not modified.

## What changed

1. **Replaced the static mobile two-column grid with a responsive spatial constellation ([site.css](../../src/styles/site.css)):**
   - Removed the narrow-screen flow grid (`grid-template-columns: repeat(2, 1fr)`) below `46rem`.
   - Adapted normalized `(x%, y%, size%)` anchor coordinates across portrait mobile (`< 36rem`, `10 / 18.2` aspect), intermediate portrait (`36rem–45.99rem`, `4 / 4.4` aspect), tablet (`46rem+`, `4 / 4.2` aspect), and desktop/landscape (`1200 / 690` aspect, unchanged).
   - Preserved the central dominant `Profile` bubble, prominent `Projects` bubble, and desktop-relative ordering of all six surrounding categories (`Skills`, `Achievements`, `Activities`, `Future Plans`, `Contact`, `Education`), plus container-query label scaling across EN, RU, and KK.
2. **Enabled mobile autonomous floating & touch dragging ([bubble-physics.mjs](../../src/interaction/bubble-physics.mjs), [bubble-drag.mjs](../../src/interaction/bubble-drag.mjs), [bubble-simulation.mjs](../../src/interaction/bubble-simulation.mjs)):**
   - Separated spatial layout availability, scene capacity (`>= 280 × 300`), autonomous motion eligibility (no longer gated on `any-pointer: fine`), mouse dragging, touch dragging, reduced motion, user pause, document visibility, and expanded-preview state.
   - Scaled mobile floating amplitude (`floatScale`) smoothly for `< 680px` scenes while keeping desktop `>= 680px` byte-identical (`1.0`).
   - Added Pointer Events touch dragging (`9px` threshold vs. `7px` mouse threshold), multi-touch/pinch cancellation, scroll guards, and `pointercancel` cleanup without applying `touch-action: none` to the page or preview panel.
3. **Preserved animated circular in-place expansion & collapse on mobile ([bubble-preview.css](../../src/styles/bubble-preview.css), [bubble-preview.mjs](../../src/interaction/bubble-preview.mjs)):**
   - Removed the static mobile squircle modal fallback so every viewport expands the actual selected bubble circularly in place, pushes neighbors via collision contacts, collapses smoothly without ghost bubbles, supports direct switching and outside-tap dismissal, and prevents scroll/pinch gestures from dismissing open previews.
4. **Added mobile regression coverage ([browser-14b-mobile.test.mjs](../../tests/browser-14b-mobile.test.mjs)):**
   - Tests all 19 desktop/tablet/mobile-portrait/mobile-landscape viewports across EN, RU, and KK (57 layout checks), first-load mobile floating, touch drag on all 8 bubbles, expansion origin, neighbor displacement, animated ghost-free collapse, inside/outside tap, direct switching, background scroll, pinch/cancel recovery, orientation/resize, wordmark navigation return, Kazakh switching, pause/resume, and reduced motion.
