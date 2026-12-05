# Step 09B design decisions

| Decision | Implementation |
| --- | --- |
| Frame the illustration like a manga spread | A dark plum masthead and footer, fine inset frame, restrained drawn sparkles and the original campus imagery. The original illustration already carries prominent sakura, so the old continuous CSS petal loop was removed. Decorative elements ignore pointer input and stay out of the accessibility tree. |
| Make surfaces read as soap bubbles | Translucent interiors, reflected white arcs, a narrow iridescent ring, localized screentone and a soft shadow. Each category has a related color wash. Dark ink and a light halo improve legibility over the architecture. The painted surfaces stay inside the circular geometry. |
| Give Profile a neutral identity | The original SVG depicts a faceless silhouette contained inside an offset manga panel. Profile uses the largest italic title. The visitor-facing placeholder badge was removed from the collapsed bubble. The existing draft copy and content records still hold the approval status. |
| Keep the page in view on small laptops | The desktop masthead uses one line and the compact version uses native `details` and `summary`. Current-page styling remains visible with the navigation available. The English badge displays the available locale. No extra JavaScript is needed for the menu or header. |
| Treat expanded previews as part of their bubbles | Each scene bubble passes its tint to the in-place preview surface. A light reading center, brush-style heading rule and clear actions keep the content legible. Projects introduces numerals and thin rules while preserving the candidates, their order and the one available detail link. |
| Respect the motion contract | The four controllers, anchor percentages, breakpoint rules for spatial versus flow layouts and simulation radii remain the checkpoint implementation. The landing scene's vertical framing and control appearance were adjusted in CSS. The bubble section links still work without JavaScript. |
| Keep typography local | Georgia and its local serif fallbacks provide the italic editorial headings. System sans-serif handles navigation, controls and longer text. The stacks support Latin and Cyrillic through installed glyph coverage and operating-system fallback. |

## Skill use

- **Impeccable 4.13.2** from the preserved `experiment/impeccable` worktree, with launcher engine **0.1.36**. Used context loading, the portfolio Experience guidance, the craft floor and a final mechanical design scan. The established project brief and concept supplied the product constraints. The review used the running production build in Edge.
- **Taste Skill `design-taste-frontend` 2.5** from the preserved Taste worktree. Consulted the installed design guidance and applied the owner-approved numbered Projects direction documented by the comparative experiment. The Taste template and runtime were outside this scope.
- **Hallmark** was not found in the checked installations. No Hallmark review was executed.

The original concept remains the composition reference. Its sample personal details and example project listings were excluded from the working site. [Approved reference](../references/concept-01.png)
