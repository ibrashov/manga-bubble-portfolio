# Step 05A · Verification

Executed 2026-12-04 with Node.js 24.13.1 and headless Edge 158.0.4370.45 against the production output on loopback port 4174.

| Check | Result |
| --- | --- |
| Node syntax, build, and whitespace | Five JavaScript modules parsed. `npm.cmd run build` produced 12 HTML files and one stylesheet. `git diff --check` passed. |
| Routes and HTML | Root and all 11 English pages returned 200. Each English page had UTF-8, `lang=en` and one main heading. All 11 English routes reopened and reloaded directly in Edge. |
| Internal destinations and exclusions | All 13 distinct local page and asset URLs checked returned 200. An unknown URL and the agent configuration, documentation and temporary browser-profile paths returned 404. |
| Bubble links and projects | Activated all eight bubble anchors and arrived at their intended routes. Projects rendered six draft candidates. The AI Clip Finder detail rendered seven draft fields. Privacy remained reachable through shared and Contact navigation. |
| Keyboard | Tab reached the skip link, all ten header links and the central profile link with a visible outline. Enter on the profile navigated to About Me. |
| Viewports | All 11 English pages passed the horizontal overflow check at 320, 375, 768 and 1440 CSS px. The final home captures at the exact requested dimensions showed readable labels and zero overlapping bubble bounding boxes. The smallest measured bubble target was 122 CSS px wide. |
| Browser and output privacy | Edge logged no runtime, console or request errors during the browser run. The generated source scan found no external URLs, email or telephone destinations, private-key markers, client scripts or the reference's fictional name. The content source and route manifest were untouched. |
| Impeccable | The 4.13.2 CSS detector returned an empty findings array. The shot command also captured the live page at 1440 × 900 and 390 × 844. |

| Production output | Tagged baseline | Experiment |
| --- | ---: | ---: |
| HTML bytes across 12 files | 23,669 | 29,446 |
| CSS bytes | 3,097 | 6,502 |
| Total uncompressed bytes | 26,766 | 35,948 |
| Runtime dependencies | 0 | 0 |

The baseline was rebuilt from a temporary archive of the tag. The experiment adds 9,182 uncompressed bytes, including inline SVG. Lighthouse, physical devices, additional browsers and a full accessibility audit were outside this run. The interactive checks used an emulated viewport and a keyboard sample that ends at the first bubble.

## Screenshot evidence

These are full-page captures of the running experiment at the listed CSS viewport sizes, including content below the fold.

- [Desktop home · 1440 × 900](screenshots/desktop-home-1440.png)
- [Tablet home · 768 × 1024](screenshots/tablet-home-768.png)
- [Mobile home · 375 × 812](screenshots/mobile-home-375.png)
- [Mobile home · 320 × 640](screenshots/mobile-home-320.png)
- [Desktop Projects · 1440 × 900](screenshots/desktop-projects.png)

The original supplementary Impeccable browser captures are [desktop ? 1440 ? 900](screenshots/impeccable-shot-1440.png) and [mobile ? 390 ? 844](screenshots/impeccable-shot-390.png).

## Preservation rerun

On 2026-12-04, the approved source rebuilt successfully. Headless Edge repeated all 11 direct route reloads, 44 route and viewport checks, eight bubble activations, visible keyboard focus through the first bubble and 13 local URL checks. The output privacy scan passed, four negative requests returned 404, and Edge logged zero errors. The Impeccable CSS detector returned an empty findings array. The prompt and reference hashes matched the original record. The original captures were preserved.
