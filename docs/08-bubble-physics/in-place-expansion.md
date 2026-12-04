# Step 08B — In-Place Animated Bubble Expansion and Physics Integration

## Owner-requested architectural correction

During review of Step 08, the owner rejected the separate preview layout inherited from Step 07:

- Selecting a bubble previously left the original collapsed bubble visible alongside a second, separate large preview bubble.
- All eight collapsed bubbles snapped into a compact three-column grid on the left while the expanded preview always appeared in a separate column on the right.
- That presentation behaved like an external modal panel rather than a living physical transformation of the selected bubble.

In Step 08B, the separate right-side preview layout is replaced by genuine **in-place bubble expansion** integrated directly with the 8-body physics engine.

## How the previous architecture was replaced

1. **Single continuous visual object per bubble**:
   - The `.bubble-layout[data-expanded]` left-column compact grid and right-column preview split were removed from `src/styles/bubble-preview.css`.
   - When a visitor activates any of the eight `<button class="bubble" data-bubble="...">` triggers, `src/interaction/bubble-preview.mjs` hides that trigger (`button.hidden = true`) and mounts the semantic `<section id="bubble-preview" class="bubble-preview">` directly inside that bubble's own `<li>` container (`li.append(panel)`).
   - Because `<button class="bubble">` and `<section id="bubble-preview">` are siblings inside `<li>` and never nested inside each other, HTML semantics remain valid with zero nested buttons or links and zero duplicated visual bubbles.
2. **Preserved eight-body solver**:
   - `src/interaction/bubble-simulation.mjs` retains exactly eight primary physics bodies (`about`, `projects`, `skills`, `education`, `achievements`, `activities`, `future`, `contact`). No ninth physics body is created.

## Dynamic in-place positioning and physics collision coupling

1. **Actual current position origin**:
   - On selection, `expandBubble(sectionId, token)` in `src/interaction/bubble-physics.mjs` reads the body's live physics coordinates `(body.x, body.y)` and current `body.radius` without resetting to `(body.anchorX, body.anchorY)`.
   - If `Projects`, `Education`, or the central `Profile` (`about`) bubble was dragged elsewhere in the scene, expansion starts from that exact displaced position.
2. **Minimal boundary clamping**:
   - Target expanded radius aims for approximately twice the collapsed diameter (`4 * baseRadius` diameter, bounded to section-appropriate readable minimums and scene limits).
   - `computeTargetCenter()` keeps the expanded bubble centered on `(body.x, body.y)` unless expanding there would clip against the scene walls or overlap the top-right motion control, shifting the center smoothly only as far as required.
3. **Synchronized visible and collision radius**:
   - Over a `540 ms` expansion curve (`easeOutBack` on radius with subtle manga elasticity, `easeInOutCubic` on boundary-clamped center), `body.radius` updates every animation frame and writes matching inline `width` and `height` (`2 * body.radius`) to the selected `<li>` layer.
   - The expanding body is marked `pinned = true` so its center remains steady against reaction impulses while `resolveCollision()` pushes neighboring bubbles away naturally according to inverse mass (`Profile` retains mass `3`, categories mass `1`).
   - While a bubble is expanded, neighboring bubbles use damped, zero-restitution contacts (`expandDamping = 14.5`) with suspended anchor pull so they never fight the expanded boundary or jitter during reading.
4. **Smooth collapse, tangential return, and interrupted transitions**:
   - Closing (`420 ms` `easeInOutCubic`) fades preview content out first, unpins the body, interpolates `body.radius` back to `body.baseRadius`, restores the collapsed `<button>`, returns keyboard focus to the trigger, and resumes autonomous floating and anchor attraction.
   - A tangential glide term around the heavy central `Profile` body prevents a bubble dragged to the far side of `Profile` from stalling dead-center behind `Profile` when returning to its anchor.
   - Rapidly switching to another bubble moves the previously open/expanding body into `collapsingMap` from its exact current interpolated radius while immediately expanding the newly selected bubble from its current position.

## Responsive behavior

- **Desktop (`>= 68rem` wide, `>= 42rem` tall, fine pointer)**: Full autonomous floating, pointer dragging, and circular in-place expansion with live neighbor collision displacement.
- **Tablet (`46rem` to `67.99rem`, e.g. `768 × 1024`)**: Spatial bubble composition without autonomous drift; selecting any bubble expands it circularly in place and displaces neighboring bubbles cleanly within the scene.
- **Mobile (`< 46rem`, e.g. `375 × 812` and `320 × 640`)**: Retains the two-column touch-friendly flow layout and native vertical scrolling; selecting a bubble expands its own `<li>` slot in place (`grid-column: 1 / -1`) with a curved manga bubble frame while hiding its collapsed trigger.
