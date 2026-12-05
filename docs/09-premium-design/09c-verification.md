# Step 09C verification

Codex tested the production build locally in Edge 158.0.4370.61 with Node.js 24.13.1. [Authoritative no-cache preview](http://127.0.0.1:4216/en/)

## Reproduction and final checks

The Step 09B reproduction confirmed a real cached history return blocked by `keyboard-focus`, loss of intentional pause after a header round trip, and two queued physics callbacks during collapse. The same tests passed after correction. An ordinary direct foreground visit moved on both builds. [Lifecycle diagnosis](09c-lifecycle-fix.md)

| Check | Coverage |
| --- | --- |
| Production build, Node syntax and `git diff --check` | 12 HTML documents and nine assets. |
| Simulation suite | 12/12 passed. Body count, anchor return, drag forces, collision, inertia, bounds and radius growth. |
| Step 08B | All eight previews, displaced origins, synchronized solver geometry, 40 viewport/preview checks, keyboard, reduced motion and script-free links. |
| Step 08C | All eight desktop drags and collapse frames, pointer cancellations, rapid switching and 55 stress cycles. |
| Step 08D | Floating, drag while paused, outside and inside clicks, direct switching and 64 stress cycles. |
| Step 09A | All 13 requested viewports, first-interaction drag, held-button movement, lost pointer capture, clickpad release delay and coarse/mobile/reduced-motion checks. |
| Step 09C | Native links, reload, Back, Forward, bfcache, hidden-to-visible recovery, 20 navigation cycles, intentional pause, reduced motion, the frame queue, visual radius continuity, outside dismissal and direct switching. |
| Production HTTP | All 21 responses matched the built files by SHA-256 and advertised `no-store`. All 11 unique link destinations existed and a missing route returned 404. |

The existing browser suites ran unchanged in behavior from disposable copies with temporary profile paths and the same current preview URL. All suites used `--test-isolation=none`. The checked-in Step 09C suite uses the provided Edge executable and a disposable browser profile. An optional `TEST_MOVEMENT_REPORT` path writes its coordinate samples.

The final sequential browser run passed all seven tests, including the three new Step 09C cases. The suite, transition measurements and recording reported zero unexpected console errors or failed requests.

## Rendered coordinates and lifecycle

Edge reported native `pageshow.persisted=true` for Back, Forward, the return from the Projects preview link, and the previously failing keyboard-focused history return. Hidden-tab testing used two real Edge tabs. The browser checked actual rendered centers over 720 ms before issuing the first drag at each entry.

| Entry | Displacement across the eight rendered centers |
| --- | ---: |
| Fresh direct visit | 0.86–6.96 px |
| Refresh | 1.03–7.24 px |
| 20 header return cycles | 0.78–7.28 px |
| Forward to Home from history | 1.05–7.09 px |
| Back after keyboard focus | 0.97–7.04 px |
| First visible entry after a background reload | 0.95–7.06 px |

First Profile drags across the 30 recorded checks displaced it by 36.18–63.23 px. Some restored entries carried residual movement from earlier drags or preview settling. The JSON lists every center, displacement, body count, running flag, drag eligibility, suspension reason, frame count and native pageshow record. [Raw movement report](09c-movement.json)

Animations were measured separately for idle, expand, switch, collapse and drag. [Measurements and appearance comparisons](09c-animation-analysis.md) · [Browser recording](09c-browser-demonstration.mp4)

The 16.97-second recording is a continuous Edge capture at 1280 × 720. Projects drifted 4.83 px on fresh entry, 4.76 px after the header return and 4.98 px after Back. Profile moved 87.86 px on the first drag and 90.73 px on the final drag. FFmpeg decoded the generated H.264 file successfully.

## Remaining verification

Physical hardware retesting of Step 09C and final subjective smoothness approval remain with the owner. The confirmed keyboard-restoration defect explains a cached-return stall. The reported untouched fresh-tab stall was not reproduced in automated Edge.
