# Step 08D — Environment Diagnostics

## Server and asset verification

- **Port `4210` findings**: `netstat -ano` revealed two concurrent `python.exe -m http.server 4210` processes (`PID 25832` started `15:17:19` and `PID 20972` started `15:43:21`) serving without `Cache-Control: no-store`.
- **Clean verification server (`4214`)**: Started a single dedicated no-cache server on `http://127.0.0.1:4214/en/` (`Cache-Control: no-store`) and verified that the served `dist/assets/bubble-physics.mjs` SHA-256 hash (`0BB517B5A0265456A5F9F17A9E3C354F195FC26DCC2757FA307CE2876E5DAD52`) matches `src/interaction/bubble-physics.mjs`.

## Diagnostic snapshot (`window.__bubbleDiagnostics()`)

`window.__bubbleDiagnostics()` (also logged automatically on load with `?debug=physics`) reports:
- `viewport`: `{ width, height, devicePixelRatio }`
- `scene`: `{ width, height, top, bottom }`
- `spatialLayout`, `physicsSupported`, `physicsInitialized`, `continuousMotionRunning`, `pointerDraggingEnabled`
- `motionAttr`, `userPaused`, `reducedMotion`, `pointerCapabilities` (`fine`, `desktopMotion`)
- `expandedBubble`, `animationState`, `keyboardFocusLock`, `pageVisibility`, `suspensionReasons`
- `bodyCount`, `recentFrameCount`, and per-body `{ id, x, y, vx, vy, radius, pinned }`

## Observed environment conditions

| Environment | Viewport / DPR | Outcome | Notes |
| --- | --- | --- | --- |
| Headless Edge (Step 08D suite) | `1920×1080`, `1440×900`, `1366×768`, `1280×720`, `1258×630`, `1280×600`, `1024×600` (`DPR 1`) | All passed | `physicsInitialized: true`, `continuousMotionRunning: true`, `pointerDraggingEnabled: true`, `recentFrameCount > 5`. |
| Visible Edge in non-interactive agent session | `1418×791` (`DPR 1.25`) | `pageVisibility: "hidden"` | Edge spawned from the agent's non-interactive Windows session reported `document.visibilityState === "hidden"` (`suspensionReasons: ["document-hidden"]`), which legitimately suspends `requestAnimationFrame` per power-saving design. |

## Troubleshooting in the owner's browser

If motion or dragging still appears inactive in an existing browser tab, open `http://127.0.0.1:4214/en/?debug=physics` (or run `window.__bubbleDiagnostics()` in DevTools Console) and check `suspensionReasons`:
- `reduced-motion`: Windows "Animation effects" is off (`prefers-reduced-motion: reduce`).
- `desktop-motion-ineligible`: Browser content viewport is narrower than `62.01rem` (`992px`, e.g., high browser zoom) or shorter than `30rem` (`480px`).
- `no-fine-pointer`: Browser reports no fine pointer (`any-pointer: fine` false).
- `user-paused`: Motion was paused via the top-right control (dragging still remains enabled).
