# Step 08D — Physics restoration & outside-click response (Antigravity)

Implemented by Antigravity on 2026-12-04.

## Summary

- **Environment & server**: Identified two concurrent `python -m http.server 4210` processes serving without `Cache-Control: no-store`. Started a clean no-cache verification server on `http://127.0.0.1:4214/en/` and verified matching SHA-256 asset hashes.
- **Separated drag & float eligibility + diagnostics**: Decoupled `canDrag()` from `isAutonomousRunning()` in `src/interaction/bubble-physics.mjs`, added `ensureLoop()` on pointer events so dragging/inertia work even when autonomous float is paused, added `data-draggable="true"` styling in `src/styles/bubble-motion.css`, and exposed `window.__bubbleDiagnostics()` / `?debug=physics`.
- **Outside-click dismissal**: Added pointer-validated outside-click dismissal in `src/interaction/bubble-preview.mjs` (closing on empty scene click while preserving inside-preview clicks, text selection, drag-outs, and 1-click direct switching).
- **Verification**: Passed `npm.cmd run build`, `git diff --check`, 12/12 unit tests, `tests/browser-08b.test.mjs`, `tests/browser-08c.test.mjs`, and `tests/browser-08d.test.mjs` (7 realistic desktop viewports, 1.2s autonomous float measurement, 64 stress cycles, 0 console/network errors). Documented the non-interactive visible Edge `document.visibilityState === "hidden"` limitation in [08d-verification.md](../08-bubble-physics/08d-verification.md) and saved screenshots + [08d-demonstration.mp4](../08-bubble-physics/08d-demonstration.mp4).
