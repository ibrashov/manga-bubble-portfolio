# Step 09A verification

Executed on 2026-12-04 by Antigravity against a single verified no-cache server on `http://127.0.0.1:4215/en/` (`Cache-Control: no-store, no-cache, must-revalidate, max-age=0`, SHA-256 matched across `bubble-drag.mjs`, `bubble-physics.mjs`, `bubble-preview.mjs`, and `site.css`).

## Pre-fix detection proof

Running `tests/browser-09a.test.mjs` against the pre-fix Step 09 build (`http://127.0.0.1:4214`) failed immediately as expected:
`AssertionError [ERR_ASSERTION]: 992x768: autonomous floating active on fresh load (false !== true)` (`floatMoved = 0.00` across `992×768`, `980×850`, `960×800`, and `900×700`).

## Post-fix fresh-load viewport measurements (`600 ms` float + immediate first-interaction drag)

| Viewport | Layout / Pointer | `motion` | `autoRun` | `canDrag` | `floatMoved` (`600 ms`) | First-load `dragMoved` |
| --- | --- | --- | --- | --- | --- | --- |
| `1920 × 1080` | Spatial / Fine | `running` | `true` | `true` | `5.04 px` | `58.14 px` |
| `1440 × 900` | Spatial / Fine | `running` | `true` | `true` | `3.56 px` | `74.26 px` |
| `1366 × 768` | Spatial / Fine | `running` | `true` | `true` | `3.86 px` | `58.53 px` |
| `1280 × 720` | Spatial / Fine | `running` | `true` | `true` | `3.65 px` | `54.14 px` |
| `1258 × 630` | Spatial / Fine | `running` | `true` | `true` | `3.45 px` | `62.56 px` |
| `1024 × 600` | Spatial / Fine | `running` | `true` | `true` | `3.76 px` | `65.87 px` |
| `992 × 768` | Spatial / Fine | `running` | `true` | `true` | `3.65 px` | `64.67 px` |
| `980 × 850` | Spatial / Fine | `running` | `true` | `true` | `3.56 px` | `61.31 px` |
| `960 × 800` | Spatial / Fine | `running` | `true` | `true` | `3.96 px` | `63.95 px` |
| `900 × 700` | Spatial / Fine | `running` | `true` | `true` | `3.36 px` | `63.80 px` |
| `768 × 1024` | Spatial / Coarse | `static` | `false` | `false` | `0.00 px` | `0.00 px` (`no-fine-pointer`) |
| `375 × 812` | Flow / Coarse | `static` | `false` | `false` | `0.00 px` | Flow layout, 0 overflow |
| `320 × 640` | Flow / Coarse | `static` | `false` | `false` | `0.00 px` | Flow layout, 0 overflow |

## Regression test suite results

- `npm.cmd run build`: Passed (`12` HTML documents, `9` static assets).
- `tests/bubble-simulation.test.mjs`: **12/12 passed**.
- `tests/browser-08b.test.mjs`: **Passed** (`53.6 s`).
- `tests/browser-08c.test.mjs`: **Passed** (`46.5 s`).
- `tests/browser-08d.test.mjs`: **Passed**.
- `tests/browser-09a.test.mjs`: **Passed** (`44.8 s`) — verified all 13 viewports, 8 independent fresh page loads with immediate first-interaction drag before any preview open, survival across mid-drag `lostpointercapture`, touchpad `buttons=1` `pointermove` initiation without prior `pointerdown`, `105 ms` clickpad release pause inertia, ghost-free outside-click collapse, reload, and paused-float manual dragging with `0` console errors and `0` failed requests.
- `git diff --check`: Passed.

## Owner acceptance & checkpoint status (2026-12-05)

- **Owner manual acceptance:** On 2026-12-05, the owner manually tested the Step 09A build and confirmed that first-load physics/dragging and laptop touchpad dragging work as intended.
- **Checkpoint decision:** Because the Step 09A spatial constellation sizing fixes in `src/styles/site.css` are intertwined with the earlier Step 09 visual edits in the same stylesheet and tested DOM, both are preserved together as a combined working checkpoint tagged `v0.5.1-physics-stable`.
- **Visual design status:** The initial Step 09 visual improvements remain insufficient and have **not** received owner approval.

## Hardware verification limitation & demonstration video

- Automated tests exercise mouse-compatible Pointer Events, simulated mid-drag `lostpointercapture`, clickpad release pauses, and `buttons=1` tap-to-drag `pointermove` sequences in Microsoft Edge; physical laptop touchpad hardware was not directly accessible to the agent and remains subject to owner acceptance testing at `http://127.0.0.1:4215/en/`.
- Demonstration recording: [09a-first-load-demo.mp4](09a-first-load-demo.mp4) (`960 × 800` narrow multi-row-header desktop viewport, beginning prior to navigation and showing fresh page load, autonomous floating without user input, and immediate dragging of `Projects`, `Profile`, and `Skills` before any preview is opened).
