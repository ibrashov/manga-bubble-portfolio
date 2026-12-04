# Step 07 — Interactive Manga Bubble Navigation

## Project context

Project: Manga Bubble Portfolio

Workspace:
C:\dev\manga-bubble-portfolio

Branch: main

Previous stage: Step 06B — Original Manga Background Integration.

The existing website uses a dependency-free Node.js static build, semantic HTML, plain CSS, an original manga campus background and the selected Impeccable visual foundation.

## Owner priorities

The final website must combine:

1. Fully working functionality.
2. Exceptional, original visual design.

Both are equally important.

Personal photographs, final biography, personal dates and other unconfirmed personal information are intentionally deferred.

Use the existing neutral profile placeholder and clearly marked draft content.

Do not sacrifice visual quality merely to implement functionality.

## Current objective

Implement ONLY Step 07: Interactive Bubble Expansion and Preview Navigation.

Transform the static bubble links into a polished, interactive navigation experience while preserving conventional navigation and all existing pages.

## Task A — Preparation

- Read AGENTS.md, requirements, acceptance criteria and Step 03 interaction design.
- Inspect the current application and the approved visual reference.
- Verify the current Git status.
- Confirm that Step 06B has been committed.
- Identify the requirements implemented by this stage.
- Review the actual rendered homepage before making changes.

If Step 06B remains uncommitted, report the situation rather than mixing development stages.

## Task B — Progressive enhancement

Introduce a small, maintainable client-side JavaScript module for bubble interactions.

Preserve the existing static build architecture.

Requirements:

- No React or other frontend framework.
- No backend.
- No unnecessary runtime dependencies.
- Use native browser APIs, CSS transitions and modular JavaScript.
- Keep all detailed pages as existing static documents.
- Preserve ordinary navigation when JavaScript is disabled.
- Do not introduce invalid nested interactive HTML controls.

Update the build script to include the required client-side assets.

Separate interaction state, content data, DOM rendering and visual styling where practical.

## Task C — Bubble interaction

Implement interactive behavior for the central Profile Bubble and all seven category bubbles.

Collapsed state:

- Existing circular appearance.
- Readable title and icon.
- Clear interaction affordance.
- Subtle hover feedback.
- Visible keyboard focus.

Expanded state:

- The selected bubble expands to approximately twice its original diameter where screen space permits.
- The bubble becomes the dominant visual element.
- Its icon and heading remain visible.
- Short content previews appear inside it.
- A working Learn More or View Full Page action is available.
- A clearly visible close control is available.
- Other bubbles move, resize or become visually secondary without obstructing the expanded content.

Only one bubble may be expanded at a time.

Selecting another bubble must safely close the previous selection.

Closing the selected bubble restores the original composition.

## Task D — Preview content

Use the existing shared content data.

Prepare meaningful previews for:

Profile:
- Introduction.
- About Me.
- Personal background.

Projects:
- Existing candidate project titles.
- Individual links where actual project pages exist.
- View All Projects action.

Skills:
- Programming.
- Machine Learning.
- Development tools.

Education:
- University.
- Previous school.
- Coursework.

Achievements:
- Academic achievements.
- Other achievements.

Activities:
- Hobbies.
- Interests.
- Extracurricular activities.

Future Plans:
- Learning goals.
- Career goals.

Contact:
- Approved professional links, when available.
- Contact page.
- Privacy information.

Do not invent owner-specific facts.

Unconfirmed personal content must remain clearly marked as draft or pending.

Do not create dead buttons.

Where an individual detail page does not exist, use a meaningful link to the relevant existing section or omit the unsupported individual action.

## Task E — Expanded bubble visual design

Treat the selected manga concept reference as the artistic target.

The expanded bubble must not look like a generic modal or ordinary rectangular website card.

Use:

- Lavender glass-like surfaces.
- Dark manga ink outlines.
- White reflective highlights.
- Halftone shading.
- Elegant typography.
- Subtle brush-stroke accents.
- Manga-inspired action marks.
- Carefully designed internal content rows.
- Clear, attractive navigation actions.

Preserve the original manga campus background.

The expanded bubble should feel like a natural transformation of the collapsed bubble.

Keep the central profile visible on desktop where practical.

Avoid excessive blur, distracting glow, overcrowding and unreadable text.

The interface must remain professional and visually coherent.

## Task F — Animation

Implement smooth expand and collapse transitions.

Use approximately 300–500 ms as the initial animation range, adjusting where justified by actual visual inspection.

Animate transform and opacity where appropriate.

Avoid:

- Abrupt layout jumps.
- Flashing content.
- Accidental clicks during transitions.
- Clipped labels.
- Content appearing before sufficient space is available.
- Excessive bounce effects.

Support rapid selection changes without leaving the interface in an inconsistent state.

Do not implement continuous physics or collision simulation in this stage.

Prepare a clean integration boundary for the future physics controller.

## Task G — Accessibility and keyboard behavior

Implement and verify:

- Keyboard activation using appropriate native controls.
- Logical focus order.
- Visible focus indicators.
- Accessible expanded-state announcements or attributes.
- Escape to close.
- Correct focus restoration after closing.
- Accessible close controls.
- Reduced-motion support.
- No keyboard traps.
- Functional navigation when JavaScript is disabled.

If using a modal interaction pattern, implement its accessibility requirements correctly. Otherwise, use an appropriate disclosure or non-modal interaction pattern.

Do not apply ARIA attributes that conflict with the actual interaction.

## Task H — Responsive behavior

Test at:

- 1920 × 1080.
- 1440 × 900.
- 768 × 1024.
- 375 × 812.
- 320 × 640.

Desktop:

Maintain the immersive bubble composition and show expanded previews within the scene.

Tablet:

Rearrange bubbles when necessary to keep the selected section readable.

Mobile:

Adapt the expanded bubble into a spacious, manga-styled presentation if a perfect circle cannot safely contain the information.

Do not force a fixed 2x diameter on narrow screens.

All preview items and navigation actions must remain reachable.

Prevent horizontal overflow, clipped content and overlapping controls.

## Task I — Browser testing and refinement

Inspect the actual website in a browser.

Perform an implementation pass followed by up to two focused visual refinement passes.

Check both collapsed and expanded states.

Pay particular attention to:

- Smoothness of transitions.
- Visual continuity.
- Bubble size and positioning.
- Content readability.
- Preservation of the background artwork.
- Mobile experience.
- Similarity to the approved concept reference.

Do not rely only on source-code inspection.

## Task J — Verification

Run the production build and existing regression checks.

Add repeatable tests or documented browser verification for:

1. All eight bubbles can open their previews.
2. Only one bubble is expanded at a time.
3. Close controls work.
4. Escape closes an expanded bubble.
5. Focus returns appropriately.
6. Selecting another bubble works.
7. Rapid repeated interactions do not break the state.
8. Learn More links open valid pages.
9. Existing project detail navigation works.
10. Conventional navigation remains available.
11. Navigation works without JavaScript.
12. Reduced-motion mode works.
13. All required viewport layouts are usable.
14. Expanded content is not clipped.
15. No unexpected horizontal overflow.
16. No browser console errors or failed requests.
17. Existing static routes and direct reloads work.
18. git diff --check passes.

Record actual expected and observed results.

Do not fabricate completed tests.

## Task K — Documentation and evidence

Create:

- docs/07-bubble-expansion/implementation-summary.md
- docs/07-bubble-expansion/interaction-design.md
- docs/07-bubble-expansion/verification.md
- docs/07-bubble-expansion/screenshots/
- docs/ai-evidence/07-bubble-expansion-prompt.md

Preserve the exact prompt and available AI response.

Update the development log, requirements status and AI evidence index.

Capture real browser screenshots showing:

- Desktop collapsed homepage.
- Desktop expanded Projects bubble.
- Desktop expanded Skills bubble.
- Desktop expanded Profile bubble.
- Tablet expanded state.
- Mobile collapsed state.
- Mobile expanded Projects bubble.
- Existing project detail page.

## Restrictions

- Preserve the selected Impeccable foundation.
- Preserve the approved manga background.
- Do not introduce personal photographs or personal dates.
- Do not finalize unconfirmed personal content.
- Do not implement physics yet.
- Do not implement complete multilingual support yet.
- Do not install other design skills.
- Do not redesign unrelated internal pages.
- Do not deploy.
- Do not modify experiment branches.
- Do not commit or push automatically.
- Do not begin Step 08 automatically.

## Final response

Report:

1. Implemented interaction behavior.
2. Visual improvements.
3. Changed files and architecture.
4. Actual test results.
5. Accessibility and responsive behavior.
6. Screenshot paths.
7. Local preview URL.
8. Known limitations.
9. Proposed Git commit message.

Stop after Step 07 and wait for owner review.