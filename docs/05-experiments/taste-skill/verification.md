# Experiment B verification

Run locally on December 4, 2026 with Node.js 24.13.1 and headless Microsoft Edge 158.0.4370.45. The site's production files were served at `http://127.0.0.1:4175/en/`. Screenshots and browser assertions used the same Edge DevTools protocol approach as Step 04.

| Check | Observed result |
| --- | --- |
| Node syntax and production build | Both edited modules parsed. Build wrote 12 HTML documents and one CSS file. |
| HTTP routes and link crawl | Root plus all 11 English documents and all root-relative linked targets returned 200. Unknown route returned 404. Each document had English metadata, UTF-8 and one H1. |
| Browser navigation | Pointer activation opened every bubble destination. Projects showed six draft candidates. The AI Clip Finder link opened its detail with seven fields and direct reload retained the route. |
| Keyboard | Sequential Tab reached the skip link first, then conventional navigation and the profile bubble. Skip and profile focus had a 3 px outline. |
| Viewports | All 11 English pages had no horizontal overflow at the four required sizes. All eight bubble target boxes were disjoint and labels fit within the measured bounds. Minimum bubble widths were 128, 108.8, 110.4 and 110.4 CSS px respectively. The reduced-motion emulation reported no entrance animation. |
| Assets, console and privacy | Zero logged browser errors on the final route walk. A transient implicit favicon 404 was resolved by embedding the site's icon. The build audit found only HTML and CSS, with no external HTTP links, email or telephone destinations, private-key blocks, client scripts or fictional reference name. Review found no new personal details or fabricated claims. |
| Git whitespace | `git diff --check` exited successfully. Git separately warned about automatic LF-to-CRLF conversion in the CSS working copy. |
| Taste Skill copy lint | 45 words, 0 failures, 0 warnings. |

## Production byte counts

Locally rebuilt from the frozen tag for baseline, compared with the verified variant. Sizes are uncompressed file bytes.

| Measurement | Baseline | Experiment B |
| --- | ---: | ---: |
| HTML, 12 files | 23,669 | 34,794 |
| CSS, one file | 3,097 | 8,061 |
| Total | 26,766 | 42,855 |
| Runtime dependencies | 0 | 0 |

## Browser captures

- [Desktop home, 1440 × 900](screenshots/desktop-home-1440.png)
- [Tablet home, 768 × 1024](screenshots/tablet-home-768.png)
- [Mobile home, 375 × 812](screenshots/mobile-home-375.png)
- [Mobile home, 320 × 640](screenshots/mobile-home-320.png)
- [Desktop Projects, 1440 × 900](screenshots/desktop-projects.png)

The captures are viewport screenshots. Lower mobile bubbles appear after scrolling. Browser results cover headless Edge emulation. Physical devices, assistive technology, full accessibility auditing, and three cold mobile Lighthouse runs were outside the measured coverage. No Lighthouse score or LCP median was recorded.

## Taste Skill browser results

**GATE: FAIL 21 (round 2 of 3).** Five warnings. No waivers were applied. The gate ran its desktop, mobile and 320 px checks. The 21 open findings included eight container-edge findings, two section-height findings, two off-grid findings, and one each for flush, CTA, first-screen copy fact, missing moment, one-section rhythm, wrapping navigation, footer left-edge alignment, screen height and hero-fold classification. These reflect the full-bleed illustrated layer, organic bubble positions, compact footer, wrapped conventional navigation, and absence of a sales action or secondary choreographed section. The five warning categories were footer flush spacing, page metadata, share metadata, navigation spacing and button contrast. The standalone layout command was not run separately from the gate.

The standalone Taste Skill performance script passed with **0 failures and 0 warnings** at both widths. It reported 8.7 KiB transfer, three requests, no loaded font files or parsed client JS, zero broken requests and zero layout shift. Its three-sample CPU-relative LCP was 204 ms at 1440 px (184–532 ms) and 144 ms at 390 px (140–196 ms). These local measurements use the skill's harness. The Step 04 logs contain no equivalent timing measurements.

## Individual layout gate findings

The service preset is the nearest available checker category. The following entries record the original round-two result. “Concern” identifies something relevant to usability or accessibility that may merit review. The approved visual files were held fixed during finalization.

| # | Failure | Assessment |
| --- | --- | --- |
| 1 | `flush`, campus SVG meets the section's lower edge at 1440 | **Project-specific conflict.** The decorative artwork intentionally bleeds to the ink divider. No control meets that edge. |
| 2 | `cta`, hero has no standalone button at 1440 or 390 | **Project-specific conflict.** The eight semantic bubble links are the primary interaction. All eight destinations were verified. |
| 3 | `copy-fact`, no qualifying hard fact in the first screen at 1440 | **Project-specific conflict.** The assignment is a portfolio prototype with unapproved personal fields. The first screen identifies the portfolio and offers section links. |
| 4 | `moment-none`, no dealt service-page moment at 1440 | **Project-specific conflict.** The approved scene is the single visual composition, with an entrance and no continuous movement. |
| 5 | `section-height`, 62 px footer falls short of a 900 px screen at 1440 | **Project-specific conflict.** The footer carries version and privacy links in a compact strip. |
| 6 | `section-height`, campus starts 62 px below the nominal screen grid at 1440 | **Project-specific conflict.** It starts directly below the in-flow masthead and fills the rest of the opening screen. |
| 7 | `one-section`, footer appears when the viewport is aligned to the campus start at 1440 | **Project-specific conflict.** Scrolling past the masthead can reveal the footer strip. The top-of-page capture confirms the full scene fits the first screen. |
| 8 | `container-edges`, campus inset 120 px versus masthead inset 96 px at 1440 | **Project-specific conflict.** Both regions are centered, using different widths for the conventional header and placed bubbles. |
| 9 | `container-edges`, skip link outside the kit's recognized containers at 1440 | **Project-specific conflict.** The skip link is the first tab stop and its 3 px focus outline was verified. |
| 10 | `container-edges`, header lacks the kit-recognized `header.nav` structure at 1440 | **Project-specific conflict.** The existing semantic header contains a named navigation landmark and route links. |
| 11 | `container-edges`, footer lacks the kit-recognized `footer.closing` structure at 1440 | **Project-specific conflict.** The semantic footer contains the version and a verified Privacy link. The checker grouped additional descendants into this finding. |
| 12 | `container-edges`, Skills bubble starts off the expected split line at 1440 | **Project-specific conflict.** Skills is deliberately positioned around the profile. Target bounds passed the overlap check. |
| 13 | `container-edges`, Achievements and grouped peer bubble content start off the expected split line at 1440 | **Project-specific conflict for alignment.** The tablet screenshot separately shows that the Achievements label has tight visual clearance against its rim, even though the label passed the box-fit check. |
| 14 | `container-edges`, centered scene heading does not span or align to the target container at 1440 | **Project-specific conflict.** The heading is centered above the profile. |
| 15 | `container-edges`, full-width decorative SVG exceeds the content container at 1440 | **Project-specific conflict.** The SVG is hidden from assistive technology and leaves the links as live text. |
| 16 | `nav`, header links wrap to three rows at 390 | **Concern.** Wrapping preserves all routes and avoids horizontal overflow, but takes a sizable share of the first viewport at small widths. |
| 17 | `off-grid`, Achievements link and grouped nav items begin 9 px inward from the expected mobile line at 390 | **Project-specific conflict.** The inset comes from link padding within the wrapped navigation. |
| 18 | `off-grid`, Privacy link and grouped elements including the scene heading miss the expected mobile line at 390 | **Project-specific conflict.** The wrapped Privacy link uses the same padding as other links and the scene heading is centered. |
| 19 | `edge-left`, footer Privacy link is right-aligned at 1440 and 390 | **Project-specific conflict.** The compact footer visually separates status and privacy navigation. The link remains keyboard reachable. |
| 20 | `screen-short`, campus is 838 px rather than 900 px at 1440 | **Project-specific conflict.** The masthead occupies the remaining 62 px in the opening desktop viewport. |
| 21 | `hero-fold`, campus starts below the masthead rather than at the checker origin at 1440 and 390 | **Concern on mobile.** The desktop composition fits. Mobile keeps the profile first and requires scrolling for the lower categories, especially at 320 × 640. All targets remain reachable. |

| # | Warning | Assessment |
| --- | --- | --- |
| 1 | `flush`, footer version text spacing | **Project-specific conflict.** The short status line is placed inside the compact footer. |
| 2 | `page-meta`, head metadata | **Quality gap.** English, meaningful titles and UTF-8 were verified. The local draft does not provide a page description. |
| 3 | `share-meta`, sharing metadata | **Publication gap.** The local prototype has no approved social-preview image or production domain. |
| 4 | `nav`, Contact item navigation spacing | **Concern.** The warning is retained for review. Browser verification covered route reachability and keyboard focus, with no independent navigation spacing audit across all widths. |
| 5 | `button-contrast`, active Home navigation item | **Accessibility concern.** The gate raised a contrast warning on the active styling. The repeat checks verified focus and target geometry. A full contrast audit was not performed. |

No layout waivers were applied.

## Finalization repeat

Repeated production build, Node syntax checks, the HTTP route and link crawl, and the Edge DevTools viewport, keyboard, pointer, project detail and reload checks on December 4, 2026. The repeat produced the same 42,855-byte build and zero browser errors. The original five PNGs were preserved byte-for-byte. The rerun of the service gate reproduced 21 failures and 5 warnings in a fresh gate session. The reference and saved prompt hashes matched their recorded values. Staged whitespace validation was run before committing.
