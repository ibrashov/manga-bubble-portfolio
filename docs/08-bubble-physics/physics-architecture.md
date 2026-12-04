# Physics architecture

| Module | Responsibility |
| --- | --- |
| `src/interaction/bubble-simulation.mjs` | Pure 8-body state, spring integration, tangential Profile return glide, pinned in-place expansion contacts, pairwise mass-weighted collisions, bounds and resize rebasing |
| `src/interaction/bubble-drag.mjs` | Pointer identity, capture, threshold, offset, release velocity, cancellation and matching pointer-click suppression |
| `src/interaction/bubble-physics.mjs` | Measures collapsed bounds, owns one requestAnimationFrame loop, interpolates in-place expansion/collapse radii and boundary-safe centers, renders position offsets and responds to layout, focus and motion preferences |
| `src/interaction/bubble-preview.mjs` | Semantic button enhancement, in-place preview mounting inside the selected `<li>`, progressive content reveal, focus handling and Escape/Close transitions |
| `src/styles/bubble-motion.css` | Motion control appearance and grab feedback |

All forces are integrated at 120 Hz with bounded elapsed time. The scene measures CSS layout on startup and resize. Continuous frames write only position offsets. The list items own the separate CSS translate property, while the preview panel owns its existing scale and opacity transitions. The preview controller synchronously signals layout changes. Opening clears motion offsets before compact layout rendering. Closing remeasures the collapsed layout and resumes when the motion, focus and visibility gates allow it.

The pointer controller records the pointer-to-center offset and uses capture once movement crosses 7 CSS px. It prevents only the click associated with the dragged pointer; keyboard activation and a fresh press remain usable. The 90 ms release sample age controls velocity blending. Dragged circles remain part of the same mass-weighted solver and exchange forces with the other seven circles. Touch contacts keep the browser's native scrolling.

Full physics requires a fine pointer, at least 68 rem viewport width and at least 42 rem viewport height. The 768 × 1024 tablet and two phone viewports use the stable grid. Reduced motion switches to static mode and preserves previews. Temporary pauses stop the animation frame loop. True desktop geometry changes reconstruct anchors and preserve offsets and velocities. A mode change to the static or expanded layout ends the gesture.
