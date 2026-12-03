# Step 04 — Initial Functional Prototype v0.1.0

## Project context

Project: Manga Bubble Portfolio

Local repository:
C:\dev\manga-bubble-portfolio

University assignment:
KBTU Software Engineering — TSIS #01: Vibe-Coded Personal Website.

Steps 01, 02 and 03 established the requirements baseline, content architecture, privacy review, sitemap, wireframes, UML diagrams, architecture decisions and future design experiment protocol.

The selected artistic direction is an interactive manga-inspired portfolio with lavender accents, illustrated backgrounds, a central profile bubble and surrounding interactive category bubbles.

However, the current objective is to establish a small functional baseline before implementing the final artistic direction.

## Current objective

Implement ONLY Step 04: Initial Functional Prototype v0.1.0.

This version will serve as the common starting point for future Impeccable and Taste Skill design experiments.

Do not implement the entire website in this step.

The prototype must be functional, intentionally simple, maintainable and easy to modify.

## Task A — Repository and requirements inspection

Before writing application code:

1. Read AGENTS.md and README.md.
2. Review all Step 01 requirements and acceptance criteria.
3. Review the Step 02 content and privacy documents.
4. Review the Step 03 architecture, navigation design, wireframes, UML diagrams and design decisions.
5. Review the official assignment PDF at:

C:/Users/Ануар/Downloads/Lesson #14 - Software Engineering - TSIS #01.pdf

6. Inspect the selected visual reference in docs/references/.
7. Check git status, current branch and recent commits.
8. Identify the exact requirements and backlog items intended for this prototype.

Follow the documented static frontend architecture from Step 03.

If the implementation requires a change to an architecture decision, document the reason and trade-offs. Do not silently replace the approved design.

## Task B — Project initialization

Implement the smallest practical frontend structure consistent with the Step 03 architecture.

Prefer:

- Semantic HTML.
- Plain maintainable CSS.
- Minimal JavaScript or TypeScript.
- Shared content structures.
- Static pages and conventional links.

Use a lightweight build tool only if it provides a clear benefit and is consistent with the architecture decisions.

Do not introduce React, Tailwind, a backend or additional frameworks simply because they are popular.

The final build must be suitable for static InfinityFree hosting.

Provide documented commands for local development, verification and production builds, where applicable.

Create appropriate ignore rules for generated output, dependencies and local configuration.

## Task C — Shared application layout

Implement a simple shared layout containing:

- Website title.
- Conventional navigation.
- Main content area.
- Footer.
- Privacy link.

The navigation must work using a keyboard and must not require physics or animation.

Provide meaningful page titles, semantic landmarks and visible keyboard focus.

Keep styling intentionally neutral.

Do not implement the final manga aesthetic.

## Task D — Homepage and static bubble hub

Implement the first homepage based on the Step 03 collapsed-state wireframe.

Create:

1. A large central Profile Bubble.
2. Seven surrounding category bubbles:
   - Projects.
   - Skills.
   - Education.
   - Achievements.
   - Activities.
   - Future Plans.
   - Contact.

The central bubble should provide access to About Me.

For this version:

- Bubbles have stable static positions.
- Bubbles use simple circular styling.
- Category labels remain readable.
- Bubbles act as accessible navigation controls.
- Selecting a bubble opens its corresponding section page.
- No continuous animation is required.
- No collision simulation is required.
- No drag interaction is required.
- No expansion animation is required.

Direct navigation is an intentional temporary prototype behavior. Bubble previews and expansion will be implemented in a later stage.

On smaller screens, use a simple responsive arrangement that prevents overlapping controls and horizontal overflow.

## Task E — Basic section pages

Implement the page structure defined in the Step 03 sitemap.

Include:

- Home.
- About Me.
- Projects.
- Skills.
- Education and Coursework.
- Achievements.
- Hobbies and Extracurricular Activities.
- Future Plans.
- Contact.
- Privacy.

Each page must have:

- A meaningful page title.
- A clear heading.
- Shared navigation.
- A basic content structure.
- A working route back to Home.

Do not create final personal content.

Use clearly marked development-only placeholders where owner confirmation is pending.

Do not invent a university major, school name, achievements, project results, qualifications, professional links or contact details.

Do not use fictional personal information from the concept image.

## Task F — Initial project listing

Implement a basic project listing using the candidate projects documented in Step 02.

Potential entries include:

- AI Clip Finder.
- Study Materials Exchange.
- Smart Campus Booking System.
- OCR Project.
- CNN vs MLP classification experiment.
- RNN and LSTM learning project.

Clearly mark these as draft candidate entries until approved by the owner.

Create at least one working representative project detail page to demonstrate the navigation architecture.

Use the following content structure:

- Project title.
- Problem.
- Proposed description.
- Personal contribution.
- Technologies.
- Results.
- Supporting media.
- Repository link.

Unconfirmed fields must remain pending.

Do not create fake GitHub URLs, fabricated metrics or non-working action buttons.

Full project content and all individual detail pages will be completed in later stages.

## Task G — Prepare localization architecture

Prepare the application structure for future English, Russian and Kazakh localization.

Use stable translation keys and a shared content structure consistent with Step 03.

For this prototype:

- English may be the only fully active interface language.
- Prepare the architecture for en, ru and kk.
- Do not claim that complete multilingual support is implemented.
- Do not display non-functional language buttons as if they were working.
- Record unfinished localization requirements explicitly.

Use UTF-8 and an appropriate HTML lang attribute.

Complete localization will be implemented in Step 10.

## Task H — Baseline styling

Use simple, neutral styling.

The purpose of this version is to establish a functional starting point, not to maximize aesthetic quality.

Include:

- Readable system typography.
- Basic spacing.
- Neutral colors.
- Simple circular bubble shapes.
- Minimal borders.
- Basic responsive layouts.
- Consistent page structure.

Do not add:

- Manga illustrations.
- Sakura backgrounds.
- Glassmorphism.
- Decorative gradients.
- Halftone effects.
- Custom animated backgrounds.
- Advanced transitions.
- Cinematic effects.
- Production profile photographs.

All artistic improvements will be evaluated separately.

## Task I — Verification

Perform real checks appropriate to the implemented prototype.

Verify:

1. The application starts locally.
2. The production build succeeds if a build tool is used.
3. The homepage displays the central profile bubble and seven category bubbles.
4. Every category bubble leads to the correct section.
5. Conventional navigation works.
6. The Projects page displays the candidate project list.
7. The representative project detail page opens correctly.
8. Direct page URLs and refreshes work in the local environment.
9. Keyboard navigation and visible focus are available.
10. Basic mobile layouts have no horizontal overflow.
11. No private information or secrets are present.
12. No fabricated claims are presented as verified facts.
13. Existing documentation remains intact.
14. git diff --check passes.

Run automated checks where appropriate using available tools.

If browser verification is unavailable, report it as pending. Do not mark an unexecuted test as passed.

Record commands, expected results, actual results and limitations.

Do not claim that the final university testing requirement has been completed.

## Task J — Baseline evidence

Prepare documentation recording:

- Initial implementation decisions.
- Implemented requirements.
- Partially implemented requirements.
- Deferred requirements.
- Application structure.
- Actual verification results.
- Known limitations.
- Local development instructions.
- Production build instructions, where applicable.

Preserve this exact prompt in:

docs/ai-evidence/04-initial-prototype-prompt.md

Create:

- docs/04-prototype/implementation-summary.md
- docs/04-prototype/requirements-status.md
- docs/04-prototype/baseline-verification.md
- docs/04-prototype/screenshots/README.md

Update:

- README.md
- docs/development-log.md
- docs/ai-evidence/README.md

If browser screenshot tools are available, capture actual screenshots of the running desktop and mobile prototype.

Save them in docs/04-prototype/screenshots/.

If screenshot tools are unavailable, report the missing evidence and provide instructions for the owner to capture screenshots manually.

Never generate simulated screenshots as evidence of a working application.

## Strict restrictions

- Do not install or use Impeccable.
- Do not install or use Taste Skill.
- Do not install or use Hallmark.
- Do not install or use Uizze.
- Do not implement the final manga design.
- Do not implement bubble expansion.
- Do not implement real bubble physics.
- Do not add continuous decorative animation.
- Do not implement complete multilingual support.
- Do not create authentication or a backend.
- Do not deploy to InfinityFree.
- Do not fabricate personal information.
- Do not fabricate teacher feedback or test results.
- Do not commit or push automatically.
- Do not begin Step 05 automatically.

## Final response

Provide:

1. Summary of completed implementation.
2. Chosen technical stack and justification.
3. Created and modified files.
4. Application directory structure.
5. Implemented, partially implemented and deferred requirements.
6. Actual commands and verification results.
7. Local preview URL and exact startup command.
8. Screenshot paths, if real screenshots were captured.
9. Known limitations.
10. Proposed Git commit message.

Stop after completing the functional prototype.

Wait for my review before committing, tagging or beginning any design experiments.