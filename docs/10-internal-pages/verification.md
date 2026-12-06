# Step 10 · Internal-page verification

The starting point was clean `main` at `8254342`. The brief records owner acceptance of the homepage at 10/10. The expected `v0.6.0-premium-homepage` tag was absent locally, so the pre-change build from that commit served as the comparison. The four homepage interaction modules match the starting commit byte for byte.

## Browser evidence

- [Before](screenshots/before/) contains five Edge captures from the pre-change build.
- [Desktop](screenshots/) contains English captures of all nine internal sections and all six project details at 1440 × 900.
- The same directory contains Russian and Kazakh catalogue, Education and Study Materials Exchange captures at 375 × 812.
- [Localized evidence](../11-localization/screenshots/) contains Home, desktop and mobile expansion, and keyboard language selection in the compact header.
- The [browser demonstration](../11-localization/localized-portfolio-demo.mp4) follows a real drag, Projects expansion, project navigation, language change, return to a floating homepage and compact navigation.

Edge checked each of the 45 localized internal pages at eight viewport sizes, from 320 × 640 to 1920 × 1080. It checked that each page reflowed without horizontal overflow or clipped masthead controls and had one primary heading. The route crawl checked each direct project URL and every generated internal destination. The browser reloaded a project detail, followed equivalent locale links, navigated with Back and Forward, and reached a project on the compact menu path with scripts disabled.

The visual refinement tightened the localized desktop masthead, chose a Kazakh display face with the required glyphs and kept catalogue numbers on one line on mobile. The final reflow run included the number-wrapping check. Selected solid palette contrast pairs were checked. The full results and limits are in [Step 11 verification](../11-localization/verification.md).

## Content and privacy

Cross-checked the six projects against the project inventory and the required site content against pp. 10 and 34–35 of the assignment. The build keeps personal information, education specifics, project facts, media and external links pending until confirmed. The two WebP files reported no EXIF or XMP metadata. The local scan found no matches for private key markers, selected token formats, local user paths or a common personal email domain. The preview contains no forms, accounts or third-party scripts. Hosting review remains separate. The [owner checklist](owner-content-checklist.md) records the mandatory open fields.
