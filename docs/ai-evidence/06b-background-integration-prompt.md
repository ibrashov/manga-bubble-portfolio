# Step 06B — Original Manga Background Integration

## Project context

Project: Manga Bubble Portfolio

Workspace:
C:\dev\manga-bubble-portfolio

Branch: main

Current baseline: v0.2.0-selected-design

The owner has selected an original AI-generated manga background featuring KBTU-inspired architecture, Almaty mountains, sakura blossoms and a lavender sky.

The existing Impeccable implementation is the selected design foundation.

## Objective

Integrate the approved background into the existing homepage and improve its visual composition without changing existing functionality.

Complete only this development stage.

## Task 1 — Preparation

- Read AGENTS.md and relevant project documentation.
- Verify the current branch, baseline tag and Git status.
- Locate the approved image in src/assets/images/.
- Visually inspect the approved image and the original concept reference.
- Inspect the current homepage and its CSS.
- Record the original image dimensions, file size and SHA-256 hash.

If the approved image is missing, report the issue. Do not substitute another illustration.

## Task 2 — Image optimization

Preserve the original approved image.

Create optimized WebP versions suitable for desktop and mobile use.

Maintain the original artistic quality, ink outlines, halftone details and lavender palette.

Do not stretch, distort or excessively compress the image.

Record the original and optimized asset sizes.

Ensure the static build copies the required image assets into dist using correct relative or deployment-compatible paths.

Do not introduce runtime dependencies.

## Task 3 — Background integration

Replace the current homepage SVG campus background with the approved manga illustration.

Requirements:

- Full-width immersive background.
- Preserve the original image proportions.
- Keep the mountains, university architecture and sakura visible where possible.
- Use intentional responsive cropping.
- Maintain readable foreground content.
- Avoid excessive overlays, blur or darkening.
- Prevent duplicated decorative scenery from the previous SVG background.
- Preserve the approved original image without destructive modification.

The background must remain independent from the interactive UI.

## Task 4 — Bubble composition

Preserve the Impeccable bubble design and improve its integration with the new artwork.

Maintain:

- One dominant central profile bubble.
- Seven surrounding category bubbles.
- Projects as the most prominent category bubble.
- Glossy lavender surfaces.
- Black manga-style outlines.
- White specular highlights.
- Subtle halftone shading.
- Readable labels and meaningful icons.

Adjust bubble placement, proportions, contrast and shadows only where necessary to complement the new background.

The bubbles must look like natural elements of the illustrated scene rather than unrelated UI components placed over an image.

Preserve the neutral profile placeholder until the owner provides an approved portrait.

Fix the tight Achievements label on small screens.

Do not implement expansion, dragging or physics yet.

## Task 5 — Responsive behavior

Verify the homepage at:

- 1920 × 1080.
- 1440 × 900.
- 768 × 1024.
- 375 × 812.
- 320 × 640.

Ensure:

- No horizontal overflow.
- No overlapping interactive targets.
- No clipped labels.
- Comfortable keyboard focus.
- Readable text against the background.
- Appropriate mobile background cropping.

The mobile page may use a different background crop or optimized image variant.

## Task 6 — Verification

Run the production build and repeat existing baseline checks.

Verify:

- All existing routes.
- All eight bubble links.
- Conventional navigation.
- Project detail navigation and reload.
- Keyboard focus.
- Responsive layout.
- Image loading.
- Browser console errors.
- Failed network requests.
- Production build size.
- git diff --check.

Capture actual browser screenshots at all five viewport sizes.

Do not fabricate test results or performance scores.

## Task 7 — Documentation and evidence

Create:

- docs/06-visual-design/background-integration.md
- docs/06-visual-design/asset-provenance.md
- docs/06-visual-design/verification.md
- docs/06-visual-design/screenshots/
- docs/ai-evidence/06b-background-integration-prompt.md

Document that the illustration was generated using ChatGPT Image Generation and selected by the website owner.

Describe the architecture as an artistic interpretation inspired by KBTU and Almaty, not an exact documentary representation.

Update the asset inventory, development log and AI evidence index.

## Restrictions

- Do not modify experimental branches.
- Do not use Taste Skill, Hallmark or Uizze.
- Do not implement bubble expansion.
- Do not implement bubble physics.
- Do not implement complete multilingual support.
- Do not generate or fabricate a personal portrait.
- Do not add unconfirmed personal information.
- Do not redesign all internal pages.
- Do not deploy.
- Do not commit or push automatically.
- Do not begin the next stage.

## Final response

Report:

1. Visual changes.
2. Original and optimized image sizes.
3. Changed files.
4. Background integration approach.
5. Responsive adjustments.
6. Actual verification results.
7. Desktop and mobile screenshots.
8. Local preview URL.
9. Remaining limitations.
10. Proposed Git commit message.

Stop after integrating the approved background and wait for owner review.