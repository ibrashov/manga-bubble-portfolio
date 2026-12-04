$impeccable

# Step 05A — Controlled Impeccable Design Experiment

## Project context

Project: Manga Bubble Portfolio

Experiment workspace:
C:\dev\manga-portfolio-impeccable

Expected Git branch:
experiment/impeccable

Baseline:
v0.1.0-baseline

University assignment:
KBTU Software Engineering — TSIS #01.

This is a controlled visual design experiment. The existing functional prototype must remain intact in the main repository.

The project has already completed requirements engineering, content and privacy planning, software design, UML, architecture decisions and initial functional implementation.

## Primary objective

Transform the existing neutral homepage into a visually exceptional manga-inspired interactive portfolio concept using the Impeccable design skill.

Do not build a generic personal portfolio website.

The result should feel like a carefully art-directed, original digital manga world rather than a conventional AI-generated landing page.

## Task A — Verify the experiment environment

Before making changes:

1. Confirm that the current workspace is C:\dev\manga-portfolio-impeccable.
2. Confirm that the current branch is experiment/impeccable.
3. Confirm that the experiment starts from v0.1.0-baseline, apart from explicitly identified skill installation files.
4. Verify that Impeccable is installed and available.
5. Record the actual Impeccable version or source revision.
6. Read AGENTS.md, README.md and the relevant requirements and design documents.
7. Read docs/03-design/design-experiment-plan.md.
8. Locate and visually inspect the selected concept image in docs/references/.
9. Inspect the existing application source, build process and baseline screenshots.

If the skill is unavailable or the visual reference cannot be inspected, report the limitation instead of pretending that the experiment uses it.

Do not modify the main repository worktree.

## Task B — Artistic direction

The selected reference is the primary artistic direction.

Preserve its essential visual identity:

- Light manga-inspired atmosphere.
- Pastel lavender and lilac colors.
- Black ink outlines.
- Delicate halftone shading.
- Illustrated campus and sky atmosphere.
- Sakura-inspired decorative details where appropriate.
- Circular glossy bubbles.
- A dominant central profile bubble.
- Elegant, expressive typography.
- Carefully composed asymmetry and visual depth.
- A clean and functional website header.

The result should be artistic, immersive and memorable while remaining a real usable website.

Avoid:

- Generic SaaS landing pages.
- Standard dashboard card grids.
- Excessive rounded rectangular cards.
- Random blue and purple gradients.
- Generic AI-generated decorative icons.
- Excessive glassmorphism.
- Unnecessary marketing slogans.
- Artificial testimonials.
- Fabricated personal information.
- Overcrowded visual effects.

Every visual choice must support the selected manga concept.

## Task C — Homepage composition

Create a distinctive full-screen homepage scene.

The central Profile Bubble must be the main visual anchor.

Surround it with seven recognizable category bubbles:

- Projects.
- Skills.
- Education.
- Achievements.
- Activities.
- Future Plans.
- Contact.

The composition should feel like a small interconnected world around the website owner.

Use variation in bubble sizes, placement and visual emphasis to create a natural hierarchy.

Avoid arranging every bubble in a mechanically symmetrical grid if a more artistic arrangement remains usable.

The Projects bubble may receive slightly greater visual emphasis because projects are an important part of this portfolio.

Maintain comfortable distances between interactive targets.

All eight bubbles must remain real functional links.

Do not replace real HTML controls with text embedded in images.

## Task D — Profile bubble

Design the central bubble as a future home for an approved personal photograph or original manga portrait.

For now:

- Use a clearly identifiable neutral development placeholder.
- Design a suitable portrait frame.
- Preserve space for the real public name and introduction.
- Do not copy the fictional character or fictional name from the concept image.
- Do not generate false personal identity information.

The placeholder must be easy to replace in a later stage without redesigning the entire homepage.

## Task E — Background and manga details

Develop an atmospheric background using appropriate CSS and original SVG decorative elements.

Consider:

- Manga halftone patterns.
- Delicate ink lines.
- Clouds or sky-inspired shapes.
- Layered background depth.
- Subtle illustrated framing.
- Sakura-inspired decorative silhouettes.
- Carefully controlled negative space.

For this controlled experiment, do not use external image generation, paid image services or downloaded photographic assets.

Do not use the entire reference screenshot as the website background.

The reference must be translated into real, independently implemented web components.

If high-quality illustrated artwork is necessary to fully reproduce the reference, document the required assets for the later production-design stage.

## Task F — Bubble styling

Create a reusable visual system for category bubbles.

Each bubble should have:

- A clearly recognizable circular shape.
- A readable label.
- A meaningful visual symbol.
- A subtle dimensional effect.
- Manga-inspired outlines or halftone details.
- A clear hover state.
- A clear keyboard focus state.
- Consistent interaction affordances.

Do not make all seven bubbles visually identical if meaningful variations improve the composition.

However, preserve a coherent shared design language.

Do not implement bubble expansion, physics, drag interactions or continuous movement during this experiment.

## Task G — Header and navigation

Improve the header while preserving all existing functional navigation.

The header should:

- Fit the manga-inspired visual direction.
- Remain visually lightweight.
- Provide conventional navigation.
- Support keyboard interaction.
- Preserve access to all currently available pages.

The current prototype supports English only.

Do not pretend that Kazakh or Russian translations are implemented.

Do not add non-functional language switching buttons.

Keep the future language selector location in mind.

## Task H — Responsive design

Create a deliberate mobile composition rather than merely shrinking the desktop layout.

On mobile:

- Maintain the profile bubble as the main visual anchor.
- Arrange category bubbles in a compact, readable composition.
- Avoid overlapping controls.
- Keep labels readable.
- Preserve conventional navigation.
- Prevent horizontal overflow.

Verify at the following CSS viewport sizes:

- 1440 × 900.
- 768 × 1024.
- 375 × 812.
- 320 × 640.

## Task I — Technical constraints

Preserve the existing dependency-free static architecture:

- Node.js static build.
- Semantic HTML.
- Plain CSS.
- Existing route manifest.
- Existing content structure.
- Existing static pages.

Do not introduce React, Next.js, Tailwind CSS or a frontend framework.

Do not introduce runtime dependencies.

Do not replace the build system.

Do not change route URLs or remove existing pages.

Make changes to source files, not only generated dist files.

Keep the design maintainable through reusable styles, consistent design tokens and clear component responsibilities.

Do not expose installation files, agent configuration or project documentation in the website build.

## Task J — Preserve functionality

The experiment must retain:

- All eight homepage bubble links.
- All existing conventional navigation.
- All existing main pages.
- Six draft project candidates.
- The existing AI Clip Finder detail page.
- Privacy navigation.
- Keyboard accessibility.
- Direct URL access.
- Local production build.

No existing working feature may be silently removed.

## Task K — Browser inspection and iteration

Build and launch the experimental site on port 4174.

Inspect the actual rendered website in a browser.

Perform one initial implementation pass and up to two focused visual refinement passes.

Prioritize:

1. Fidelity to the manga reference.
2. Composition and typography.
3. Bubble appearance.
4. Readability and accessibility.
5. Mobile layout.

Use Impeccable's design guidance and relevant critique or audit capabilities.

Record important findings, accepted changes and any intentional exceptions to generic design recommendations.

Do not continue making uncontrolled changes beyond this experiment's scope.

## Task L — Experimental verification

Run the existing baseline checks again.

Verify:

- Successful production build.
- All existing routes.
- Bubble navigation.
- Internal links.
- Direct page reload.
- Keyboard focus.
- Text readability.
- Mobile viewport overflow.
- Bubble target overlap.
- Missing or broken assets.
- Absence of private information.
- Absence of fabricated claims.
- git diff --check.

Record actual results.

Where possible, collect comparable objective measurements:

- Production build size.
- Number of runtime dependencies.
- HTML and CSS asset size.
- Browser console errors.
- Available accessibility and performance measurements.

Do not invent Lighthouse scores or other unexecuted measurements.

## Task M — Experiment evidence

Create:

docs/05-experiments/impeccable/experiment-summary.md

docs/05-experiments/impeccable/design-decisions.md

docs/05-experiments/impeccable/verification.md

docs/05-experiments/impeccable/screenshots/

docs/ai-evidence/05a-impeccable-prompt.md

Record:

- Baseline commit identifier.
- Experiment branch.
- Skill version.
- Coding tool and model, if visible.
- Exact prompt.
- Visual reference identifier and hash.
- Start and end time.
- Token usage, if available.
- Number of design refinement passes.
- Changed files.
- Actual test results.
- Remaining limitations.

Capture real screenshots of the running experiment:

- desktop-home-1440.png
- tablet-home-768.png
- mobile-home-375.png
- mobile-home-320.png
- desktop-projects.png

Do not use generated mockups as evidence of the actual running website.

## Strict restrictions

- Do not modify the main branch.
- Do not install or use Taste Skill, Hallmark or Uizze.
- Do not use other design skills in this experiment.
- Do not implement bubble physics.
- Do not implement bubble expansion.
- Do not implement complete multilingual support.
- Do not finalize personal content.
- Do not introduce a backend.
- Do not deploy.
- Do not fabricate evidence.
- Do not assign a final comparative score to your own design.
- Do not merge into main.
- Do not commit or push automatically.
- Do not start Experiment B.

## Final response

Provide:

1. Design concept and implemented visual changes.
2. Impeccable version and actual usage.
3. Explanation of how the result follows the selected manga reference.
4. Changed files.
5. Before-and-after differences.
6. Actual verification results.
7. Desktop and mobile screenshot paths.
8. Remaining visual limitations.
9. Local startup command and preview URL.
10. Proposed Git commit message.

Stop after completing Experiment A.

The website owner will inspect the result before approving further changes.