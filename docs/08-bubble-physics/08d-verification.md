# Step 08D verification

Executed on 2026-12-04 by Antigravity against the clean no-cache server at `http://127.0.0.1:4214/en/` with Node.js 24.13.1, Python 3.14.3, FFmpeg 9.0.2, and Microsoft Edge.

## Automated & browser verification

| Check | Expected and observed |
| --- | --- |
| Build & whitespace | `npm.cmd run build` (12 HTML documents, 9 assets) and `git diff --check` passed. |
| Deterministic physics (`tests/bubble-simulation.test.mjs`) | 12/12 tests passed. |
| Step 07 & 08B regression (`tests/browser-08b.test.mjs`) | Passed (`53.0 s`) — all 12 static routes, 404, 40 responsive preview/viewport combinations, reduced motion, and script-free links. |
| Step 08C regression (`tests/browser-08c.test.mjs`) | Passed (`47.2 s`) — all 8 bubbles drag reliably; zero ghost bubbles or footer overlap across intermediate collapse frames; 55 stress cycles passed. |
| Step 08D suite (`tests/browser-08d.test.mjs`) | Passed (`54.8 s`) — verified all 7 realistic desktop viewports (`1920×1080`, `1440×900`, `1366×768`, `1280×720`, `1258×630`, `1280×600`, `1024×600`), measurable 1.2s autonomous floating on all 8 bubbles, dragging while `userPaused === true`, `visibilitychange` resume, immediate post-drag clicks, outside-click dismissal across all 8 categories, inside-click non-dismissal, drag-out non-dismissal, 1-click direct switching (`Education -> Skills`), zero ghost bubbles/footer overlap, and 64 mixed stress cycles with 0 console errors and 0 failed requests. |
| Visible non-headless Edge check | Spawned visible Edge (`1418×791`, `DPR 1.25`); in the agent's non-interactive Windows session, `document.visibilityState` stayed `"hidden"` (`suspensionReasons: ["document-hidden"]`), confirming the diagnostic snapshot and visibility gate; live floating/dragging could not be asserted in that non-interactive window and is recorded as a limitation. |

## Screenshots and demonstration video

| Evidence | Description |
| --- | --- |
| Fresh floating homepage | [08d-01-fresh-floating-home.png](screenshots/08d/08d-01-fresh-floating-home.png) |
| Projects expanded after displacement | [08d-02-projects-expanded-displaced.png](screenshots/08d/08d-02-projects-expanded-displaced.png) |
| Closed via empty-background click & resumed | [08d-03-outside-click-closed-resumed.png](screenshots/08d/08d-03-outside-click-closed-resumed.png) |
| Direct 1-click switch to Skills | [08d-04-direct-switch-skills.png](screenshots/08d/08d-04-direct-switch-skills.png) |
| Final floating state | [08d-05-final-floating-state.png](screenshots/08d/08d-05-final-floating-state.png) |
| 16-point demonstration recording | [08d-demonstration.mp4](08d-demonstration.mp4) (`960 × 600`, 17.5 s H.264 clip from 554 Edge screencast frames) |

## Owner acceptance

On 2026-12-04, the owner manually tested the Step 08D implementation and confirmed that autonomous floating, 8-bubble dragging, collisions, inertia, in-place expansion, ghost-free collapse, outside-click dismissal, and direct switching all work as intended. Steps 08, 08B, 08C, and 08D are accepted under tag `v0.5.0-interactive-physics`.
