# Step 08B — In-Place Animated Bubble Expansion and Physics Integration

## 1. Project context

Project: Manga Bubble Portfolio

Workspace:
C:\dev\manga-bubble-portfolio

Branch: main

Step 08 has implemented a working native JavaScript physics system for all eight bubbles, including the movable central Profile Bubble.

Current physics implementation includes:

- Fixed 120 Hz simulation.
- Collision restitution of 0.59.
- Mass-dependent collision response.
- Profile mass of 3 times the category bubble mass.
- Pointer dragging.
- Inertia.
- Damping.
- Anchor attraction.
- Boundary constraints.
- Reduced-motion support.
- Click versus drag detection.

Preserve this functionality.

## 2. Current design problem

The existing Step 07 preview architecture creates an undesirable interaction.

When the visitor clicks Projects, Education or another bubble:

- The original small bubble remains visible.
- A separate large preview bubble appears.
- All original bubbles are rearranged into a compact group on the left.
- The expanded preview always appears in a separate area on the right.

The result looks like a separate modal presentation instead of a natural transformation of the selected bubble.

The owner explicitly rejects this interaction design.

## 3. Owner-approved replacement behavior

The selected bubble itself must expand from its actual current position.

There must never be two visible copies of the same bubble.

The homepage should retain its natural floating composition, similar to the collapsed homepage shown in the owner's third screenshot.

The interaction should feel like a living physical bubble growing in size and pushing neighboring bubbles away.

This requirement applies to all eight bubbles, including the central Profile Bubble.

## 4. Preparation

- Read AGENTS.md.
- Inspect the Step 07 preview controller.
- Inspect all Step 08 physics modules.
- Inspect the current rendered homepage.
- Review the approved original manga concept.
- Review the owner's screenshots.
- Verify the current Git status.
- Preserve the existing Step 08 implementation and evidence.
- Do not discard, reset or overwrite unrelated changes.

Step 08 currently contains uncommitted changes. Treat this task as a focused refinement of Step 08 rather than an unrelated development stage.

## 5. Replace the separate preview architecture

Remove the current visual behavior that creates a separate expanded bubble alongside the original bubble.

The selected bubble must visually transform between:

- Collapsed state.
- Expanding state.
- Expanded state.
- Collapsing state.

Use a maintainable semantic HTML architecture.

A dedicated preview container or animation proxy may be used internally if necessary, but it must replace the original bubble visually and behave as one continuous object.

Do not introduce invalid nested buttons or links.

Exactly eight primary bubble bodies must remain in the physics system.

Do not create a ninth physics body for the expanded preview.

## 6. Expand from the actual current position

When the visitor clicks a bubble:

1. Read its actual current rendered position and physics state.
2. Use this position as the starting point of the expansion animation.
3. Expand the selected bubble smoothly from its existing dimensions.
4. Increase its diameter to approximately twice its collapsed diameter where sufficient space exists.
5. Introduce the preview content progressively.
6. Preserve the visual identity of the original bubble.

Do not reset the bubble to its original anchor before beginning the animation.

For example:

If the visitor drags Projects from the upper-right corner to the lower-left area, clicking Projects must expand it from the lower-left area.

It must not teleport to the right side of the screen.

This behavior is essential.

## 7. Dynamic expansion positioning

Keep the expanded bubble centered around its current position whenever possible.

If expanding at that position would cause clipping, move the bubble only as far as necessary to fit inside the available scene.

This correction must be smooth and animated.

Do not use a fixed expanded position.

Do not force all selected bubbles to expand on the right.

Do not automatically move the remaining bubbles into a left-side grid.

Account for:

- Actual viewport dimensions.
- Header boundaries.
- Scene boundaries.
- Bubble radius.
- Expanded content size.
- Other interactive controls.

If the available space cannot support the desired expanded diameter, adapt the size or presentation instead of clipping content.

## 8. Integrate expansion with the physics engine

The expanding bubble must participate in the existing collision system.

During expansion:

- Gradually increase its collision radius together with its visible radius.
- Allow neighboring bubbles to respond to the growing collision boundary.
- Push neighboring bubbles away naturally.
- Preserve mass-dependent collision behavior where appropriate.
- Apply controlled damping.
- Prevent excessive acceleration.
- Prevent persistent overlap.
- Prevent bubbles from escaping the scene.

Do not replace physical movement with an unrelated grid layout.

Keep neighboring bubbles as close as reasonably possible to their existing positions.

Use a stable temporary layout or constrained solver when the expanded geometry would otherwise become infeasible.

Do not allow the collision solver and anchor forces to fight each other indefinitely.

Once the expansion animation finishes, stabilize the selected bubble and surrounding layout for comfortable reading.

The selected bubble must not drift while the visitor is reading its content or interacting with its links.

## 9. Central Profile Bubble behavior

The Profile Bubble must remain fully movable in its collapsed state.

Clicking Profile must expand the existing Profile Bubble from its actual position.

If the profile has already been dragged away from the center, its expansion must begin from that displaced position.

Other bubbles must move naturally to accommodate it.

When Profile collapses, it should return to its original collapsed size and gradually move toward its central anchor.

Do not reintroduce a permanently fixed Profile Bubble.

Keep the existing neutral profile placeholder.

## 10. Expansion animation quality

The animation must look organic and polished.

Suggested timing:

- Initial expansion: approximately 450–650 ms.
- Preview content entrance: approximately 150–250 ms, coordinated with the expanding container.
- Collapse: approximately 350–500 ms.

These are initial tuning targets, not mandatory values.

Adjust based on actual visual inspection.

Use:

- Smooth acceleration and deceleration.
- Continuous position and size interpolation.
- Subtle elastic easing where stable.
- Progressive content appearance.
- Manga-style reflective highlights.
- Consistent outline thickness.
- Subtle manga action accents if appropriate.

Avoid:

- Teleportation.
- Instant duplication.
- Abrupt layout changes.
- Aggressive bouncing.
- Flashing.
- Text appearing before enough space exists.
- Large empty gaps caused by unnecessary layout rearrangement.
- Changes that make the interface feel like a generic modal.

The transition should look like the actual bubble is growing.

## 11. Expanded bubble appearance

Preserve the approved visual language:

- Lavender glass-like surfaces.
- Category-specific subtle colors.
- Dark manga ink outlines.
- White glossy reflections.
- Halftone shading.
- Elegant italic headings.
- Manga brush-stroke accents.
- Original campus background.

The expanded bubble must contain:

- Existing category icon.
- Category heading.
- Short description.
- Existing preview information.
- Working detail links.
- View Full Page or View All Projects action.
- Clearly visible close control.

The selected bubble must retain its recognizable visual appearance throughout the transition.

Do not replace it with a generic white rectangular card on desktop.

## 12. Collapse behavior

When the visitor closes an expanded bubble:

1. Fade out or smoothly hide the preview content.
2. Gradually reduce the selected bubble to its original collapsed diameter.
3. Reduce its collision radius accordingly.
4. Allow surrounding bubbles to return naturally toward their original positions.
5. Restore the collapsed visual content.
6. Restore keyboard focus appropriately.
7. Resume autonomous floating when motion is enabled.

The closing animation must reverse the opening interaction naturally.

Do not instantly reset every bubble's position.

Do not recreate the entire homepage layout unnecessarily.

## 13. Switching between bubbles

Only one bubble may be expanded at a time.

When the visitor selects another bubble:

- Safely collapse the currently expanded bubble.
- Expand the newly selected bubble from its current position.
- Keep the transition visually continuous.
- Prevent duplicated bubbles.
- Prevent broken physics state.
- Preserve correct focus behavior.

Handle rapid repeated selection and closing.

Interrupted animations must continue from the current interpolated state rather than restarting from unrelated positions.

## 14. Preserve dragging and existing functionality

All eight collapsed bubbles must remain draggable on supported layouts.

Preserve:

- Pointer Events.
- Pointer capture.
- Click versus drag detection.
- Inertia.
- Anchor attraction.
- Mass-dependent collisions.
- Velocity limits.
- Damping.
- Motion pause and resume.
- Existing navigation.
- Working preview links.
- Keyboard interaction.
- Script-free navigation.

The expanded bubble should remain stable for reading.

Do not initiate dragging when the visitor interacts with links, text selection or the close control inside an expanded bubble.

A click immediately after a completed drag must still work correctly.

## 15. Responsive behavior

Desktop:

- Use genuine in-place circular expansion.
- Preserve the natural floating composition.
- Move neighboring bubbles only as needed.
- Avoid duplicated visual elements.
- Keep the expanded bubble within the scene.

Tablet:

- Use in-place expansion when sufficient space exists.
- Adapt bubble sizes and movement.
- Preserve stable navigation.

Mobile:

- Expand the selected bubble within its existing position in the page flow where practical.
- Allow a curved, manga-styled expanded shape when a perfect circle cannot contain the content.
- Do not force an unusable desktop physics arrangement.
- Preserve native scrolling.
- Keep all links and close controls accessible.

Test:

- 1920 × 1080.
- 1440 × 900.
- 768 × 1024.
- 375 × 812.
- 320 × 640.

## 16. Accessibility

Preserve and verify:

- Keyboard activation.
- Visible focus indicators.
- Appropriate expanded-state attributes.
- Escape to close.
- Focus restoration.
- Accessible control names.
- Logical keyboard navigation.
- No inaccessible duplicate controls.
- No invalid nested interactive elements.
- Reduced-motion support.
- Navigation without JavaScript.

When reduced motion is enabled, use immediate or minimal-motion state changes while maintaining identical functionality.

Do not expose decorative animation proxies to assistive technology.

## 17. Verification

Repeat all previous Step 07 and Step 08 regression tests.

Add specific tests for:

1. All eight bubbles expand from their actual positions.
2. No duplicate selected bubble is visible.
3. No additional physics body is created.
4. Projects expands after being dragged to a different location.
5. Education expands after being dragged to a different location.
6. Profile expands after being dragged away from the center.
7. Expanded collision radius follows the visible size.
8. Neighboring bubbles respond naturally to expansion.
9. The expanded bubble remains within scene boundaries.
10. The remaining bubbles do not snap into a left-side grid.
11. Expanded content remains stable during reading.
12. Closing reverses the expansion smoothly.
13. Neighboring bubbles return toward their anchors.
14. Rapid switching remains stable.
15. Interrupted animations remain stable.
16. Resize during expansion is handled safely.
17. Escape closes the selected bubble.
18. Keyboard focus is restored correctly.
19. Reduced motion works.
20. All existing preview links work.
21. All existing routes remain accessible.
22. All eight collapsed bubbles remain draggable.
23. Normal clicks and drags remain distinguishable.
24. No persistent bubble overlap.
25. No unexpected horizontal overflow.
26. No clipped preview content.
27. No browser console errors.
28. No failed network requests.

Test actual behavior in the browser.

Do not rely only on source-code inspection.

Run the production build and git diff --check.

## 18. Visual refinement and evidence

Perform up to three focused refinement passes using actual browser inspection.

Capture screenshots of:

- Collapsed homepage.
- Projects expanded from its default position.
- Projects expanded after being dragged to another position.
- Education expanded from its own position.
- Profile expanded after being dragged.
- Skills expanded.
- Mobile expanded state.

Capture a real browser demonstration, if possible, showing:

1. Floating bubbles.
2. Dragging Projects to a different position.
3. Clicking Projects.
4. Projects growing from that exact position.
5. Neighboring bubbles moving away.
6. Preview information appearing.
7. Closing Projects.
8. Selecting and expanding Education.
9. Dragging and expanding the Profile Bubble.

A static screenshot alone cannot demonstrate correct animation continuity.

Preserve actual evidence.

## 19. Documentation

Create or update:

- docs/08-bubble-physics/in-place-expansion.md
- docs/08-bubble-physics/verification.md
- docs/08-bubble-physics/screenshots/
- docs/ai-evidence/08b-in-place-expansion-prompt.md

Update the development log, affected requirements and AI evidence index.

Document the owner-requested correction:

The separate preview bubble and left-side rearrangement were rejected. The selected bubble must physically expand from its actual current position without visual duplication.

Preserve the previous implementation evidence and describe why it was changed.

Record discovered defects, corrections and actual verification results.

## 20. Restrictions

- Preserve the approved manga background.
- Preserve the Impeccable design foundation.
- Preserve all existing physics functionality.
- Preserve the movable central Profile Bubble.
- Do not introduce unnecessary runtime dependencies.
- Do not add personal photographs or personal information.
- Do not redesign unrelated internal pages.
- Do not implement full localization yet.
- Do not modify experimental branches.
- Do not deploy.
- Do not commit or push automatically.
- Do not begin Step 09.
- Do not fabricate verification evidence.

## 21. Definition of Done

The task is successful only when clicking a bubble makes that same bubble visibly grow from its actual current position, while neighboring bubbles naturally make room for it.

The original small bubble must not remain visible as a duplicate.

There must be no separate right-side preview layout on desktop.

The expanded content must remain readable, stable and fully functional.

Closing must smoothly restore the original bubble size and natural floating arrangement.

All existing physics, accessibility, navigation and responsive functionality must remain working.

## 22. Final response

Report:

1. How the previous preview architecture was replaced.
2. How in-place expansion works.
3. How the growing collision radius interacts with other bubbles.
4. How displaced bubbles expand from their current positions.
5. How animations and interrupted transitions are handled.
6. Changed files.
7. Actual test results.
8. Discovered defects and corrections.
9. Actual browser screenshots.
10. Browser demonstration recording.
11. Local preview URL.
12. Remaining limitations.
13. Proposed Git commit message.

Suggested commit message:

feat: add seamless in-place bubble expansion with dynamic physics collisions

Stop after Step 08B and wait for owner review.
# Agent Handover — Codex to Antigravity

You are taking over the Manga Bubble Portfolio project previously developed using Codex.

Workspace:
C:\dev\manga-bubble-portfolio

Before implementing the task below:

1. Read AGENTS.md, README.md, development logs, architecture documentation and acceptance criteria.
2. Inspect the existing Git history, tags and uncommitted Step 08 changes.
3. Preserve all existing working functionality and development evidence.
4. Do not recreate the project from scratch.
5. Understand the existing physics engine and preview controller before modifying them.
6. Use browser inspection and actual interaction testing to verify animation quality.
7. Record Antigravity as the AI development tool for this stage in the AI evidence documentation.
8. Preserve the exact prompt, actual response, screenshots, browser recordings and verification results.
9. Do not reset, discard or overwrite existing Codex changes.

Continue with the following Step 08B implementation requirements.
