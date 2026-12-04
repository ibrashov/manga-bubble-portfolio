# Step 08 — Implementation response

All eight bubbles now float and drag on supported desktop layouts. The Profile is a dynamic body with mass 3, a stronger central spring and two-way collision response. Controlled inertia and damped anchor attraction return the bubbles toward the Impeccable composition. Tablet and phone layouts keep their stable grid and scrolling. All eight previews and ordinary links remain available.

The implementation uses a native 120 Hz circle solver, a Pointer Events adapter and one responsive animation controller. Preview state and focus still belong to the Step 07 controller. User pause, keyboard focus, reduced motion and visibility suspend motion as appropriate. No dependency or artwork change was needed.

Eleven deterministic tests passed. Local Edge verified all eight real drags, both Profile collision directions, native clicks immediately after dragging, preview and keyboard behavior, five viewports, mobile touch scrolling and script-free navigation. The renderer and gesture fixes are recorded with the measured frame cadence, ten screenshots and the actual browser recording. [Verification and evidence](../08-bubble-physics/verification.md)

Local preview is at `http://127.0.0.1:4210/en/`. Proposed commit message is `feat: add physics-based movement and dragging for all eight bubbles`. Step 08 is pending owner review.
