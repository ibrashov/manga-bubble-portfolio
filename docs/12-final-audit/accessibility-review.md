# Accessibility review

The audit examined rendered Chrome and Edge pages, browser accessibility trees, keyboard sequences, touch emulation, actual Chrome page zoom and axe-core. See the [browser matrix](../13-release-testing/browser-matrix.md) and [measured evidence](../13-release-testing/evidence/).

| Area | Verified behavior |
| --- | --- |
| Semantics and names | Home exposes banner, main, navigation, heading and footer landmarks plus eight named section buttons in each language. Representative internal pages have one primary heading. The home background and inline decorative SVGs stay out of the accessibility tree |
| Keyboard and focus | Tab reaches the Projects bubble with visible focus. Enter opens the preview and places focus at its title. Tab reaches the named Close control. Escape dismisses the preview and restores visible focus to its trigger. The compact locale menu supports Enter, Tab and same-page links. Skip-to-content moves focus to main |
| Zoom and reflow | Chrome's native Appearance setting measured device pixel ratio rising from 1 to 2 and the CSS viewport halving. Home, Projects, Education and Privacy passed for each locale. The scaled 640-CSS-pixel inspection and separate 320/375-pixel tests cover compact layouts and reachable preview controls |
| Motion and touch | Reduced motion disables continuous drift and makes the preview transition immediate in the localized suite. Pause/resume works across locales and persists in the same tab. Direct touch dispatch scrolls the emulated mobile document in its normal flow |
| Script-free access | Ordinary anchors and native disclosures support compact section and language navigation with scripts disabled |
| Automated results | axe-core 4.11.4 checked WCAG 2 and 2.1 A/AA rules on 24 representative states in each run. Gradient, shadow and artwork contrast results requiring human review remain visible in the JSON |
| Contrast | Solid color pairs were measured against the rendered palette. Masthead text measured 15.08:1, body text 16.55:1, pending field text 5.86:1 and hero copy 6.86:1. Actual desktop and narrow screenshots were checked for readability |

The audit added repeatable focus, zoom and scroll checks. Impeccable's mechanical detector returned an empty findings list. Hallmark was unavailable in the inspected tool locations. Manual inspection covered the accepted homepage, expanded previews, project catalogue and case study, mobile localized wrapping, Contact, Privacy and footer. No visual redesign was needed.

Verified progress is limited to the tested paths and browsers. Full contrast across all artwork positions, screen-reader sessions, physical mobile devices and hosted behavior remain open. [W3C reflow and zoom guidance](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)
