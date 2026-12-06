# Requirements-to-design mapping

Reviewed the official TSIS #01 PDF, pp. 22–23. Task 03 requires a sitemap, desktop and mobile wireframes, sequence or use-case and component or class diagram sources, architecture and language/storage explanations, and at least two decisions with trade-offs. This package prepares those artifacts. The Step 01 and Step 02 baselines are preserved.

| Requirement | Design response | Artifact | Planned verification |
| --- | --- | --- | --- |
| FR-01 | ProfileBubble, approved introduction and image | [Design](sitemap.md) | AC-01 |
| FR-02 | Global navigation, skip link and Home links | [Design](navigation-design.md) | AC-01 |
| FR-03 | Education route with KBTU, major, required high school, coursework and empty states | [Design](sitemap.md) | AC-02 |
| FR-04 | Projects index, approved summaries and detail links | [Design](sitemap.md) | AC-03 |
| FR-05 | Skills route with approved grouped content | [Design](sitemap.md) | AC-02 |
| FR-06 | Achievements and Hobbies and Activities routes with distinct headings | [Design](sitemap.md) | AC-04 |
| FR-07 | Future Plans route and preview | [Design](sitemap.md) | AC-04 |
| FR-08 | Approved professional links only | [Design](navigation-design.md) | AC-05 |
| FR-09 | Linked Privacy route, reviewed site and host practices | [Design](sitemap.md) | AC-05 |
| FR-10 | Single preview, approximate 2× size when safe and mobile reflow | [Design](bubble-interaction.md) | AC-06, AC-07, AC-08 |
| FR-11 | Close, Escape, layout and focus restoration | [Design](bubble-interaction.md) | AC-06, AC-08 |
| FR-12 | Physical detail routes and return navigation | [Design](navigation-design.md) | AC-03, AC-06 |
| FR-13 | Locale URLs, dictionaries, metadata and context preservation | [Design](localization-design.md) | AC-08, AC-09 |
| FR-14 | Bounded optional drift and pointer affordance | [Design](physics-design.md) | AC-06 |
| FR-15 | Static HTTPS deployment to free InfinityFree subdomain | [Design](architecture.md) | AC-10 |
| NFR-01 | In-flow preview, static grid at constrained sizes, 320–1440 px checks | [Design](bubble-interaction.md) | AC-07 |
| NFR-02 | One-action Home, two-action project entry, 44 px controls | [Design](navigation-design.md) | AC-01, AC-03, AC-07 |
| NFR-03 | Native controls, strong focus, 4.5:1 contrast and 200% zoom checks | [Design](bubble-interaction.md) | AC-08 |
| NFR-04 | System motion preference and immediate layouts | [Design](bubble-interaction.md) | AC-08 |
| NFR-05 | Approved release filter and review image metadata and public files | [Design](architecture.md) | AC-05 |
| NFR-06 | HTTPS, mixed-content and secret audit | [Design](architecture.md) | AC-10 |
| NFR-07 | Optional physics and median LCP target ≤2.5 s over three cold runs | [Design](physics-design.md) | AC-10 |
| NFR-08 | Shared locale data and reusable templates | [Design](localization-design.md) | AC-11 |
| NFR-09 | Static navigation and planned Chrome, Edge, Firefox, Safari, Android Chrome and iOS Safari checks | [Design](navigation-design.md) | AC-10 |

The following remain design proposals. CR-02-01 keeps achievements and activities separate for the seven-category desktop design. Under CR-02-02, previous high school is a required assignment category with owner confirmation and publication approval pending. CR-02-03 and CR-02-04 retain options for the portrait medium and approved project roster. Hosting, content, dependencies and teacher review remain pending.

## Step 08 and Step 08B–08D implementation trace

The owner extended FR-14 to all eight bubbles, including the Profile, and in Step 08B–08D required FR-10, FR-11 and FR-14 previews to expand the selected bubble in place from its live coordinate without duplicate bubbles or left-side grid rearrangement, support outside-click dismissal, and preserve 1-click direct switching. Accepted by the owner at `v0.5.0-interactive-physics`. See [requirements-change.md](../08-bubble-physics/requirements-change.md), [in-place-expansion.md](../08-bubble-physics/in-place-expansion.md), and [08d-physics-restoration.md](../08-bubble-physics/08d-physics-restoration.md). The original design mappings above record the Step 03 proposal.

## Steps 10–11 implementation trace

| Existing requirements | Local implementation and review status | Evidence |
| --- | --- | --- |
| FR-01, FR-03, FR-05–FR-08 / AC-01, AC-02, AC-04, AC-05 | Section and profile structures exist. The personal introduction, confirmed education, skills, activities, plans and public contact remain pending owner input. | [Owner checklist](../10-internal-pages/owner-content-checklist.md) |
| FR-02, FR-04, FR-12 / AC-01, AC-03, AC-06 | Global, breadcrumb and Home navigation connect eight sections and Privacy. Six candidate project routes link from the homepage preview and catalogue. Publication approval remains pending. | [Project pages](../10-internal-pages/project-page-inventory.md) |
| FR-09, NFR-05 / AC-05 | Privacy describes the local behavior. The hosting statement and release content require review before publication. | [Privacy classifications](../02-content/privacy-classification.md) |
| FR-13, NFR-08 / AC-08, AC-09, AC-11 | Three equivalent route sets with localized UI, content and metadata share templates and assets. | [Translation coverage](../11-localization/translation-coverage.md), [verification](../11-localization/verification.md) |
| FR-10, FR-11, FR-14, NFR-01–NFR-04 / AC-06–AC-08 | Existing enhancement controllers drive all localized homepages. Local browser checks and remaining limits are recorded. | [Verification](../11-localization/verification.md) |
| FR-15, NFR-06, NFR-07, NFR-09 / AC-10 | Local artifact is available. Hosted HTTPS, cross-browser release checks and Lighthouse acceptance remain future stages. | [Route inventory](../11-localization/route-inventory.md) |
