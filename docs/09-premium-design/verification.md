# Step 09 verification

Executed on 2026-12-04 by Antigravity against `http://127.0.0.1:4214/en/` with Node.js 24.13.1, FFmpeg 9.0.2, and headless Microsoft Edge.

| Check | Result |
| --- | --- |
| `npm.cmd run build` | Passed (`12` HTML documents, `9` static assets, `801,387` bytes uncompressed, `41,633` B JS, `19,042` B CSS, `0` runtime dependencies). |
| `tests/bubble-simulation.test.mjs` | **12/12 passed**. |
| `tests/browser-08b.test.mjs` | **Passed** (`52.9 s`) — 12 routes, 404, 40 viewport/preview checks (`1920×1080`, `1440×900`, `768×1024`, `375×812`, `320×640`), displaced expansions, reduced motion, and script-free links. |
| `tests/browser-08c.test.mjs` | **Passed** (`45.7 s`) — 8-bubble dragging at `1280×720`/`1366×768`/`1440×900`, intermediate collapse frames (0 ghost bubbles, 0 footer overlap), and 55 stress cycles. |
| `tests/browser-08d.test.mjs` | **Passed** (`53.5 s`) — 7 desktop viewports (`1920×1080` through `1024×600`), 1.2s float measurements, paused-mode dragging, outside-click dismissal, direct switching, and 64 stress cycles with `0` console errors and `0` failed requests. |
| Idle rAF cadence (3.5 s sample) | `170` callbacks (`48.2` callbacks/s), `mean 20.75 ms`, `p95 33.4 ms`, `max 33.4 ms` with autonomous floating + sakura petals running. |
| Demonstration recording | [09-premium-design-demo.mp4](09-premium-design-demo.mp4) (`960 × 600`, `13.3 s` H.264 clip from `507` Edge screencast frames). |

> **Owner review status:** The initial Step 09 visual improvements recorded here are **not** owner-approved and were judged insufficient during manual review; only the subsequent Step 09A physics and touchpad regression fixes are accepted at `v0.5.1-physics-stable`.
