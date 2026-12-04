# Step 08 — Physics-Based Interactive Manga Bubble Navigation

## 1. Project context

Project: Manga Bubble Portfolio

Workspace:
C:\dev\manga-bubble-portfolio

Branch: main

Previous baseline:
v0.4.0-interactive-bubbles

Official university assignment:
C:/Users/Ануар/Downloads/Lesson #14 - Software Engineering - TSIS #01.pdf

The current website uses:

- A dependency-free Node.js static build.
- Semantic HTML.
- Plain CSS.
- Modular client-side JavaScript.
- The selected Impeccable design foundation.
- An approved original manga campus background featuring KBTU-inspired architecture, Almaty mountains and sakura blossoms.
- Eight interactive bubbles with expandable previews.
- Static detailed pages.
- Keyboard navigation and reduced-motion support.
- Functional navigation without JavaScript.

## 2. Owner priorities

The final website must combine two equally important objectives:

1. Fully working, reliable functionality.
2. Exceptional, original and polished visual design.

Neither objective should be sacrificed for the other.

Personal photographs, personal dates, final biography and unconfirmed personal information are intentionally deferred.

Preserve the neutral profile placeholder and existing draft content.

## 3. Current objective

Implement Step 08: a complete physics-based interactive bubble navigation system.

All eight bubbles must participate in the physics simulation:

- About Me / Profile.
- Projects.
- Skills.
- Education.
- Achievements.
- Activities.
- Future Plans.
- Contact.

The central Profile Bubble must not be fixed.

Every bubble must support movement, dragging, collision response, inertia, damping and attraction toward its original position when physics is enabled.

Preserve all existing Step 07 functionality.

## 4. Preparation

Before implementation:

1. Read AGENTS.md.
2. Read the existing requirements and acceptance criteria.
3. Review the Step 03 architecture and physics design decisions.
4. Review the Step 07 interaction controller.
5. Inspect the current application source code.
6. Inspect the actual rendered homepage.
7. Inspect the approved original manga concept reference in docs/references/.
8. Verify the current Git branch, tags and working tree.
9. Confirm that Step 07 is committed and preserved under v0.4.0-interactive-bubbles.
10. Identify the requirements and acceptance criteria affected by this implementation.

If Step 07 remains uncommitted, report the situation instead of mixing development stages.

Document the owner-requested change that the central Profile Bubble must also be movable.

Preserve the original requirements baseline and record any affected requirement changes separately.

## 5. Physics architecture

Evaluate the following implementation approaches:

- Native JavaScript physics engine.
- D3-force.
- Matter.js.

Prefer a lightweight native JavaScript implementation if it can satisfy the functional, visual and stability requirements.

The simulation contains only eight movable bodies, so a large physics engine may be unnecessary.

Document:

- Selected implementation approach.
- Alternative approaches.
- Advantages and disadvantages.
- Performance considerations.
- Maintainability considerations.
- Reasons for the final decision.

Use a modular architecture that separates:

- Physics simulation.
- Bubble position and velocity state.
- Collision detection and response.
- Pointer interaction.
- Preview expansion controller.
- Content data.
- Navigation.
- Accessibility controls.
- Visual styling.

Use requestAnimationFrame with time-aware simulation updates.

Use a fixed simulation timestep or another stable time-integration approach where appropriate.

Handle large frame-time differences safely.

Do not use uncontrolled setInterval loops.

All bubbles must remain real semantic HTML elements.

Do not replace the website interface with a canvas-only implementation.

Avoid unnecessary runtime dependencies.

## 6. Physics movement

Implement realistic, controlled movement for all eight bubbles.

Each bubble should have:

- Current position.
- Original anchor position.
- Horizontal and vertical velocity.
- Collision radius or appropriate collision geometry.
- Physical mass.
- Damping.
- Attraction toward its anchor.
- Maximum velocity.

Implement the following mechanics.

### 6.1 Gentle floating

All bubbles should move subtly and naturally when physics is enabled.

The movement should resemble lightweight floating bubbles.

Avoid chaotic movement, repetitive mechanical patterns and excessive displacement.

The animation should complement the manga atmosphere.

### 6.2 Anchor attraction

Every bubble must have an original anchor position based on the existing approved homepage composition.

After interaction, bubbles should gradually return toward their original locations.

The original positions must preserve:

- Central profile dominance.
- Projects category emphasis.
- Balanced surrounding category positions.
- Readability.
- Visual hierarchy.

Bubbles must not become permanently displaced.

### 6.3 Damping

Apply damping to gradually reduce movement speed.

Prevent endless oscillation, excessive bouncing and unstable motion.

### 6.4 Inertia

When a dragged bubble is released, it should continue moving briefly according to its release velocity.

The movement must gradually slow down.

Avoid sudden stopping unless required for accessibility or preview interaction.

### 6.5 Velocity limits

Apply safe maximum velocity limits.

Prevent bubbles from accelerating excessively after repeated interactions.

### 6.6 Collision detection

Detect collisions between every pair of bubbles.

All eight bubbles must participate in collision detection, including the central Profile Bubble.

Prevent persistent visual overlap and bubbles passing through one another.

Use collision geometry that reasonably matches the actual visible bubble shapes.

### 6.7 Collision response

When two bubbles collide, they should naturally push each other away.

Collision response must consider the mass and velocity of both bubbles.

Use controlled restitution and appropriate positional correction to prevent persistent penetration.

Avoid unstable collision chains, jitter and excessive bouncing.

### 6.8 Boundary constraints

All bubbles must remain inside the valid homepage interaction area.

Prevent bubbles from:

- Leaving the visible scene.
- Entering the header.
- Covering essential navigation.
- Disappearing behind the viewport boundary.
- Obstructing unrelated page controls.

Recalculate boundaries when the viewport or scene dimensions change.

## 7. Movable central Profile Bubble

The central Profile Bubble is the largest and most important element of the homepage.

It must participate fully in the physics system.

Implement:

- Gentle floating movement.
- Pointer dragging.
- Collision detection.
- Collision response.
- Inertia after release.
- Damping.
- Velocity limits.
- Boundary constraints.
- Attraction toward its original central anchor.

The central bubble should have greater physical mass than the smaller category bubbles.

Use approximately three times the mass of a typical category bubble as an initial tuning value.

Adjust the final mass according to actual browser testing.

The larger mass should make the profile bubble feel slightly heavier, but it must remain responsive and easy to drag.

Use stronger central anchor attraction where appropriate so the profile gradually returns to its dominant position.

Dragging the central Profile Bubble should naturally push surrounding bubbles away.

Smaller category bubbles must also be capable of moving the central Profile Bubble through collision response.

Collision response must be bidirectional.

Do not permanently lock the central bubble's position.

Preserve its existing visual size, neutral profile placeholder and expandable About Me preview.

## 8. Initial physics tuning

Start with a calm, elegant movement profile.

Suggested relative tuning direction:

- Anchor attraction: low to moderate, approximately 25%.
- Collision restitution: approximately 0.59.
- Autonomous floating intensity: low, approximately 17%.
- Profile mass: approximately 3 times a typical category bubble.
- Damping: sufficient to produce smooth settling.
- Maximum velocity: controlled and suitable for the scene.

These values are initial tuning targets, not a mandatory physical unit system.

Convert them into meaningful engine parameters and document the actual numerical values, units and rationale.

Adjust the parameters after inspecting the real website.

Prioritize:

- Smooth movement.
- Stable collisions.
- Natural inertia.
- Readable navigation.
- Professional appearance.
- Predictable interaction.

Avoid aggressive movement that distracts users from the portfolio content.

## 9. Pointer dragging

Implement pointer dragging for all eight bubbles.

Users must be able to select and move any bubble, including the central Profile Bubble.

Support:

- Mouse input.
- Trackpad input.
- Pointer Events.
- Suitable touch interaction where practical.

Requirements:

- The selected bubble follows pointer movement smoothly.
- Surrounding bubbles respond naturally through collisions.
- Release velocity produces controlled inertia.
- The released bubble gradually returns toward its anchor.
- Dragging remains bounded by the valid scene area.
- Interrupted interactions are handled safely.

Use pointer capture where appropriate.

Handle:

- pointerdown.
- pointermove.
- pointerup.
- pointercancel.
- lostpointercapture.

Support dragging from different positions inside the bubble without unnecessary jumping.

Do not interfere with normal page scrolling.

On mobile devices, prioritize reliable navigation and scrolling over desktop-style dragging.

## 10. Click versus drag detection

Every bubble must retain its existing click-to-expand behavior.

Distinguish ordinary clicks from dragging using an appropriate movement threshold.

Expected behavior:

- A normal click opens the bubble preview.
- A drag moves the bubble without opening its preview.
- Releasing a dragged bubble does not accidentally trigger navigation.
- Keyboard activation continues to open previews.
- Rapid pointer interactions do not corrupt the interaction state.

Test this behavior independently for the central Profile Bubble and category bubbles.

Do not introduce unreliable time-based click suppression.

## 11. Integration with Step 07 bubble expansion

The existing Step 07 preview controller must remain the source of truth for expanded state.

When a bubble is selected:

1. Safely suspend physics updates.
2. Preserve the selected bubble interaction.
3. Transition into the existing expanded preview layout.
4. Prevent moving bubbles from obstructing the preview.
5. Preserve readable content and working links.
6. Maintain keyboard focus and accessibility.

The selected bubble should visually transition from its current state into the expanded presentation where practical.

Do not allow physics transforms and expansion animations to overwrite or conflict with each other.

Use separate position and animation layers where necessary.

When an expanded preview closes:

- Restore the collapsed composition safely.
- Resolve potential overlaps.
- Restore keyboard focus appropriately.
- Resume physics only when motion is enabled.
- Avoid sudden jumps.

Preserve:

- One expanded bubble at a time.
- Close controls.
- Escape behavior.
- Focus restoration.
- Rapid switching.
- Learn More links.
- Existing project navigation.
- Ordinary navigation without JavaScript.

Test opening and closing previews while bubbles are moving and immediately after dragging.

## 12. Responsive physics

### Desktop

Provide the full physics experience where sufficient space is available:

- Eight movable bubbles.
- Gentle floating.
- Dragging.
- Collision response.
- Inertia.
- Anchor attraction.
- Movable central Profile Bubble.
- Working expanded previews.

### Tablet

Adapt the physics system to the available space.

Use:

- Reduced movement ranges.
- Responsive collision boundaries.
- Stable anchor positions.
- Suitable bubble sizes.

Disable physics if the layout cannot safely support movement.

Do not allow labels or controls to become clipped.

### Mobile

Prioritize usability.

A stable bubble layout is acceptable as the default mobile presentation when continuous physics would interfere with scrolling or readability.

Enable touch dragging only where it can be implemented reliably without blocking normal scrolling.

Preserve all eight expandable previews.

Do not force the desktop physics layout onto narrow screens.

### Responsive recalculation

Recalculate relevant positions and boundaries after:

- Viewport resizing.
- Device orientation changes.
- Scene resizing.
- Changes between desktop and mobile layouts.
- Expanded and collapsed state transitions.

Test the following viewport sizes:

- 1920 × 1080.
- 1440 × 900.
- 768 × 1024.
- 375 × 812.
- 320 × 640.

## 13. Accessibility and motion controls

Physics must enhance the website rather than become a requirement for accessing its content.

Implement an accessible motion control that allows users to pause and resume bubble movement.

The control must visually match the existing manga design.

Use clear accessible labels and prepare translation keys for future KZ, RU and EN localization.

Support prefers-reduced-motion.

When reduced motion is requested:

- Disable continuous floating.
- Disable unnecessary movement animations.
- Preserve normal navigation.
- Preserve all expandable previews.
- Keep controls stable.

When a bubble receives keyboard focus, stabilize the interaction area so movement does not interrupt navigation.

Preserve:

- Visible focus indicators.
- Keyboard activation.
- Logical focus order.
- Escape behavior.
- Focus restoration.
- Accessible control names.
- Conventional navigation.
- Script-free fallback.

Pause unnecessary physics updates when the page is hidden.

Manage animation loops and event listeners correctly.

Avoid multiple simultaneous animation loops.

Do not add inaccessible or decorative-only controls.

## 14. Visual design requirements

Preserve the selected Impeccable visual foundation and the approved original manga campus background.

Maintain:

- Glossy lavender bubble surfaces.
- Dark manga ink outlines.
- White reflective highlights.
- Halftone shading.
- Elegant typography.
- Existing visual hierarchy.
- Projects emphasis.
- Central profile dominance.
- Original campus artwork.

The movement should make the interface feel alive, polished and memorable.

Avoid making it look like a generic physics playground or children's game.

Use appropriate hover and drag feedback.

A dragged bubble may receive subtle visual emphasis through:

- Slightly stronger highlights.
- A controlled shadow adjustment.
- Small scale changes where they do not conflict with collision geometry.
- Appropriate cursor feedback.

Do not introduce excessive glow, flashing, chaotic movement or distracting effects.

The physics should feel integrated into the illustrated manga world.

Do not add decorative particles, animated sakura petals, background parallax or unrelated redesign during this stage.

These improvements belong to Step 09 — Premium Visual Design.

## 15. Implementation and refinement

Complete an initial implementation.

Then inspect the actual browser-rendered website and perform up to three focused refinement passes if necessary.

Inspect:

- Naturalness of movement.
- Central bubble dragging.
- Category bubble dragging.
- Collision response.
- Inertia.
- Return to anchor positions.
- Bubble stability.
- Visual quality.
- Expansion integration.
- Responsive behavior.
- Keyboard accessibility.
- Mobile scrolling.

Do not rely exclusively on source-code inspection.

Do not declare the implementation successful if significant visible physics problems remain.

If the native implementation cannot satisfy the requirements reliably, document the problem and evaluate an appropriate alternative before adding dependencies.

## 16. Automated physics tests

Create repeatable automated tests using deterministic initial conditions where practical.

Test at least:

1. Physics simulation initialization.
2. Initialization of all eight movable bodies.
3. Valid starting coordinates.
4. Valid masses and radii.
5. Category-to-category collisions.
6. Category-to-profile collisions.
7. Bidirectional collision response.
8. Mass-dependent movement.
9. Central Profile Bubble displacement.
10. Velocity limits.
11. Damping.
12. Anchor attraction.
13. Central anchor attraction.
14. Return toward original positions.
15. Boundary constraints.
16. Collision positional correction.
17. Handling of coincident bubble positions.
18. Handling of large frame-time differences.
19. Stable simulation over an extended period.
20. Absence of non-finite coordinates and velocities.
21. Behavior after scene resizing.
22. Physics suspension and resumption.

Use appropriate numerical tolerances.

Do not create tests that pass without verifying actual behavior.

## 17. Browser interaction tests

Repeat all existing Step 07 regression checks.

Additionally verify:

1. All eight bubbles move when physics is enabled.
2. The central Profile Bubble can be dragged.
3. Every category bubble can be dragged.
4. Dragging the profile pushes surrounding bubbles.
5. Smaller bubbles can move the profile through collisions.
6. Bubbles remain inside the scene.
7. Bubbles gradually return toward their original anchors.
8. Inertia works after release.
9. Normal clicks open previews.
10. Dragging does not accidentally open previews.
11. Pointer cancellation is handled safely.
12. Opening a preview suspends physics appropriately.
13. Closing a preview safely restores movement.
14. Rapid preview switching remains stable.
15. Pause and resume controls work.
16. Reduced-motion mode works.
17. Keyboard-focused controls remain stable.
18. Keyboard activation works.
19. Focus restoration works.
20. Viewport resizing works.
21. Mobile scrolling remains functional.
22. Hidden-page physics suspension works where testable.
23. Navigation without JavaScript remains functional.
24. All existing routes remain accessible.
25. Project detail pages support direct access and reload.
26. No unexpected horizontal overflow.
27. No clipped bubble labels.
28. No persistent visual bubble overlap.
29. No browser console errors.
30. No failed network requests.

Test actual behavior across the five required viewport sizes.

## 18. Performance verification

Measure the actual implementation where reliable tools are available.

Record:

- Production build size.
- JavaScript bundle size.
- CSS size.
- Runtime dependency count.
- Animation frame timing.
- Observed frame stability.
- Long-running simulation behavior.
- Browser console results.

Measure animation performance over a meaningful interval.

Distinguish measured FPS from theoretical refresh rates.

Do not invent Lighthouse results, FPS measurements, device results or performance scores.

If a measurement cannot be performed, mark it as unverified.

Avoid unnecessary DOM measurements inside each animation frame.

Prefer efficient position updates and avoid layout thrashing.

Ensure the physics loop does not continue consuming resources unnecessarily while paused.

## 19. Documentation and AI evidence

Create:

- docs/08-bubble-physics/implementation-summary.md
- docs/08-bubble-physics/physics-architecture.md
- docs/08-bubble-physics/physics-parameters.md
- docs/08-bubble-physics/design-decisions.md
- docs/08-bubble-physics/verification.md
- docs/08-bubble-physics/requirements-change.md
- docs/08-bubble-physics/screenshots/
- docs/ai-evidence/08-bubble-physics-prompt.md

Update:

- Development log.
- Requirements implementation status.
- Requirements traceability records.
- AI evidence index.

Preserve the exact prompt and available full AI response.

Record:

- Actual AI tool and model if visible.
- Date.
- Implementation approach.
- Architecture decisions.
- Actual physics parameters.
- Reasons for parameter choices.
- Commands executed.
- Dependencies.
- Expected and observed test results.
- Discovered defects.
- Corrections made.
- Verification evidence.
- Remaining limitations.

Explicitly document the owner's decision to make the central Profile Bubble movable.

Do not overwrite or silently rewrite historical requirements evidence.

## 20. Screenshots and demonstration evidence

Capture actual browser screenshots showing:

1. Desktop initial physics-enabled composition.
2. Central Profile Bubble displaced from its original position.
3. A category bubble being displaced.
4. Bubble collision interaction where visually observable.
5. Central Profile Bubble returning toward its anchor.
6. Expanded Projects preview.
7. Expanded About Me preview.
8. Physics paused state.
9. Tablet layout.
10. Mobile layout.

Static screenshots alone are not sufficient evidence of animation quality.

If browser recording tools are available, capture a short actual demonstration showing:

- Gentle floating.
- Category bubble dragging.
- Central Profile Bubble dragging.
- Bidirectional collision response.
- Inertia.
- Return toward anchors.
- Preview expansion.
- Pause and resume.

Save the recording as development evidence.

Do not include development recordings in the deployed website build.

Do not fabricate screenshots, videos or test evidence.

## 21. Strict restrictions

- Preserve the approved manga background.
- Preserve the selected Impeccable foundation.
- Preserve all Step 07 functionality.
- All eight bubbles must be movable when physics is enabled.
- Do not fix the central Profile Bubble permanently in place.
- Do not remove existing static pages.
- Do not introduce personal photographs.
- Do not introduce personal dates or unconfirmed personal information.
- Do not generate a personal portrait.
- Do not implement complete multilingual support yet.
- Do not redesign unrelated internal pages.
- Do not implement Step 09 visual effects.
- Do not install unnecessary dependencies.
- Do not modify experimental branches or tags.
- Do not deploy.
- Do not push.
- Do not commit automatically.
- Do not begin Step 09 automatically.
- Do not fabricate teacher approval, test results or development evidence.

## 22. Definition of Done

Step 08 is ready for owner review only when:

- All eight bubbles participate in the physics simulation.
- All eight bubbles support dragging on supported desktop layouts.
- The central Profile Bubble responds to collisions in both directions.
- Bubble movement is smooth, controlled and visually attractive.
- Collision response is stable.
- Bubbles remain within the valid scene boundaries.
- Bubbles gradually return toward their original positions.
- Click and drag interactions are distinguished reliably.
- All eight existing previews continue working.
- Physics can be paused and resumed.
- Reduced-motion preferences are respected.
- Desktop, tablet and mobile layouts remain usable.
- Existing routes and navigation pass regression checks.
- Production build succeeds.
- Actual verification evidence is preserved.
- git diff --check passes.

## 23. Final response

Provide a structured report containing:

1. Summary of implemented physics functionality.
2. Selected physics architecture and reasons.
3. Actual physics parameters and their purpose.
4. Central Profile Bubble implementation.
5. Dragging and collision behavior.
6. Integration with existing expandable previews.
7. Changed and created files.
8. Automated test results.
9. Browser verification results.
10. Discovered defects and actual corrections.
11. Desktop, tablet and mobile behavior.
12. Accessibility and reduced-motion behavior.
13. Actual performance measurements, if available.
14. Screenshot and recording paths.
15. Documentation and AI evidence paths.
16. Local startup command.
17. Local preview URL.
18. Remaining limitations.
19. Proposed Git commit message.

Suggested commit message:

feat: add physics-based movement and dragging for all eight bubbles

Stop after Step 08 and wait for owner review.