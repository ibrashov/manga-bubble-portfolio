# Step 08 design decisions

| Approach | Advantages | Trade-offs |
| --- | --- | --- |
| Native JavaScript, selected | Eight circles require only 28 pair checks per contact sweep. Exact integration with existing buttons, capture and preview lifecycle. Zero added runtime dependencies. | The repository owns collision math, timing discipline and numerical tests. |
| D3-force | Useful collision and anchor primitives for force-directed layouts. | A force-layout dependency would require extra work for collision impulses, mass and release behavior. |
| Matter.js | Mature rigid-body primitives, collisions and world management. | Adds a larger dependency and configuration surface than the eight circular, nonrotating bodies require. |

Use fine-pointer desktop physics and retain responsive static fallbacks. A tablet grid has limited space between targets, and touch movement shares gestures with scrolling. Keep the motion state and position writes separate from the preview renderer so the existing layout, focus and transitions remain independently verifiable. Preserve the fixed-center proposal in Step 03 history and record the owner-approved change in the [requirements trace](requirements-change.md).
