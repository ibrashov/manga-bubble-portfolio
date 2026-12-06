# Step 14B Verification Record — Responsive Spatial Bubble Layout and Mobile Interactive Physics

- **Date:** December 6, 2026
- **Baseline protected:** Tag `v1.0.0` remains on commit `b80af0714ffcc78a208a36309c00e6b646abfe7b`; public HTTPS deployment at `https://anuar-portfolio.infinityfreeapp.com/` was left untouched.
- **Local preview server:** `http://127.0.0.1:4216/en/` (`HTTP 200`, `Cache-Control: no-store`, `56` total files including `46` static HTML documents in `dist/`).

## Automated test runs (after final code/CSS edit)

### 1. Build & source cleanliness
- `npm.cmd run build`: Built `46` static HTML files in `dist/` (`56` total files including assets; `0` errors).
- `git diff --check`: Clean (`0` whitespace/conflict issues).

### 2. Microsoft Edge combined suite ([edge-test-run.txt](edge-test-run.txt))
Executed `tests/localization.test.mjs`, `tests/bubble-simulation.test.mjs`, `tests/browser-08b.test.mjs`, `tests/browser-08c.test.mjs`, `tests/browser-08d.test.mjs`, `tests/browser-09a.test.mjs`, `tests/browser-09c.test.mjs`, `tests/browser-14b-mobile.test.mjs`, `tests/browser-localization.test.mjs`, and `tests/browser-release.test.mjs` with `TEST_AXE_SCRIPT` and `TEST_RELEASE_REPORT=docs/14b-responsive-physics/edge-audit.json`:

- **Result:** **35 / 36 passed**, `1` timing-sensitive failure during heavy back-to-back browser load (`duration_ms 355300.2243`).
  - `localization.test.mjs`: `2 / 2` passed.
  - `bubble-simulation.test.mjs`: `12 / 12` passed.
  - `browser-08b.test.mjs`: `1 / 1` passed (updated navigation preview settle delay from `500` ms to `600` ms at line `484` to clear `< 736px` spatial expansion settle).
  - `browser-08c.test.mjs`: `1 / 1` passed.
  - `browser-09a.test.mjs`: `1 / 1` passed.
  - `browser-09c.test.mjs`: `4 / 4` passed (including `144 Hz` synthetic cadence probe and history navigation checks).
  - `browser-14b-mobile.test.mjs`: `4 / 4` passed (57 layout matrix checks across 19 viewports × EN/RU/KK, first-load mobile floating, first touch drag across all 8 bubbles, tap vs. drag threshold, circular in-place expansion & neighbor displacement, ghost-free smooth collapse, inside/outside tap, direct switch, document scrolling, multi-touch pinch/cancel safety, orientation/resize, wordmark Home return, Kazakh language switch, pause/resume, reduced motion).
  - `browser-localization.test.mjs`: `6 / 6` passed.
  - `browser-release.test.mjs`: `4 / 4` passed.
  - **Combined-run failure note:** `browser-08d.test.mjs` line `204` failed in the combined Edge run (`AssertionError: Bubble skills must visibly float over time (moved=0.13px)` vs. `0.4px` threshold over `1.2s` at sinusoidal turnaround under CPU load).
- **Isolated `browser-08d.test.mjs` re-run:** Immediately re-executed `node --test --test-isolation=none tests/browser-08d.test.mjs` — **1 / 1 passed** (`56445.5ms`). Original `0.4px` threshold was kept untouched.

### 3. Google Chrome suite ([chrome-test-run.txt](chrome-test-run.txt))
Executed `tests/browser-localization.test.mjs`, `tests/browser-release.test.mjs`, and `tests/browser-14b-mobile.test.mjs` with `TEST_CHROME_ZOOM=1`, `TEST_AXE_SCRIPT`, and `TEST_RELEASE_REPORT=docs/14b-responsive-physics/chrome-audit.json`:

- **Result:** **15 / 15 passed**, `0` failed, `0` skipped (`duration_ms 146711.0602`).
  - `browser-14b-mobile.test.mjs`: `4 / 4` passed.
  - `browser-localization.test.mjs`: `6 / 6` passed.
  - `browser-release.test.mjs`: `5 / 5` passed (including Chrome native `200%` zoom across `/en/`, `/ru/`, `/kk/` home/projects/education/privacy paths).

### 4. Accessibility (`axe-core` 4.11.4) & native performance ([edge-audit.json](edge-audit.json), [chrome-audit.json](chrome-audit.json))
- **`axe-core` violations:** `0` across all `24` Edge states and `0` across all `24` Chrome states (`48` total audited states, including expanded desktop & mobile `Projects` preview cards).
- **Console/network errors:** `0` unexpected errors across all audited runs (`en`, `ru`, `kk` in both Edge and Chrome).
- **Animation frame cadence (`rAF` idle / expanded / collapsed medians):**
  - Edge: `16.7 ms` median across `en`, `ru`, `kk` (idle/expanded/collapsed); cold `loadMs` `80.2–122.5 ms`, `lcpCandidateMs` `180–232 ms`.
  - Chrome: `16.7 ms` median across `en`, `ru`, `kk` (idle/expanded/collapsed); cold `loadMs` `98.1–153.9 ms`, `lcpCandidateMs` `328–412 ms`.

## Visual & media evidence

- **Before (`v1.0.0`) & After (Step 14B) PNGs:** `14` matching captures each in [screenshots/before/](screenshots/before/) and [screenshots/after/](screenshots/after/) (`1440×900`, `960×800`, `768×1024`, `712×792`, `390×844`, `375×812`, `320×640`, `844×390`, desktop/tablet/mobile expanded previews, direct switch, and mobile menu).
- **Interactive mobile recording:** [mobile-interaction-demo.mp4](mobile-interaction-demo.mp4) (`1,782,949` bytes, `414` frames) recorded on `390×844` emulated touch in Microsoft Edge demonstrating floating bubbles, touch dragging + collision, circular in-place Profile expansion, direct switch to Projects, outside-tap collapse, Kazakh switching, and smooth `Projects` detail navigation & wordmark return.

## Remaining owner & external limitations

- **Owner acceptance status (2026-12-06):** Owner manually tested and accepted Step 14B, confirming the responsive spatial layout, mobile physics, and animated bubble interactions. Saved as local checkpoint commit + tag `v1.0.1` (**not deployed yet**; `https://anuar-portfolio.infinityfreeapp.com/` remains on `v1.0.0` at `b80af0714ffcc78a208a36309c00e6b646abfe7b`).
- **Real mobile/tablet touch hardware & physical 144 Hz display:** Automated checks used Chromium desktop CDP touch emulation (`hasTouch: true`) and synthetic `144 Hz` cadence; physical iOS Safari / Android Chrome / physical `144 Hz` observation relies on manual verification.
- **Independent user usability check & submission staging:** Remains unverified until final release packaging after Step 14C review.
- **Step 14E compact-smartphone refinement (`2026-12-06`, pre-`v1.0.3`):** Expanded matrix in `tests/browser-14b-mobile.test.mjs` to `27` viewports × `3` locales (`81` checks, including `320×568`, `340×720`, `360×640`, `360×780`, `393×873`, `412×915`, `640×360`), text-scaled Kazakh `font=20px`, `44×44` circular motion icon geometry, and `visualViewport` shrink. Combined Edge post-fix sweep ([step14e-edge-run.txt](step14e-edge-run.txt)) passed `31/32` (`browser-14b-mobile` `4/4`, `browser-localization` `6/6`, `browser-release` `4/4`, `bubble-simulation` `12/12`, `localization` `2/2`, with `1` intermittent ViewTransition promise error in `14c` Test 3) and isolated `browser-14c-page-motion.test.mjs` passed `4/4`.
