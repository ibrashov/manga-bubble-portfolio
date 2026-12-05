# Step 09B verification

Codex, 2026-12-05. Node.js 24.13.1, Python 3.14.3 and Microsoft Edge 158.0.4370.61. [Verified local no-cache preview](http://127.0.0.1:4215/en/)

## Checkpoint and execution

Initial `main`, `origin/main` and `v0.5.1-physics-stable` resolved to `bab8bc458bf6f62e218a9a64356bb4f3578efa68`. The initial worktree was clean. The checkpoint build and first-load Edge suite passed. Git verified that the four interaction modules, tests, campus assets and content data match the tag.

Disposable harness copies supplied temporary Edge profile paths and the review URL. The shipped assertions and in-page test actions ran with `--test-isolation=none` in the Windows environment. The final suite ran sequentially after concurrent launches returned incomplete page initialization.

| Check | Result |
| --- | --- |
| Production build, template syntax and `git diff --check` | Passed. 12 HTML documents and nine assets. |
| `bubble-simulation.test.mjs` | 12/12 passed. Covers collision response, Profile mass, inertia, anchor return, bounds, resize and radius growth. |
| `browser-08b.test.mjs` | Passed in 51.2 s. All eight previews, displaced in-place expansion, synchronized geometry, 40 viewport/preview combinations, routes, fallback links and reduced motion. |
| `browser-08c.test.mjs` | Passed in 41.8 s. All eight drags, cancellation, ghost-free intermediate frames and 55-cycle stress test. |
| `browser-08d.test.mjs` | Passed in 51.8 s. Fresh floating, paused manual dragging, outside-click dismissal, inside clicks, direct switching and 64 stress cycles. |
| `browser-09a.test.mjs` | Passed in 45.2 s. 13 viewports, first-interaction drags, lost pointer capture, held-button movement and clickpad release delay. |
| Production HTTP responses | SHA-256 matched for 12 HTML documents and nine assets. All had HTTP 200 and a `no-store` cache policy. |
| Impeccable detector | No findings in the mechanical scan. |

## Responsive checks

| Viewports | Observed |
| --- | --- |
| 1920 × 1080, 1440 × 900, 1366 × 768, 1280 × 720, 1258 × 630 | 58 px masthead, spatial layout, eight center hit targets, first-load motion and zero horizontal overflow. |
| 1024 × 600, 992 × 768, 980 × 850, 960 × 800, 900 × 700 | 58 px masthead with native Menu, spatial layout, eight center hit targets, first-load motion and zero horizontal overflow. |
| 768 × 1024 | 58 px masthead and a spatial layout in touch emulation. Fine-pointer motion suspended. Zero horizontal overflow. |
| 375 × 812, 320 × 640 | 58 px masthead and touch layout in normal flow. Native scrolling and zero horizontal overflow. |

An additional Edge check exercised all eight labels and previews at all 13 sizes with reduced motion. It checked horizontal fit, visible hit targets and 44 px minimum dimensions on preview actions. At 320 px the native disclosure opened with Enter, Tab reached the visibly focused Home link, the current page was marked, and Projects could be reached with touch and scripts disabled.

Intermediate checks found highlight paint extending beyond the layout, an undersized Projects link and a clipped Achievements label on a short laptop. The final design confines the highlights, restores the project link's 44 px height and caps the Achievements label using the available viewport height.

## Performance comparison

Raw sizes compare the normal production builds from the same checkout before and after edits. Callback timing compared an isolated rebuild of the tag against the final redesign, using the same Edge configuration at 1440 × 900, cache disabled, and autonomous motion running. The runs alternated order, sampled 120 `requestAnimationFrame` intervals per run and excluded other browser suites.

| Measurement | Checkpoint | Step 09B |
| --- | ---: | ---: |
| Uncompressed production build | 804,221 B | 823,306 B |
| CSS | 19,178 B | 21,053 B |
| JavaScript | 44,331 B | 44,331 B |
| Median callback interval, each of three runs | 16.7 ms | 16.7 ms |
| 95th percentile callback interval across runs | 16.7–16.8 ms | 16.7–16.8 ms |
| Intervals above 25 ms, across 360 samples | 3 | 0 |
| Unexpected browser errors and failed requests in the comparison | 0 | 0 |

The first styled pass measured 66.7 ms at p95. Removing the icon filter and promoting moving items for translation brought callback timing back to the checkpoint range. These results describe callback scheduling in local Edge.

## Evidence and limitations

The [paired screenshots](09b-before-after.md) capture seven states. The [browser demonstration](09b-browser-demonstration.mp4) shows fresh-load floating, Projects pushing Profile, in-place expansion and a full return to eight collapsed bubbles. The 8.27-second H.264 clip contains 320 captured browser frames before playback-rate normalization. Projects drifted 4.4 px before input and the collision displaced Profile by 135.7 px during this run. Both the browser comparison and demonstration recorded zero unexpected console errors and failed requests.

The touchpad tests use mouse-compatible Pointer Events. Physical touchpad retesting of Step 09B and visual approval are pending owner review. The release browser matrix, screen-reader verification, hosted behavior and full accessibility audit remain later-stage work.
