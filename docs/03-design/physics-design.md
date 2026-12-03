# Physics options

| Criterion | CSS floating | D3-force | Matter.js |
| --- | --- | --- | --- |
| Appearance | Gentle repeating drift | Organic layout with anchor pull | Rich rigid-body response |
| Complexity | Low, design safe lanes | Medium, tune and bound the force layout | High, manage world, bodies, constraints and timing |
| Performance | Low overhead with a few transforms, verify on target devices | Modest for seven nodes if ticks pause offscreen | More simulation work and testing for little portfolio benefit |
| Dependencies | None | One force library candidate | Full physics engine candidate |
| Collisions | None, use pre-separated lanes and bounded offsets | Radius-based collision with padding and boundary projection | Rigid-body contacts and walls |
| Responsiveness | Easy to disable and reflow | Reinitialize anchors or use static layout on resize | Resize bodies and world boundaries |
| Accessibility | Freeze or disable via preference and interaction | Control through adapter and keep DOM stable | Extra work to suppress bounce, rotation and input capture |
| Maintainability | Simple initial option | Encapsulate force tuning and layout policy | Most configuration and regression surface |

Iteration 1 uses static anchors. The first visual prototype may add CSS drift using non-overlapping movement envelopes. Later, trial D3-force behind BubblePhysicsAdapter. Fix the central profile at scene center and treat its exclusion radius as a stationary obstacle. Pull each bubble toward an anchor, add padded collisions, clamp positions to scene bounds and cap velocity. If seven padded bubbles cannot fit, disable drift and switch to the static layout.

Use screen position only. Keep content upright and outside simulation rotation. Pause motion during pointer interaction, keyboard focus or an expanded preview. Expanded previews use layout coordinates and stay outside simulation. Dampen velocity, discard stale coordinates after viewport changes, and stop work while the scene is offscreen, the document is hidden or reduced motion is enabled. Check overlap, control hit targets and scrolling at target widths. Measure performance according to AC-10. Proposed behavior remains untested.
