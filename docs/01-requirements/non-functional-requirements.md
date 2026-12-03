# Non-functional requirements

These are proposed quality targets for review. Measurements are pending. Acceptance methods appear in [Acceptance criteria](acceptance-criteria.md).

| ID | Quality area | Proposed acceptance condition | Verification |
| --- | --- | --- | --- |
| NFR-01 | Responsiveness | At viewport widths of 320, 375, 768 and 1440 CSS pixels, primary content and controls fit without horizontal scrolling. Provide a static touch-friendly layout when drifting bubbles cannot fit. | AC-07 |
| NFR-02 | Usability | From any portfolio page, reach Home in one action. From Home, open a project detail in at most two actions. Mobile tap targets for primary controls are at least 44 × 44 CSS pixels. | AC-01, AC-03, AC-07 |
| NFR-03 | Accessibility | Complete navigation, previews and language switching using only the keyboard with visible focus and no traps. Normal text contrast is at least 4.5:1. Text remains readable at 200% zoom without clipping. | AC-08 |
| NFR-04 | Reduced motion | When the system requests reduced motion, disable continuous drift and animated expansion while keeping preview, collapse and detail navigation usable. | AC-08 |
| NFR-05 | Privacy | Publish only owner-approved data and imagery. Check image metadata and the published file set for private contact details, location metadata and other unintended personal data. | AC-05 |
| NFR-06 | Security | Serve all public routes and assets over HTTPS with zero mixed-content requests. Keep credentials and secrets out of the tracked and published files. | AC-10 |
| NFR-07 | Performance | On the release candidate, target a median homepage LCP of at most 2.5 seconds across three cold runs using the same Lighthouse mobile configuration. Record the configuration and results. | AC-10 |
| NFR-08 | Maintainability | Keep repeated portfolio content and translations in documented shared sources. A maintainer can update one project title per language without editing page layouts. | AC-11 |
| NFR-09 | Browser compatibility | On the latest stable Chrome, Edge, Firefox and Safari available at quality review, test Home, preview navigation, direct detail URLs and language switching. Include Android Chrome and iOS Safari in the test matrix. | AC-10 |
