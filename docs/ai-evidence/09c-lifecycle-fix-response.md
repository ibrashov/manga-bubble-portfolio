# Step 09C — Codex implementation response

Step 09C is implemented and ready for owner acceptance. The accepted Step 09B design and its evidence were preserved. [Verified no-cache preview](http://127.0.0.1:4216/en/)

A real Back navigation reproduced the stall. Edge restored Home from its back-forward cache with a temporary keyboard-focus lock still active. The baseline also queued two physics callbacks during focus-restoring collapse and forgot a deliberate pause after a header round trip. Ordinary untouched fresh-tab entry moved in the test environment, so the exact owner-reported fresh-tab stall did not reproduce.

The controller now uses one guarded frame scheduler, validates spatial geometry before starting, clears temporary locks on page exit, and re-evaluates motion on page restoration and foreground entry. Intentional pause survives same-tab navigation. Mouse and touchpad drag still use the accepted Step 09A pointer controller. [Lifecycle diagnosis and changes](../09-premium-design/09c-lifecycle-fix.md)

The three new tests and all four existing browser suites passed, alongside all 12 simulation tests. Native Back and Forward restored the cached page. All eight bubbles moved before the first drag after fresh entry, refresh, header return, history return and hidden-tab recovery. A fresh visit measured 0.86–6.96 px of rendered movement over 720 ms, and 20 header-return cycles measured 0.78–7.28 px. First Profile drags across the 30 recorded checks moved it by 36.18–63.23 px. [Verification and movement data](../09-premium-design/09c-verification.md)

Expansion and direct switching now retain their translation layers. Preview content keeps its target width during the transition and reveals on the geometry clock. Expansion improved from 33.4 ms to 16.7 ms median per callback in Edge. Direct switching improved from 33.3–50.0 ms to 16.7 ms median. Collapse stayed around 16.7 ms median. The 66.6–83.3 ms expansion p95 range dropped to 16.8–49.9 ms, with an occasional spike still measured. The expansion and collapse timing and the settled artwork and design remain in place. [Animation measurements and appearance](../09-premium-design/09c-animation-analysis.md)

The recording shows fresh-load motion, an immediate drag, Projects and Education navigation, Home and Back returns, in-place expansion and collapse, outside dismissal, direct switching, and continued movement and dragging. Related checks and the recording reported zero unexpected console errors or failed requests. [Browser demonstration](../09-premium-design/09c-browser-demonstration.mp4)

Physical touchpad retesting and final visual smoothness approval remain with the owner. The working tree changes are uncommitted.

Proposed commit message

```text
fix: restore homepage physics lifecycle and refine expansion smoothness
```
