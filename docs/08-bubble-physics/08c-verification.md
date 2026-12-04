# Step 08C verification

Executed on 2026-12-04 by Antigravity with Node.js 24.13.1, Python 3.14.3, FFmpeg 9.0.2, and Microsoft Edge (`1440 × 900`, `1280 × 720`, `1366 × 768`, `1920 × 1080`, `768 × 1024`, `375 × 812`, `320 × 640`) against `http://127.0.0.1:4210/en/`.

## Verification summary

| Check | Expected and observed |
| --- | --- |
| Build & syntax | `npm.cmd run build` (12 HTML documents, 9 static assets) and `git diff --check` passed. |
| Deterministic simulation (`tests/bubble-simulation.test.mjs`) | 12/12 tests passed. |
| Step 08C regression suite (`tests/browser-08c.test.mjs`) | Passed (`46.9 s`). Verified dragging at `1280 × 720`, `1366 × 768`, and `1440 × 900` across all 8 bubbles (`about`, `projects`, `skills`, `education`, `achievements`, `activities`, `future`, `contact`); verified `pointerdown` and release do not open previews, subsequent clicks open previews, dragging works after `Close`, `Escape`, `pointercancel`, and resize; sampled intermediate open/collapse frames every `35 ms` across all 8 bubbles confirming strictly 8 visible circles, zero dual-visible `<li>` states, and zero header/footer overlap; completed 55 mixed rapid open/switch/close/drag stress cycles with 0 console errors and 0 failed requests. |
| Step 07 & 08B regression suite (`tests/browser-08b.test.mjs`) | Passed (`52.5 s`). Verified all 12 static routes (`200`), 404 handling, all 8 in-place expansions, displaced `Projects`/`Education`/`Profile` expansions, 40 viewport/preview combinations (`1920 × 1080`, `1440 × 900`, `768 × 1024`, `375 × 812`, `320 × 640`), reduced motion, preview detail navigation, and script-free links. |
| Visible non-headless Edge manual scenario | Passed in visible Edge window (`1440 × 900`) and verified `1280 × 720` (`innerW: 1258, innerH: 630, motion: 'running'`). Confirmed `Projects` collision displaced `Profile` (`157 px`), `Profile` dragged freely, `Projects` expanded in place and collapsed across 14 intermediate frames with 0 ghost bubbles, `Projects` was immediately draggable after collapse, and `Education` and `Contact` collapsed with zero footer overlap. |

## Screenshots and demonstration recording

| Evidence | Description |
| --- | --- |
| Owner report | [08c-00-owner-reported-ghost-bubble.jpg](screenshots/08c/08c-00-owner-reported-ghost-bubble.jpg) |
| Active drag & collision | [08c-01-projects-dragged-collision.png](screenshots/08c/08c-01-projects-dragged-collision.png) |
| Contact expanded | [08c-02-contact-expanded.png](screenshots/08c/08c-02-contact-expanded.png) |
| Contact mid-collapse (no ghost) | [08c-03-contact-mid-collapse-no-ghost.png](screenshots/08c/08c-03-contact-mid-collapse-no-ghost.png) |
| Contact restored | [08c-04-contact-restored.png](screenshots/08c/08c-04-contact-restored.png) |
| Complete demonstration video | [08c-regression-demo.mp4](08c-regression-demo.mp4) (`960 × 600`, 17.8 s H.264 clip from 603 Edge screencast frames showing floating, dragging `Projects` and `Profile`, collisions, inertia, displaced in-place expansion, ghost-free collapse, immediate re-drag, `Education` cycle, and rapid switching) |
