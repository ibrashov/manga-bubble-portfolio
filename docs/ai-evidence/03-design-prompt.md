# Step 03 — Software Design, Architecture and UML

## Project context

Project: Manga Bubble Portfolio

Local repository:
C:\dev\manga-bubble-portfolio

Assignment: KBTU Software Engineering — TSIS #01.

Steps 01 and 02 established the requirements baseline, Agile plan, content architecture, privacy classification and ethical risk assessment.

Read AGENTS.md, README.md, all Step 01 and Step 02 documents, and the official assignment PDF if available.

Inspect the selected manga-style visual reference in docs/references/.

The reference establishes the artistic direction but is not a final implementation specification. Its fictional portrait and name are not approved personal content.

## Current objective

Complete ONLY Step 03: Software Design and UML.

Do not implement the application, initialize Vite, install dependencies or create the production website.

Design the architecture so the website can be developed incrementally and evaluated through separate design experiments.

## Task A — Sitemap and navigation architecture

Create a sitemap covering:

- Home: interactive bubble hub.
- About Me.
- Projects.
- Individual project detail pages.
- Skills.
- Education and Coursework.
- Achievements.
- Hobbies and Extracurricular Activities.
- Future Plans.
- Contact.
- Privacy.

Define proposed URL paths and navigation relationships.

All required content must be reachable through conventional accessible navigation without requiring bubble animation or dragging.

Include language switching on every main page.

Consider static hosting constraints. Compare hash-based routing, static multi-page routing and history-based SPA routing before recommending an approach. Direct links and page refreshes must be supported by the selected deployment design.

Provide the sitemap in editable Mermaid source.

## Task B — Desktop and mobile wireframes

Create low-fidelity wireframes for:

1. Desktop homepage with all bubbles collapsed.
2. Desktop homepage with the Projects bubble expanded.
3. Desktop project detail page.
4. Mobile homepage.
5. Mobile expanded bubble.
6. Mobile project detail page.

Desktop concept:

- Clean header and language selector.
- Fixed central profile bubble.
- Seven surrounding category bubbles.
- Manga-inspired background area.
- Conventional navigation fallback.
- Selected bubble expands and reveals preview content.
- Other bubbles remain visible where practical.

Mobile concept:

- Preserve the central profile and bubble identity.
- Use a compact, readable layout.
- Simplify or disable physics if necessary.
- Prevent horizontal overflow and overlapping interactive controls.
- Expanded content must remain readable and accessible.

Wireframes must be low-fidelity engineering artifacts, not final visual designs.

Use editable SVG or another simple editable wireframe format.

## Task C — Interaction design

Define bubble interaction states:

- Idle.
- Hover.
- Keyboard focus.
- Dragging, if enabled.
- Selected.
- Expanding.
- Expanded.
- Navigating.
- Collapsing.
- Reduced motion.

Specify events, allowed transitions and expected behavior.

Only one category bubble should be expanded at a time unless the requirements explicitly justify another behavior.

Selecting a new bubble should safely close the previous selection.

Closing an expanded bubble must restore navigation and appropriate keyboard focus.

On desktop, the target expanded diameter is approximately twice the collapsed diameter where space allows. On small screens, adapt the presentation rather than enforcing an unsafe fixed size.

The physics simulation must not interfere with reading, clicking, scrolling, keyboard navigation or assistive technologies.

Create a Mermaid state diagram for the interaction model.

## Task D — Required UML diagrams

Create at least the following two diagrams:

1. UML Sequence Diagram showing:
   - Visitor selects the Projects bubble.
   - Bubble controller updates interaction state.
   - Selected bubble expands.
   - Content preview is presented.
   - Visitor selects an individual project.
   - Router opens the project detail page.
   - Visitor returns to the homepage.

2. UML Class Diagram or Component Diagram showing the main application modules and their responsibilities.

Include relevant components such as:

- App.
- AppLayout.
- Navigation.
- LanguageSelector.
- BubbleHub.
- ProfileBubble.
- CategoryBubble.
- ExpandedBubble.
- BubbleInteractionController.
- BubblePhysicsAdapter.
- ContentProvider.
- TranslationProvider.
- ProjectDetailPage.
- StorageAdapter.

Use valid, editable Mermaid or PlantUML source.

Distinguish logical design modules from actual implemented classes. Do not claim these components already exist in application code.

Validate diagram syntax where possible without installing additional packages.

## Task E — Software architecture

Propose a maintainable frontend architecture.

Evaluate the following candidate technologies:

- React.
- TypeScript.
- Vite.
- CSS or Tailwind CSS.
- Motion for React.
- D3-force or Matter.js.
- JSON translation dictionaries.
- LocalStorage.
- Vitest.
- Playwright.

These are candidates, not approved dependencies.

Recommend the smallest practical initial stack.

The application should separate:

- Presentation.
- Content.
- Navigation.
- Localization.
- Bubble interaction state.
- Physics.
- Animation.
- Accessibility preferences.
- Tests.

Keep physics and visual styling independent so design experiments do not require rewriting application behavior.

Define a proposed source directory structure.

Explain how the application can eventually be deployed as static files on InfinityFree without requiring a persistent Node.js server.

## Task F — Physics design

Compare three approaches:

A. CSS-based floating animation without actual collisions.

B. D3-force with collision avoidance, controlled attraction and damping.

C. Matter.js with rigid-body physics and collision handling.

Evaluate:

- Visual quality.
- Implementation complexity.
- Performance.
- Dependency cost.
- Collision handling.
- Responsiveness.
- Accessibility.
- Maintainability.

Recommend an approach for the initial prototype and a separate approach for the later physics experiment.

Define the intended physical behavior:

- Central profile bubble remains fixed.
- Category bubbles remain within the visible scene.
- Gentle movement around stable anchor positions.
- Collision avoidance.
- Damping and controlled speed.
- No uncontrolled rotation of readable content.
- Expanded bubbles do not participate in uncontrolled simulation.
- Reduced-motion mode disables continuous movement.

Do not implement a simulation yet.

## Task G — Multilingual architecture

Design the language mechanism for English, Russian and Kazakh.

Use appropriate language codes: en, ru and kk.

Specify:

- Translation dictionaries.
- Stable content identifiers.
- Shared translation keys.
- Initial language selection.
- Persistence strategy.
- Missing translation handling.
- Localized navigation.
- Localized page titles and metadata.
- HTML lang attribute updates.
- UTF-8 support.
- Manual translation review.

Switching languages must preserve the current section where practical.

Do not invent or approve personal translations.

## Task H — Design system proposal

Prepare a preliminary visual direction based on the selected reference:

- Light manga aesthetic.
- Lavender and pastel purple.
- Black ink outlines.
- Halftone textures.
- Circular glossy bubbles.
- Illustrated sky or campus background.
- Manga-inspired decorative elements.
- Original visual assets.
- Clean, readable typography.

Propose preliminary design tokens for colors, spacing, typography, borders, shadows and motion.

These are starting points for later design experiments, not final decisions.

Ensure typography supports Kazakh, Russian and English characters.

Avoid making the website look like a generic SaaS landing page.

Do not generate production artwork or implement styling.

## Task I — Architecture Decision Records

Create at least five preliminary Architecture Decision Records.

Cover:

1. Static frontend versus backend architecture.
2. Routing strategy for InfinityFree.
3. Translation and content storage.
4. Bubble physics implementation strategy.
5. Accessibility and reduced-motion behavior.

Each ADR must include:

- Decision ID.
- Context.
- Alternatives.
- Proposed decision.
- Advantages.
- Disadvantages.
- Risks.
- Verification method.
- Decision status.

Do not describe untested assumptions as verified facts.

## Task J — Design experiment protocol

Prepare a controlled future comparison of:

- Experiment A: Impeccable.
- Experiment B: Taste Skill.
- Experiment C: Hallmark or Uizze review and polish.

Experiments A and B should start from the same committed functional prototype.

Use the same:

- Visual reference.
- Functional requirements.
- Website content.
- Evaluation criteria.
- Coding model, where possible.
- Comparable time or token budget.

Record tool versions, model, prompt, screenshots, changes, limitations and test results.

Proposed evaluation weights:

- Reference fidelity: 30%.
- Aesthetic quality and originality: 25%.
- Usability: 15%.
- Code quality: 10%.
- Responsiveness: 10%.
- Performance: 10%.

Distinguish subjective visual evaluation from measured quality results.

Do not install or run any design skills yet.

## Required files

Create:

- docs/03-design/sitemap.md
- docs/03-design/diagrams/sitemap.mmd
- docs/03-design/diagrams/sequence-project-navigation.mmd
- docs/03-design/diagrams/component-architecture.mmd
- docs/03-design/diagrams/bubble-state-machine.mmd
- docs/03-design/wireframes/
- docs/03-design/architecture.md
- docs/03-design/navigation-design.md
- docs/03-design/bubble-interaction.md
- docs/03-design/physics-design.md
- docs/03-design/localization-design.md
- docs/03-design/design-system.md
- docs/03-design/design-decisions.md
- docs/03-design/design-experiment-plan.md
- docs/03-design/proposed-repository-structure.md
- docs/03-design/requirements-design-mapping.md
- docs/ai-evidence/03-design-prompt.md

Update the development log, README and AI evidence index where necessary.

Preserve existing requirements and content documents. Record any proposed changes explicitly.

## Strict restrictions

- No React application implementation.
- No production HTML, CSS or JavaScript.
- No Vite initialization.
- No dependency installation.
- No Impeccable, Taste Skill, Hallmark or Uizze installation.
- No production images or artwork generation.
- No fabricated teacher approval.
- No fabricated test results.
- No automatic Git commit or push.
- No automatic progression to Step 04.

## Verification

Verify:

1. Every mandatory content section is included in the sitemap.
2. Desktop and mobile wireframes exist.
3. Required UML diagrams have editable source.
4. All diagram components are consistent with the proposed architecture.
5. Every requirement has an appropriate design mapping.
6. Bubble interaction states are clearly defined.
7. Multilingual design covers all three languages.
8. At least five design decisions and their trade-offs are documented.
9. Proposed deployment architecture considers InfinityFree limitations.
10. No application code or dependencies have been introduced.
11. git diff --check passes.

## Final response

Report:

- Completed work.
- Created and modified files.
- Sitemap structure.
- Wireframes and UML diagrams.
- Recommended architecture.
- Recommended physics approach.
- Design decisions and trade-offs.
- Future design experiment protocol.
- Verification results.
- Unresolved decisions.
- Proposed Git commit message.

Stop after Step 03 and wait for my review.