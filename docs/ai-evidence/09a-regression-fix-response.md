# Step 09A — Regression fix response (Antigravity)

Implemented by Antigravity on 2026-12-04 without further artistic redesign.

- Removed `event.preventDefault()` on `pointerdown` and removed the `lostpointercapture` abort in `src/interaction/bubble-drag.mjs`, added `buttons & 1` `pointermove` gesture initiation for touchpad tap-to-drag and OS window-activating presses, and widened release inertia sampling to `140 ms`.
- Replaced the arbitrary `62.01rem` (`992px`) motion threshold in `src/interaction/bubble-physics.mjs` with actual spatial scene capacity (`>= 680 × 350`) + `any-pointer: fine`, observed both `.manga-scene` and `.bubble-hub` in `ResizeObserver`, and applied the landscape `1200 / 690` constellation to `@media (min-width: 46rem) and (min-aspect-ratio: 11 / 10)` in `src/styles/site.css`.
- Demonstrated `tests/browser-09a.test.mjs` failing on the pre-fix Step 09 build (`992×768` `autoRun = false`) and passing across all 13 viewports and 8 independent fresh-load drag cycles on a verified `Cache-Control: no-store` server at `http://127.0.0.1:4215/en/`.
