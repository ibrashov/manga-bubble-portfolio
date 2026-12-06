# Step 14B AI Evidence — Antigravity Response

- **Stage:** Step 14B — Responsive Spatial Bubble Layout and Mobile Interactive Physics
- **Agent:** Antigravity
- **Date:** December 6, 2026
- **Prompt record:** [14b-responsive-physics-prompt.md](14b-responsive-physics-prompt.md)
- **Baseline protected:** `v1.0.0` (`b80af0714ffcc78a208a36309c00e6b646abfe7b`) was kept intact; live deployment `https://anuar-portfolio.infinityfreeapp.com/` was not modified.

## Summary of implementation decisions & outcomes

1. **Responsive Spatial Constellation (`src/styles/site.css`):**
   - Removed the `< 46rem` two-column vertical card grid (`repeat(2, 1fr)`) that stacked `Profile` above a static 2-column list on mobile.
   - Mapped normalized spatial `(x%, y%, size%)` anchor coordinates across `< 36rem` portrait (`10 / 18.2` aspect), `36rem–45.99rem` portrait (`4 / 4.4` aspect), `46rem+` tablet (`4 / 4.2` aspect), and `1200 / 690` desktop/landscape while keeping desktop geometry untouched.
   - Preserved `Ibrashov Anuar` (`Profile`) at the spatial center, prominent `Projects`, and desktop-relative positions of `Skills`, `Achievements`, `Activities`, `Future Plans`, `Contact`, and `Education`, plus responsive `cqi` label sizing so EN, RU, and KK labels fit cleanly (including short landscape `844×390` `Қызығушылық`).

2. **Mobile Autonomous Floating & Touch Physics (`src/interaction/bubble-physics.mjs`, `src/interaction/bubble-drag.mjs`, `src/interaction/bubble-simulation.mjs`):**
   - Decoupled spatial eligibility and motion from `(min-width: 46rem)` and `(any-pointer: fine)`. Separated `spatialLayout`, `sceneCapacityOk` (`>= 280 × 300`), `autonomousMotionEligible`, `mouseDraggingEligible`, and `touchDraggingEligible`.
   - Added scene-width `computeFloatScale(bounds)` (`1.0` for desktop `>= 680px`, `0.58–1.0` for narrower portrait scenes) and responsive bounds/expansion radii.
   - Implemented Pointer Events touch dragging (`9px` threshold vs. `7px` mouse), active multi-touch/pinch tracking, vertical scroll intent cancellation, and `pointercancel` cleanup, while applying `touch-action: none` solely to `.bubble` elements in `src/styles/bubble-motion.css`.

3. **Circular In-Place Expansion, Close Geometry & Ghost-Free Collapse (`src/styles/bubble-preview.css`, `src/interaction/bubble-preview.mjs`):**
   - Unified the circular expanded `.bubble-preview` shell across mobile, tablet, and desktop (removing the `< 46rem` static squircle fallback) so tapping any bubble expands its circle smoothly in place and pushes neighbors via physics contacts.
   - Resolved a mobile preview Close-button overlap caused by `.preview-content` acting as the CSS containing block under `transform: scale(1)` by reserving `padding-top: 3.35rem` inside `.preview-content` with `.preview-close` pinned cleanly above `<h2>`.
   - Added multi-touch (`!event.isPrimary`) and scroll-delta guards to `outsidePress` dismissal so scrolling/pinching never triggers accidental collapse.

## Verified deliverables & artifacts

- Design & technical notes: [implementation-summary.md](../14b-responsive-physics/implementation-summary.md), [responsive-layout.md](../14b-responsive-physics/responsive-layout.md), [touch-interaction.md](../14b-responsive-physics/touch-interaction.md), [design-decisions.md](../14b-responsive-physics/design-decisions.md), [before-after-comparison.md](../14b-responsive-physics/before-after-comparison.md)
- Verification & audit data: [verification.md](../14b-responsive-physics/verification.md), [edge-test-run.txt](../14b-responsive-physics/edge-test-run.txt), [chrome-test-run.txt](../14b-responsive-physics/chrome-test-run.txt), [edge-audit.json](../14b-responsive-physics/edge-audit.json), [chrome-audit.json](../14b-responsive-physics/chrome-audit.json)
- Regression test suite: [tests/browser-14b-mobile.test.mjs](../../tests/browser-14b-mobile.test.mjs)
- Visual & video captures: `14` Before PNGs in [screenshots/before/](../14b-responsive-physics/screenshots/before/), `14` After PNGs in [screenshots/after/](../14b-responsive-physics/screenshots/after/), and interactive recording [mobile-interaction-demo.mp4](../14b-responsive-physics/mobile-interaction-demo.mp4) (`414` frames).

## Outcome & awaiting review

- Clean build (`46` static HTML pages / `56` total files in `dist/`), `35/36` combined Edge checks + `1/1` isolated `browser-08d` pass, `15/15` Chrome checks (including `200%` native zoom), `0` `axe-core` violations across `48` total Edge/Chrome states, and `0` console/network errors.
- Local changes remain uncommitted on `main` awaiting owner review of `http://127.0.0.1:4216/en/` before committing, tagging (proposed `v1.0.1`), and updating the live InfinityFree host.
