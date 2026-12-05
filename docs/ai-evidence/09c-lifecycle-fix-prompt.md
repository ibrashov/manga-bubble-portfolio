# Step 09C — Final Physics Lifecycle and Animation Smoothness Fix

## 1. Project context

Project: Manga Bubble Portfolio

Workspace:
C:\dev\manga-bubble-portfolio

Branch: main

Development agent: Codex

Stable physics checkpoint:
v0.5.1-physics-stable

Current implementation:
Step 09B — Major Premium Manga Visual Redesign

University submission deadline:
December 6, 2026

## 2. Owner acceptance results

The owner has manually tested Step 09B.

Acceptance result: 8/9, with an additional animation quality concern.

Accepted:

- The new visual design looks noticeably better.
- The header is more compact and convenient.
- Mouse dragging works.
- Physical laptop touchpad dragging works.
- The central Profile Bubble can be moved.
- Expansion and collapse are functional.
- Outside-click dismissal works.
- Direct switching between bubbles works.

The visual design is accepted and must be preserved.

However, two remaining issues require correction.

## 3. Owner-reported defect A — Autonomous floating fails during page entry

Actual behavior:

When the owner initially opens the homepage, the bubbles remain static until a bubble preview is opened.

The same problem occurs whenever the owner visits an internal page and subsequently returns to the homepage.

Opening a bubble appears to initialize or resume autonomous floating.

Expected behavior:

All eight bubbles must begin floating automatically whenever the homepage is entered under eligible desktop conditions.

The visitor must never be required to open a preview to activate autonomous motion.

This requirement applies to:

- First website visit.
- Fresh browser tab.
- Direct homepage URL.
- Page refresh.
- Navigation from an internal page to Home.
- Navigation using the website header.
- Navigation using the browser Back button.
- Navigation using the browser Forward button.
- Restoration from the browser back-forward cache.
- Returning to a previously hidden browser tab.

Respect intentional user pause settings and reduced-motion preferences.

## 4. Owner-reported defect B — Expansion animation feels less smooth

The owner reports that opening a bubble is functional, but the animation appears slightly less smooth after Step 09B.

Investigate whether the redesign introduced:

- Frame-time spikes.
- Expensive translucent surface rendering.
- Repeated layout recalculation.
- Additional paint costs.
- Conflicting CSS transitions.
- Geometry changes that occur abruptly.
- Delayed content visibility.
- Excessive decorative animation during expansion.
- Discontinuous movement when collision geometry changes.

Do not assume a particular cause before measuring and observing the actual animation.

Improve animation smoothness while preserving the accepted artistic design.

## 5. Protect the accepted implementation

Before making changes:

1. Read AGENTS.md.
2. Inspect Git status and current uncommitted Step 09B changes.
3. Read the Step 08B, 08C, 08D, 09A and 09B reports.
4. Compare the current implementation against v0.5.1-physics-stable.
5. Preserve all previous implementation files and development evidence.
6. Capture the current accepted visual appearance.
7. Reproduce the reported defects.

Do not reset the working tree.

Do not revert the accepted Step 09B design.

Do not begin another artistic redesign.

## 6. Investigate the complete homepage lifecycle

Inspect:

- src/interaction/bubble-physics.mjs
- src/interaction/bubble-preview.mjs
- src/interaction/bubble-drag.mjs
- src/interaction/bubble-simulation.mjs
- Homepage templates.
- Navigation templates.
- site.css
- bubble-motion.css
- bubble-preview.css
- Static build script.

Investigate all initialization and restoration events:

- DOMContentLoaded.
- window.load.
- pageshow.
- pagehide.
- visibilitychange.
- focus.
- blur.
- ResizeObserver.
- Media-query changes.
- Back-forward cache restoration.

Determine whether:

- The simulation is initialized before valid scene geometry is available.
- The animation loop is not scheduled correctly.
- The initial refresh() call is missing or ineffective.
- A stale keyboard focus lock prevents autonomous movement.
- An active preview flag remains incorrectly set.
- Motion eligibility is calculated before CSS layout stabilizes.
- Browser navigation restores stale interaction state.
- The page remains suspended after becoming visible.
- A previous animation loop is incorrectly considered active.
- Opening a preview indirectly triggers initialization or refresh.
- New header dimensions affect the initial scene measurements.

The existing pointer dragging functionality must remain working independently of autonomous floating.

## 7. Implement reliable initialization and restoration

Create a single authoritative lifecycle for the homepage physics controller.

Initialization must be safe and idempotent.

Repeated initialization or restoration calls must not create:

- Duplicate physics bodies.
- Duplicate event listeners.
- Duplicate ResizeObservers.
- Multiple requestAnimationFrame loops.
- Duplicate motion controls.
- Stale simulation state.

Once valid homepage geometry is available, evaluate all actual suspension conditions and automatically start autonomous motion if permitted.

When returning to the homepage from an internal page:

- Restore or initialize the physics state appropriately.
- Recalculate scene dimensions when necessary.
- Ensure all eight physics bodies are valid.
- Resume the animation loop automatically when eligible.
- Preserve intentional motion preferences.
- Clear invalid temporary interaction locks.

Handle pageshow events correctly, including persisted back-forward cache restoration.

Do not use arbitrary repeated timers as a substitute for correct lifecycle management.

## 8. Reproduce realistic navigation workflows

Previous tests passed even though the owner repeatedly found problems.

The new tests must reproduce actual visitor workflows.

Do not open a bubble before checking autonomous motion.

### Scenario A — Direct homepage visit

1. Start a fresh browser context.
2. Open /en/.
3. Do not interact with any bubble.
4. Observe rendered coordinates over time.
5. Confirm that all eight bubbles move automatically.

### Scenario B — Return through website navigation

1. Open the homepage.
2. Navigate to Projects.
3. Return to Home using the actual navigation link.
4. Do not open any bubble.
5. Verify autonomous floating.

Repeat with all existing internal pages that offer navigation back to Home.

### Scenario C — Browser Back

1. Open the homepage.
2. Navigate to an internal page.
3. Use the browser Back action.
4. Verify autonomous floating without any preliminary interaction.

### Scenario D — Browser Forward and Back

Perform repeated real browser navigation between Home and internal pages.

Verify that physics resumes correctly every time.

### Scenario E — Fresh refresh

Refresh the homepage.

Verify autonomous movement before any pointer interaction.

### Scenario F — Hidden tab recovery

Open the homepage, suspend or hide the page, and return to it.

Verify that autonomous motion resumes when appropriate.

### Scenario G — Repeated navigation stress test

Perform at least 20 navigation cycles between the homepage and internal pages.

Verify automatic physics initialization or restoration after every homepage entry.

## 9. Verify actual movement rather than flags

For every navigation scenario, record:

- physicsInitialized.
- bodyCount.
- continuousMotionRunning.
- pointerDraggingEnabled.
- suspensionReasons.
- recentFrameCount.
- Actual rendered center coordinates for all eight bubbles.

Sample rendered coordinates across a sufficient time interval.

Verify measurable autonomous displacement before any user interaction.

A data-motion="running" attribute alone is not sufficient proof.

An active requestAnimationFrame callback alone is also insufficient if the visible bubbles do not move.

Do not artificially wake the physics engine from the test code.

## 10. Preserve mouse and touchpad compatibility

The owner has confirmed that mouse and physical touchpad dragging work after Step 09B.

Preserve the Step 09A fixes:

- First-interaction dragging.
- Mouse-compatible touchpad Pointer Events.
- Recovery from temporary pointer capture loss.
- Clickpad release velocity handling.
- Dragging without a preliminary preview open.
- Dragging while autonomous floating is intentionally paused, where supported.

After every tested homepage navigation workflow, verify that the first drag also works.

Do not reintroduce preventDefault() or focus-handling behavior that caused the previous regressions.

## 11. Investigate expansion smoothness

Compare the current Step 09B animation against the stable checkpoint.

Use equivalent browser conditions, viewport dimensions and interaction sequences.

Measure separately:

- Idle floating frame intervals.
- Expansion frame intervals.
- Collapse frame intervals.
- Direct-switching frame intervals.
- Dragging frame intervals.

The existing idle animation measurements do not establish that expansion is smooth.

Inspect actual expansion behavior using browser recordings or performance tracing where available.

Investigate layout, style recalculation, painting and compositing costs.

Identify whether the new visual layers create additional rendering costs when the bubble changes size.

## 12. Improve animation continuity

The selected bubble must continue to expand from its actual rendered position.

Preserve synchronized visual dimensions and physics collision geometry.

Ensure:

- Continuous position interpolation.
- Continuous radius interpolation.
- Smooth movement of neighboring bubbles.
- Coordinated preview content appearance.
- No abrupt size changes.
- No teleportation.
- No unnecessary repeated layout measurements.
- No visible one-frame jumps.
- No competing animations writing to the same properties.

Preserve the existing expansion and collapse timing unless measured evidence supports an adjustment.

If necessary, simplify expensive decorative effects temporarily during expansion and restore them smoothly when the transition settles.

Do not noticeably degrade the accepted bubble appearance.

Do not replace the existing physics-driven expansion with a separate modal.

## 13. Prevent historical regressions

All previously accepted functionality must remain working.

Mandatory invariants:

1. Exactly eight primary bubble bodies.
2. All eight collapsed bubbles are movable.
3. Profile remains movable.
4. Autonomous floating starts immediately on eligible homepage entry.
5. Mouse dragging works.
6. Touchpad-compatible dragging works.
7. Physical collisions remain bidirectional.
8. Release inertia remains functional.
9. Clicks open previews.
10. Drags do not accidentally open previews.
11. Expansion occurs from the actual current position.
12. No duplicate visual bubble appears.
13. No ghost bubble appears during collapse.
14. No footer overlap occurs.
15. Outside-click dismissal works.
16. Clicking inside a preview does not dismiss it.
17. Direct switching requires one click.
18. Physics resumes after closing.
19. Keyboard accessibility remains functional.
20. Reduced-motion support remains correct.
21. Navigation works without JavaScript.
22. Mobile scrolling remains functional.

Do not weaken existing test assertions.

## 14. Preserve the accepted Step 09B design

Keep:

- Compact 58 px plum masthead.
- Responsive navigation menu.
- Translucent iridescent bubbles.
- Original neutral Profile emblem.
- Numbered Projects preview.
- Existing typography.
- Approved campus artwork.
- Sakura decorations.
- Matching Close and Pause controls.
- Existing category colors.
- Responsive visual composition.

Do not add personal photographs or personal information.

This is a targeted lifecycle and animation correction, not another design experiment.

## 15. Responsive verification

Repeat verification across the existing 13 viewport sizes.

Pay particular attention to:

- 1920 × 1080.
- 1440 × 900.
- 1366 × 768.
- 1280 × 720.
- 1258 × 630.
- 1024 × 600.
- 992 × 768.
- 980 × 850.
- 960 × 800.
- 900 × 700.

Preserve stable tablet and mobile layouts.

Do not enable continuous desktop physics on unsupported layouts merely to satisfy an automated test.

## 16. New regression suite

Create:

tests/browser-09c.test.mjs

Include:

- Fresh homepage initialization.
- Automatic movement before first interaction.
- Navigation from internal pages.
- Browser Back and Forward.
- Back-forward cache lifecycle handling where supported.
- Refresh behavior.
- Hidden-page recovery.
- Repeated homepage navigation.
- First drag after navigation.
- Autonomous motion restoration.
- Intentional pause preservation.
- Reduced-motion preservation.
- Single animation-loop invariant.
- Expansion animation continuity.
- Ghost-free collapse.
- Outside-click dismissal.
- Direct switching.

Where practical, demonstrate that the new lifecycle regression tests fail against the defective Step 09B implementation and pass after correction.

If the exact owner-reported issue cannot be reproduced, report that limitation and collect diagnostics instead of inventing a confirmed cause.

## 17. Final verification

Run:

npm.cmd run build

node --test --test-isolation=none tests/bubble-simulation.test.mjs

node --test --test-isolation=none tests/browser-08b.test.mjs

node --test --test-isolation=none tests/browser-08c.test.mjs

node --test --test-isolation=none tests/browser-08d.test.mjs

node --test --test-isolation=none tests/browser-09a.test.mjs

node --test --test-isolation=none tests/browser-09c.test.mjs

git diff --check

Verify all existing routes and internal navigation links.

Record actual console errors and failed network requests.

## 18. Verified preview delivery

Build the latest implementation.

Serve it through one verified no-cache development server.

Confirm that the served JavaScript and CSS match the latest production build.

Avoid duplicate local server processes and stale browser cache issues.

Use a fresh available port, such as 4216, if necessary.

Provide one authoritative preview URL.

## 19. Evidence and documentation

Create:

- docs/09-premium-design/09c-lifecycle-fix.md
- docs/09-premium-design/09c-animation-analysis.md
- docs/09-premium-design/09c-verification.md
- docs/09-premium-design/09c-browser-demonstration.mp4
- docs/ai-evidence/09c-lifecycle-fix-prompt.md
- docs/ai-evidence/09c-lifecycle-fix-response.md

Update the development log and AI evidence index.

Record the owner's 8/9 acceptance result and animation quality concern.

Preserve the accepted visual design evidence.

Record actual:

- Root causes.
- Reproduction procedures.
- Code corrections.
- Navigation test results.
- Animation measurements.
- Before-and-after comparisons.
- Remaining limitations.

## 20. Required browser demonstration

Record a real browser demonstration showing:

1. Fresh homepage load.
2. Autonomous floating without opening a bubble.
3. Immediate dragging.
4. Navigation to Projects.
5. Return to Home through the website navigation.
6. Autonomous floating without opening a bubble.
7. Navigation to Education.
8. Return using the browser Back button.
9. Automatic movement again.
10. Smooth in-place expansion.
11. Smooth collapse.
12. Outside-click dismissal.
13. Direct switching.
14. Continued floating and dragging.

Do not cut out failed interaction sequences to create misleading evidence.

## 21. Restrictions

- Do not redesign the accepted homepage.
- Do not remove translucent bubble materials unless strictly necessary and justified.
- Do not remove autonomous floating.
- Do not require preliminary bubble activation.
- Do not break mouse or touchpad dragging.
- Do not fix Profile permanently in place.
- Do not introduce ghost bubbles.
- Do not replace in-place expansion.
- Do not remove outside-click dismissal.
- Do not add unnecessary dependencies.
- Do not add personal content.
- Do not modify experimental branches.
- Do not commit automatically.
- Do not push.
- Do not deploy.
- Do not begin Step 10.

## 22. Definition of Done

The homepage must initialize and resume autonomous physics automatically every time the visitor enters it through supported navigation workflows.

The first meaningful interaction must be fully functional.

Expansion and collapse must feel smooth and continuous.

The accepted Step 09B visual design must remain intact.

All existing and new regression tests must pass.

Final acceptance remains subject to the owner's manual verification.

## 23. Final response

Report:

1. Confirmed lifecycle root cause.
2. Confirmed animation smoothness issues.
3. Exact implementation changes.
4. Fresh-load verification.
5. Internal-page navigation verification.
6. Browser Back and Forward verification.
7. Actual rendered movement measurements.
8. Expansion and collapse frame-time measurements.
9. Regression test results.
10. Visual design preservation.
11. Browser demonstration recording.
12. Verified no-cache preview URL.
13. Remaining limitations.
14. Proposed Git commit message.

Suggested commit:

fix: restore homepage physics lifecycle and refine expansion smoothness

Stop after Step 09C and wait for owner acceptance.