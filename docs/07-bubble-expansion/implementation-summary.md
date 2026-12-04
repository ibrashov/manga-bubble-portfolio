# Step 07 — Interactive bubble expansion

Implemented on `main` from the committed Step 06B tag `v0.3.0-manga-background`. The approved background, Impeccable collapsed composition, neutral portrait placeholder, conventional header navigation and static detail routes are preserved.

- `src/templates/bubble-hub.mjs` emits ordinary section links, one empty preview region and inert HTML templates for the eight previews.
- `src/content/en.json` stores the draft preview topics and existing candidate project titles. `src/localization/en.json` stores interface labels.
- `src/interaction/bubble-preview.mjs` enhances the links into native buttons, manages selection and focus, and renders the chosen template in the single preview region.
- `src/styles/bubble-preview.css` owns expanded layouts, manga styling and reduced-motion transitions. `src/templates/pages.mjs` loads the client assets on Home only. `scripts/build.mjs` copies the assets during the dependency-free static build.

Each section has a valid destination. Projects lists six draft titles, with an individual link only for the existing AI Clip Finder detail. Contact provides the Contact and Privacy page links. Other preview rows identify topics whose personal details are pending.

## Requirements status

| Requirement | Step 07 status |
| --- | --- |
| FR-10 and FR-11 | Implemented. Eight previews, single selection, Close, Escape and focus restoration verified against the applicable portions of AC-06 through AC-08. |
| FR-02 | Implemented. Conventional and script-free links verified. |
| FR-12 | Partial. All previews link to existing section pages. Projects links to the available detail, which supports direct reload and return. The remaining approved project pages are pending. |
| NFR-01 and NFR-02 | Verified for the Step 07 scope. Expanded layout, page width and control geometry passed at five viewport sizes. |
| NFR-03 and NFR-04 | Verified for the current preview behavior. Keyboard and reduced-motion checks passed in Edge. Full accessibility acceptance remains pending, including language switching, which is still deferred. |
| FR-13 and FR-14 | Complete localization and physics remain deferred. |

This stage advances PB-04, PB-05 and the interaction-related checks in PB-08. See the [interaction design](interaction-design.md) and [verification record](verification.md).
