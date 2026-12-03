# Prototype verification

Executed on 2026-12-03 with Node.js 24.13.1, Python 3.14.3 and headless Microsoft Edge 158.0.4370.45. The browser checks used Edge's DevTools protocol with Node's built-in WebSocket client. The test server listened only on loopback.

| Command or check | Expected | Observed |
| --- | --- | --- |
| `node --check` on `scripts/build.mjs`, `src/templates/pages.mjs`, `src/navigation/routes.mjs` and `src/localization/locales.mjs` | All four files parse | All four exited successfully. |
| `npm.cmd run build` | Build static route documents and CSS | Generated 12 HTML files and one stylesheet. |
| `python -m http.server 4173 --bind 127.0.0.1 --directory dist` | Serve the prototype locally | Home and direct routes were available on the local server. |
| `node --input-type=module` with local HTTP assertions | All expected pages and internal links resolve, an unknown path returns 404, each HTML file has UTF-8, English language metadata and one main heading | All 12 routes and linked destinations returned HTTP 200. The missing route returned 404. The markup checks passed. |
| Headless Edge with `--headless=new` and a temporary DevTools session | One central and seven surrounding links navigate. Projects lists six candidates, one representative detail works, and direct reload retains the route. | Activated all eight bubbles, returned via shared navigation, opened the project, checked all seven detail fields and reloaded it successfully. |
| Edge DevTools keyboard and viewport checks | Tab reaches the skip link, navigation and central bubble with visible focus. Pages have no horizontal overflow and bubbles stay separate. | Tab reached all specified focus targets and the outline was 3 px. All 11 English pages passed at 320, 375, 768 and 1440 CSS px. The eight bubble targets were at least 44 × 44 CSS px and did not overlap at those widths. |
| Scope and privacy audit | Output includes only expected HTML and CSS, without secrets, personal media, contact destinations or fabricated claims | File inventory matched. The prototype contains draft candidate titles and labeled placeholders. The output check found no external URLs, email links, private-key blocks, client scripts or fictional reference name. |
| Screenshot capture and inspection | Capture actual local pages at desktop and mobile widths | Three PNGs were captured through Edge DevTools from the running site. [Screenshot index](screenshots/README.md) |
| `Get-FileHash`, `git status --short --untracked-files=all`, and `git diff --check` | The saved prompt matches, earlier design and requirements files are intact, and tracked changes pass the whitespace check | Prompt hash matched. Changes were confined to the prototype source, configuration and evidence plus the three requested documentation updates. The whitespace check passed. |

Two attempts to connect to the headless browser under default permissions failed during browser startup. The checks above ran successfully in a temporary Edge session with the requested local permission. Browser coverage is limited to headless Edge with emulated mobile dimensions. Physical devices, a full accessibility audit, other browsers, release benchmarks, hosting and final university acceptance testing remain pending.

## Final baseline review

Repeated Node syntax checks, the production build, the local HTTP checks and the Edge navigation, keyboard, reload and viewport checks. The build generated 12 HTML documents and one stylesheet. All baseline browser checks passed again. Captured and inspected the [Projects listing](screenshots/desktop-projects.png) from the running site. The source and generated output review found no private information, credentials or unapproved personal claims. All earlier documentation commits remain in the local history.
