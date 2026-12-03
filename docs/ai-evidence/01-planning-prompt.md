# Step 01 — Requirements Baseline and Agile Planning

## Project context

Project name: Manga Bubble Portfolio

Local repository:
C:\dev\manga-bubble-portfolio

This is an individual university project for KBTU Software Engineering — TSIS #01: Vibe-Coded Personal Website.

The project must be developed incrementally through separate, documented engineering stages. Do not implement the complete website at once.

## Website concept

The website will be an original, interactive, manga-inspired personal portfolio.

The homepage will feature a large central circular bubble containing my profile photo and short introduction.

Several smaller interactive bubbles will surround the central profile bubble.

Potential sections include:

- About Me
- Projects
- Skills
- Education
- Coursework
- Achievements
- Hobbies and Extracurricular Activities
- Future Plans
- Contact

Related sections may be grouped into a single bubble to avoid overcrowding.

The intended interaction is:

1. The surrounding bubbles move gently around the central profile bubble.
2. Bubbles respond to pointer interactions.
3. When a visitor selects a bubble, it expands to approximately twice its original diameter, where screen space allows.
4. The expanded bubble displays a short preview of its content.
5. Visitors can select an item or a Learn More link to open a dedicated detailed page.
6. Closing the expanded bubble restores the original homepage layout.

For example, the Projects bubble may initially display project titles such as AI Clip Finder, Study Materials Exchange, Smart Campus Booking and OCR Project. Selecting a project opens its detailed page.

The intended visual direction includes:

- Light manga-inspired aesthetics.
- Soft lavender and pastel purple accents.
- Manga halftone textures.
- Illustrated campus or sky backgrounds.
- Circular interactive elements.
- Clean typography.
- Smooth and controlled animations.

A visual reference may be available in docs/references/. Treat it as a preliminary design concept, not an exact implementation specification or a source of personal facts.

The final website must support Kazakh, Russian and English and work on desktop and mobile devices.

The website must eventually be deployed using free InfinityFree hosting and a free subdomain with HTTPS.

Authentication and a backend are currently outside the proposed scope.

## Current task

Complete ONLY Step 01: Requirements Baseline and Agile Plan.

Inspect the existing repository before making changes.

Do not implement the website yet.

### Task A — Project definition

Document:

- Project purpose.
- Target audience.
- User goals.
- Project scope.
- Constraints.
- Assumptions.
- Project risks.
- Out-of-scope functionality.
- Project success criteria.

Distinguish mandatory university requirements from proposed enhancements.

Do not invent personal information, achievements, education details or project results. Mark unconfirmed information as TBD.

### Task B — Functional requirements

Create at least 12 functional requirements with stable identifiers such as FR-01, FR-02 and so on.

Cover:

- Personal introduction.
- Navigation.
- Education and coursework.
- Projects and skills.
- Achievements and extracurricular activities.
- Future plans.
- Contact and professional links.
- Privacy statement.
- Bubble expansion and collapse.
- Detailed section and project pages.
- Three-language support.
- Bubble movement and interaction.

Each requirement must be clear, realistic and testable.

### Task C — Non-functional requirements

Create at least 8 non-functional requirements with stable identifiers such as NFR-01 and NFR-02.

Cover:

- Responsiveness.
- Usability.
- Accessibility.
- Privacy.
- Security.
- Performance.
- Maintainability.
- Browser compatibility.

Consider reduced-motion preferences, keyboard navigation, readable text and a usable mobile alternative to the physics-based interface.

Use measurable acceptance conditions wherever practical. Clearly distinguish proposed quality targets from verified results.

### Task D — User stories and acceptance criteria

Create at least 8 user stories using the following format:

As a [type of user], I want [goal], so that [benefit].

Assign stable US identifiers.

For each user story, write testable acceptance criteria using Given / When / Then.

Assign unique AC identifiers and link them to relevant functional and non-functional requirements.

Ensure that every requirement has a planned verification method.

### Task E — Agile product backlog

Create a prioritized backlog.

Include:

- Backlog item ID.
- Description.
- Related requirement IDs.
- Priority using MoSCoW.
- Dependencies.
- Planned iteration.
- Acceptance criteria references.
- Current status.

Use at least three development iterations:

Iteration 1: Basic functional prototype.

Iteration 2: Manga-inspired visual design, bubble interaction, detailed pages and multilingual experience.

Iteration 3: Physics improvements, responsive behavior, accessibility, testing, refactoring and release preparation.

Keep the first iteration small. Advanced visual effects and physics must not block the basic prototype.

### Task F — Development checkpoints

Document five teacher supervision checkpoints:

1. Requirements Approval.
2. Design Approval.
3. Prototype Review.
4. Quality Review.
5. Launch Review.

Prepare a template to record actual teacher feedback, decisions and resulting changes.

Do not claim that any teacher approval has already happened.

### Task G — AI experiment preparation

The following external design skills may be evaluated in later stages:

- Impeccable — primary candidate.
- Taste Skill — second candidate.
- Hallmark or Uizze — secondary review and polish candidates.

Do not install or execute these tools during this step.

Record them as planned experiments, not confirmed dependencies.

The future design experiments should use the same baseline prototype and visual reference so their results can be compared fairly.

## Required files

Create or update only the following planning and documentation files:

- README.md
- AGENTS.md
- docs/01-requirements/project-scope.md
- docs/01-requirements/functional-requirements.md
- docs/01-requirements/non-functional-requirements.md
- docs/01-requirements/user-stories.md
- docs/01-requirements/acceptance-criteria.md
- docs/01-requirements/product-backlog.md
- docs/01-requirements/iteration-plan.md
- docs/01-requirements/checkpoints.md
- docs/01-requirements/risk-register.md
- docs/ai-evidence/README.md
- docs/ai-evidence/01-planning-prompt.md
- docs/development-log.md

Preserve existing useful repository files.

The AGENTS.md file must instruct future coding agents to work on one approved development stage at a time, preserve existing functionality, verify changes and report limitations.

Save this exact initial planning prompt in docs/ai-evidence/01-planning-prompt.md.

Use clear, simple professional English suitable for a university software engineering report.

## Strict restrictions

- Do not generate HTML, CSS, JavaScript, TypeScript or React application code.
- Do not initialize Vite.
- Do not install npm packages.
- Do not install design skills.
- Do not implement animations or bubble physics.
- Do not create the final UI.
- Do not create UML diagrams yet.
- Do not fabricate screenshots, test results, AI evaluations or teacher feedback.
- Do not include private personal data.
- Do not execute git push.
- Do not start the next development stage automatically.

## Verification

Before completing this stage:

1. Check that there are at least 12 functional requirements.
2. Check that there are at least 8 non-functional requirements.
3. Check that there are at least 8 user stories.
4. Check that all identifiers are unique and references are consistent.
5. Check that every requirement has a planned verification method.
6. Check that the backlog and iterations cover the project scope.
7. Check that no application code or dependencies were introduced.
8. Run git diff --check and inspect git status.

## Final response

Provide:

1. A summary of completed work.
2. A list of created and modified files.
3. The number of functional requirements, non-functional requirements, user stories and acceptance criteria.
4. A summary of the planned iterations.
5. Verification results.
6. Unconfirmed information and remaining decisions.
7. A proposed Git commit message.

Stop after completing Step 01.

Wait for my review before committing or proceeding to Step 02.