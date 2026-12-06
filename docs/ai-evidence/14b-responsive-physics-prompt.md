# Step 14B Prompt — Responsive Spatial Bubble Layout and Mobile Interactive Physics

- **Date:** December 6, 2026
- **Tool / Agent:** Antigravity
- **Baseline protected:** `v1.0.0` (`b80af0714ffcc78a208a36309c00e6b646abfe7b`), deployed at `https://anuar-portfolio.infinityfreeapp.com/`

## Summary of exact owner instructions

1. **Problem with `v1.0.0` on smaller screens:** At narrower viewports, the homepage fell back to a conventional vertical grid with `Profile` at the top and categories in two columns, losing the website's distinctive spatial character.
2. **Main objective:** Implement a responsive spatial bubble experience across desktop, tablet, and mobile screens preserving:
   - Central Profile Bubble and desktop-relative category positions (`Skills` upper-left, `Projects` upper-right, `Achievements` left-middle, `Activities` lower-left, `Future Plans` right-lower, `Contact` lower-central-left, `Education` lower-central-right).
   - Approved manga campus artwork and original desktop appearance (no desktop regressions).
   - Autonomous floating on eligible mobile and tablet screens without requiring `(any-pointer: fine)`.
   - Touch-based dragging via Pointer Events (`touch`, mouse, touchpad, hybrid), distinguishing taps (`< threshold`), deliberate drags, background page scrolling, pinch/multi-touch, and canceled gestures without global `touch-action: none`.
   - Desktop-like circular animated in-place expansion and smooth ghost-free collapse, outside-tap dismissal, direct switching, mobile Pause/Resume control, and `prefers-reduced-motion` support.
3. **Verification & deliverables:**
   - Capture `before/` and `after/` screenshots at `1440×900`, `960×800`, `768×1024`, `712×792`, `390×844`, `375×812`, `320×640`, plus mobile landscape.
   - Create `tests/browser-14b-mobile.test.mjs` covering 25 mobile/responsive scenarios and run all existing regression suites (`npm.cmd run build`, simulation, localization, `08b`, `08c`, `08d`, `09a`, `09c`, `browser-localization`, `browser-release`, `browser-14b-mobile`, `git diff --check`).
   - Record `docs/14b-responsive-physics/mobile-interaction-demo.mp4` and create Step 14B documentation while keeping `v1.0.0` and InfinityFree live deployment untouched until owner acceptance.
