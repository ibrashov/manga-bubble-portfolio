# Development log

## 2026-12-03 — Step 01 requirements baseline and agile planning

Prepared the scope, requirements, stories, acceptance criteria, backlog, iteration plan, risk register and teacher checkpoints. Preserved the initial prompt and recorded proposed AI design experiments. The existing concept image remains a preliminary reference.

Planning review is pending. Product tests, hosting verification, teacher decisions and experiment results will be recorded when they occur. Implementation begins in a separately authorized stage.

## 2026-12-03 — Step 02 content, privacy and ethical review

Prepared a preliminary content architecture, multilingual inventory fields, six candidate project templates and a blank owner questionnaire. Added privacy classifications, an ethical risk assessment, asset provenance fields, a trilingual privacy draft and a contact strategy. The Step 01 baseline remains unchanged.

Saved the original Step 02 prompt. Owner confirmation, publication approvals, translation review and hosting verification are pending. Proposed content changes are recorded in the [content architecture](02-content/content-architecture.md).

After the owner supplied the official assignment PDF, cross-checked Task 02 and the required website content. Recorded previous high school as a required assignment category pending owner confirmation, and clarified the controls, asset provenance and third-party permission checks in the Step 02 drafts.

## 2026-12-03 — Step 03 software design, architecture and UML

Reviewed the official Task 03 brief and concept reference. Prepared a sitemap, four editable Mermaid diagrams, six low-fidelity SVG wireframes, a static hosting architecture, interaction and localization designs, five proposed decisions and a future design experiment protocol. Mapped the Step 01 requirements to the design and preserved earlier documentation.

Saved the original design prompt. Design Approval, content and translation approval, dependency selection, hosting verification and experiment results are pending.

Final design review cross-checked the sitemap, six wireframes, architecture, interaction states and five proposed decisions against all 24 baseline requirements and their acceptance references. The Mermaid and SVG sources remain editable. SVG files passed XML checks. Mermaid source structure was checked, and rendering remains pending because no local renderer was available.

## 2026-12-03 — Step 04 initial functional prototype v0.1.0

Built a dependency-free static prototype covering PB-01–PB-03. The homepage has a central profile link and seven static category links. All section routes and one draft project detail are available locally. English is active, and the locale configuration reserves Russian and Kazakh. Saved the original prompt and documented [implementation](04-prototype/implementation-summary.md) and [verification](04-prototype/baseline-verification.md). Teacher review, personal content approval and design experiments remain pending.

## 2026-12-04 — Step 05A Impeccable design experiment

Built a lavender manga-inspired homepage on `experiment/impeccable` from `v0.1.0-baseline`, then adjusted desktop spacing and tablet alignment after inspecting the running site. The local production build, route and reload checks, bubble activation and four viewport checks passed. Saved the [experiment results](05-experiments/impeccable/experiment-summary.md) and [browser evidence](05-experiments/impeccable/verification.md). Owner review is pending.

The owner authorized final preservation as `v0.2.0-impeccable`. Repeated the production and browser checks, preserved the original captures and saved the [complete implementation response](ai-evidence/05a-impeccable-response.md).

## 2026-12-04 — Steps 05C and 05D comparative evaluation and design selection

Preserved the [independent Antigravity evaluation](05-experiments/comparison/comparative-evaluation.md), its reports and browser captures. Verified the evaluated totals of 68.25/90 for Impeccable and 57.75/90 for Taste Skill. Performance remains unverified. The owner [selected Impeccable](05-experiments/comparison/final-design-selection.md) and approved consideration of specified Taste Skill elements in a later stage.

Merged the tagged Impeccable commit into main with both parents preserved. Resolved the development-log conflict by retaining both histories. Node syntax checks and `npm.cmd run build` passed. The separate build from the Impeccable tag produced matching HTML and CSS after line-ending normalization. Local HTTP checks passed for 12 routes and their internal links, and the unknown route returned 404.

Headless Edge verified all eight bubble destinations, Home links, the six Projects entries, project detail reload and return, and keyboard focus. All 11 English pages passed the horizontal-overflow check at 320, 375, 768 and 1440 CSS pixels. Bubble targets measured at least 44 × 44 CSS pixels and did not overlap at those widths. Home and Projects produced eight identical PNG comparisons against the tagged Impeccable build. Performance and hosting remain unverified.

## 2026-12-04 — Step 06B original manga background integration

Integrated the owner-selected ChatGPT Image Generation illustration, retained the original PNG and added desktop and mobile WebPs. Preserved the Impeccable bubble hierarchy and adjusted Projects emphasis and Achievements label spacing. The build, route checks and five viewport checks passed in local Edge. See the [capture and verification record](06-visual-design/verification.md). Changes are pending owner review.

## 2026-12-04 — Step 07 interactive bubble expansion

Added eight progressively enhanced previews, one active section, keyboard focus restoration and reduced-motion transitions. Preserved the original navigation links for script-free use and kept the campus artwork and static detail pages. The local build, 12-route check and 40 preview geometry checks passed. Saved the [prompt](ai-evidence/07-bubble-expansion-prompt.md), [implementation response](ai-evidence/07-bubble-expansion-response.md) and [browser evidence](07-bubble-expansion/verification.md). Owner review remains pending.

## 2026-12-04 — Step 08 interactive bubble physics

Implemented eight native movable circles, including the owner-requested dynamic Profile, and integrated pointer capture, bounded inertia, keyboard stability and a motion toggle with the existing previews. Eleven deterministic tests and the repeated Edge checks passed. Saved the [requirements change](08-bubble-physics/requirements-change.md), [browser and performance evidence](08-bubble-physics/verification.md), [exact prompt](ai-evidence/08-bubble-physics-prompt.md) and [implementation response](ai-evidence/08-bubble-physics-response.md). Owner review remains pending.

## 2026-12-04 — Step 08B in-place animated bubble expansion and physics integration

Transitioned from Codex to Antigravity and addressed the owner's rejection of the Step 07 separate right-side preview bubble and left-column grid rearrangement. Replaced the separate preview layout so each selected bubble (including Profile) expands in place from its actual live or dragged coordinate with zero visual duplication, strictly eight physics bodies, synchronized collision-radius growth that naturally pushes neighboring bubbles away, tangential return steering around Profile, spatial tablet expansion, and in-flow curved mobile expansion. Passed 12 deterministic unit tests and the full 28-check / 40-viewport Edge regression suite. Preserved earlier evidence and saved [in-place-expansion.md](08-bubble-physics/in-place-expansion.md), [updated verification](08-bubble-physics/verification.md), [Step 08B prompt](ai-evidence/08b-in-place-expansion-prompt.md), [Antigravity response](ai-evidence/08b-in-place-expansion-response.md), eight new screenshots and the [live browser demonstration](08-bubble-physics/in-place-expansion-demo.mp4). Pending owner review.

## 2026-12-04 — Step 08C critical dragging and ghost bubble regression fixes

Fixed two owner-reported Step 08B regressions without altering the approved design: (1) aligned `desktopMotion` media query (`min-width: 62.01rem` and `min-height: 30rem`) and pointer-close focus modality so all eight bubbles remain draggable on standard `1280 × 720`, `1366 × 768`, and `1080p @ 150%` laptop viewports as well as `1440 × 900` and `1920 × 1080`; (2) kept `trigger.hidden = true` throughout the spatial collapse animation so `<li>` never stacks a visible collapsed button above `#bubble-preview` (eliminating the empty pink ghost circle overlapping the footer). Passed `npm.cmd run build`, `git diff --check`, 12/12 unit tests, Step 07/08B regression suite, Step 08C intermediate-frame & 55-cycle suite (`tests/browser-08c.test.mjs`), and visible non-headless Edge manual verification. Saved [08c-regression-fixes.md](08-bubble-physics/08c-regression-fixes.md), [08c-verification.md](08-bubble-physics/08c-verification.md), `screenshots/08c/`, and [08c-regression-demo.mp4](08-bubble-physics/08c-regression-demo.mp4). Pending owner review.

## 2026-12-04 — Step 08D live physics restoration and outside-click dismissal

Investigated owner report that floating and dragging remained inactive after Step 08C: found two concurrent `4210` HTTP servers without `Cache-Control: no-store`, coupled `canDrag()` to autonomous motion, and missing `ensureLoop()` wakeup for paused-mode dragging. Decoupled `canDrag()` from `isAutonomousRunning()`, added `window.__bubbleDiagnostics()` (`?debug=physics`), implemented pointer-validated outside-click dismissal in `bubble-preview.mjs` while preserving 1-click direct switching and inside-preview interactions, and launched a clean no-cache server on `http://127.0.0.1:4214/en/`. Passed `npm.cmd run build`, `git diff --check`, 12/12 unit tests, `tests/browser-08b.test.mjs`, `tests/browser-08c.test.mjs`, and `tests/browser-08d.test.mjs` (7 desktop viewports, 1.2s float measurements, and 64 stress cycles). Saved [08d-physics-restoration.md](08-bubble-physics/08d-physics-restoration.md), [08d-environment-diagnostics.md](08-bubble-physics/08d-environment-diagnostics.md), [08d-verification.md](08-bubble-physics/08d-verification.md), `screenshots/08d/`, and [08d-demonstration.mp4](08-bubble-physics/08d-demonstration.mp4).

## 2026-12-04 — Step 08 owner acceptance and baseline tag (`v0.5.0-interactive-physics`)

The owner manually tested the Step 08D implementation and confirmed that all eight bubbles, autonomous floating, pointer dragging, collisions, inertia, in-place expansion, ghost-free collapse, outside-click dismissal, and direct switching work as intended. Steps 08, 08B, 08C, and 08D are accepted and preserved on `main` at tag `v0.5.0-interactive-physics`.

## 2026-12-04 — Step 09 premium manga portfolio visual design

Refined the homepage visual system on top of `v0.5.0-interactive-physics` using the documented Impeccable foundation (noting the Impeccable skill itself is not installed in Antigravity): added multi-layered spherical bubble gradients and secondary reflections, six restrained CSS sakura petals (`pointer-events: none`, `aria-hidden="true"`, reduced-motion safe), single-row `1280×720` header with `✦` mark and non-fake `KZ / RU / EN` indicator, editorial `Profile pending` pill, refined expanded preview cards, calm footer, and height-aware desktop constellation framing. Passed `npm.cmd run build`, `git diff --check`, 12/12 unit tests, and all Step 08B/08C/08D browser regression suites with 0 console or network errors. Saved [visual-audit.md](09-premium-design/visual-audit.md), [before-after-comparison.md](09-premium-design/before-after-comparison.md), [verification.md](09-premium-design/verification.md), before/after screenshots, and [09-premium-design-demo.mp4](09-premium-design/09-premium-design-demo.mp4). Not yet accepted pending Step 09A fixes and further visual review.

## 2026-12-04 — Step 09A critical first-load physics and touchpad regression fixes

Investigated owner-reported first-load and laptop touchpad dragging regressions on uncommitted Step 09: removed `pointerdown` `preventDefault()` (which blocked initial window/document focus), removed the `lostpointercapture` drag abort that killed touchpad/window-activating drags mid-gesture, added `buttons & 1` `pointermove` initiation and `140 ms` clickpad release inertia in `bubble-drag.mjs`, replaced the `62.01rem` (`992px`) motion threshold with actual spatial scene capacity (`>= 680 × 350`) + `any-pointer: fine` in `bubble-physics.mjs` (observing both `.manga-scene` and `.bubble-hub`), and applied the landscape `1200 / 690` constellation down to `46rem` landscape viewports (`900×700`–`992×768`). Verified `tests/browser-09a.test.mjs` failed before the fix and passed after alongside all Step 08/08B/08C/08D suites on a clean `Cache-Control: no-store` server (`http://127.0.0.1:4215/en/`). Saved [09a-regression-fixes.md](09-premium-design/09a-regression-fixes.md), [09a-verification.md](09-premium-design/09a-verification.md), and [09a-first-load-demo.mp4](09-premium-design/09a-first-load-demo.mp4).

## 2026-12-05 — Step 09A owner acceptance and checkpoint (`v0.5.1-physics-stable`)

The owner manually tested the Step 09A fixes and confirmed that first-load floating/dragging and laptop touchpad dragging work as intended. Because Step 09A spatial layout sizing (`src/styles/site.css`) and Step 09 visual edits share the same stylesheet and tested DOM, they are preserved together as a combined working checkpoint on `main` at tag `v0.5.1-physics-stable`. **Important:** Only the Step 09A physics and touchpad fixes are accepted; the initial Step 09 visual improvements remain insufficient and have **not** received owner approval.

## 2026-12-05 — Step 09B major manga visual redesign

Codex resumed from the owner-accepted physics checkpoint `v0.5.1-physics-stable`. Reframed the campus scene with dark plum navigation, a script-free compact menu, translucent iridescent bubbles, a neutral Profile emblem and numbered Projects previews. Used the installed Impeccable 4.13.2 guidance and the approved Taste Skill 2.5 project-list reference. The four physics and interaction modules match the checkpoint. Impeccable reported no mechanical design findings.

Passed the production build, 12 simulation checks and the Step 08B, 08C, 08D and 09A Edge suites. Verified the 13 requested viewport sizes, native menu keyboard and script-free navigation, and matching no-cache production responses. Preserved [the design record](09-premium-design/09b-major-redesign.md), [verification](09-premium-design/09b-verification.md), [before-and-after captures](09-premium-design/09b-before-after.md), [browser recording](09-premium-design/09b-browser-demonstration.mp4), [exact prompt](ai-evidence/09b-major-redesign-prompt.md) and [Codex response](ai-evidence/09b-major-redesign-response.md). Visual approval and physical touchpad retesting of Step 09B are pending owner review.

## 2026-12-05 — Step 09C physics lifecycle and animation smoothness

The owner accepted eight of nine Step 09B checks, including the visual redesign, 58 px masthead, mouse and physical touchpad dragging, movable Profile, expansion/collapse, outside dismissal and direct switching. The owner reported that floating could stall on homepage entry and raised a separate concern about expansion smoothness.

Codex reproduced a native cached Back return held by a stale keyboard lock, a duplicate frame queue during collapse and a lost pause preference. Ordinary untouched foreground visits moved in the test browser. Consolidated lifecycle reconciliation and frame scheduling, preserved same-tab pause and synchronized preview content and compositing with the existing geometry transitions. The settled Step 09B design is preserved.

Passed the build, 12 simulation checks, four existing Edge suites, three new regression cases and 30 rendered movement checks. Verified 13 viewport sizes and all 21 no-cache responses against the build. Preserved [diagnosis](09-premium-design/09c-lifecycle-fix.md), [animation analysis](09-premium-design/09c-animation-analysis.md), [verification and movement](09-premium-design/09c-verification.md), [browser recording](09-premium-design/09c-browser-demonstration.mp4), [exact prompt](ai-evidence/09c-lifecycle-fix-prompt.md) and [Codex response](ai-evidence/09c-lifecycle-fix-response.md). Step 09C is pending owner acceptance.

The owner subsequently reported the same symptom while using port 4210 because port 4216 was unavailable. Direct HTTP requests showed that 4210 served the current files through Python's standard static server without a cache policy. The owner's earlier browser cache state remains unverified. Restored port 4216 and added `scripts/preview.py` so local preview consistently serves the current build with `no-store`, including after conditional requests. All 21 asset responses matched the build. An isolated browser run again observed first-load movement and movement after header and history returns.

The owner rejected the Step 09C motion and requested a rollback. Restored the interaction controllers to v0.5.1-physics-stable and the styles to the saved Step 09B build. The build and both local URLs responded successfully. The owner-reported startup stall on Step 09B remains open. Earlier results are historical evidence.


## 2026-12-06 — Steps 10–11 internal pages and trilingual portfolio

The coordinated stage brief records the owner's 10/10 homepage acceptance. The expected `v0.6.0-premium-homepage` tag was absent locally. Codex captured and tested the pre-change `main` build at `8254342` and kept the physics controllers byte-identical.

Implemented nine internal sections, a numbered project catalogue and six case-study pages per locale. Physical EN, RU and KK routes share templates, assets and stable project IDs. The native language selector preserves the current page, and the existing Projects preview links to all six case studies. Recorded [internal-page implementation](10-internal-pages/implementation-summary.md), [localization architecture](11-localization/localization-architecture.md), [verification and measurements](11-localization/verification.md), and the [exact prompt](ai-evidence/10-11-internal-pages-localization-prompt.md).

Verified the local production build and localized browser paths. The synthetic 144 Hz Forward-drag check also failed on the preserved pre-change build. The owner checklist records the unconfirmed major, high school, academic affiliation, coursework and other portfolio details. Owner review, final quality checks and deployment are pending.

## 2026-12-06 — Steps 12–13 final technical audit and release testing

Compared local and remote checkpoint evidence, identified the Step 09 comparison revision and documented the unresolved relationship between the expected historical tag and the latest owner acceptance. Reproduced the 144 Hz Forward-drag test's mixed-clock artifact, synchronized its synthetic frame scheduling to native pointer time and retained the original displacement threshold. The production physics modules and reviewed visual design were preserved.

Passed 32 tests in the Edge run and 11 in Chrome. Verified the clean 59-file SHA-256 inventory, exact routes, Chrome's native 200% zoom, keyboard focus, touch emulation, axe-core and local performance. Saved the [assignment matrix](12-final-audit/assignment-compliance-matrix.md), [technical results](13-release-testing/test-results.md), [diagnosis](13-release-testing/defect-register.md), [performance report](13-release-testing/performance-report.md), [agentic review](12-final-audit/agentic-review.md), [independent-user protocol](13-release-testing/independent-user-test-template.md) and [deployment instructions](14-deployment/deployment-guide.md). Owner-approved content, independent feedback, final submission evidence and live hosting remain pending.

## 2026-12-06 — Step 11B final personal portfolio content, five approved projects and navigation refinement

Transitioned back to Antigravity for Step 11B on top of commit `99c4db5`, superseding earlier candidate project proposals. Verified GitHub visibility (`video-maker`, `DeepLearning`, `Free-Ai`, `UneBil` public; `ai-clip-finder` private) and inspected all five approved repositories read-only without modifying them or exposing private data, credentials, student IDs, or confidential corporate assets.

Updated `src/navigation/routes.mjs`, `scripts/build.mjs`, `src/templates/`, `src/styles/`, `src/localization/{en,ru,kk}.json`, and `src/content/{en,ru,kk}.json` while keeping all four `src/interaction/*.mjs` physics/interaction modules unchanged. Removed the redundant `Home` (`Главная`, `Басты бет`) link from the global header while preserving the `Manga Bubble Portfolio` wordmark homepage link, internal breadcrumbs, and `Back to Home` controls. Populated the Profile bubble (`Ibrashov Anuar` + localized `Aspiring AI Engineer`), About Me, Education (`KBTU`, `Information Systems`, `178 Lyceum`, `University School SITE`, separated from independent study), repository-evidenced Skills, neutral Achievements stance, Activities, Future Plans, GitHub/LinkedIn Contact links, updated Privacy disclosure, and five approved project case studies (`46` HTML files + `10` assets = `56` files, `1,229,290` bytes, clean `dist/`).

Verified `14/14` localization and simulation checks, `11/11` Chrome checks (including native 200% zoom and `0` `axe-core` violations across 24 states), `31/32` combined Edge checks plus `1/1` `browser-08d` re-run (`0` `axe-core` violations across 24 states), Section 29 first-load/wordmark navigation checks, `0` privacy-scan hits, and `git diff --check`. Captured 18 desktop/mobile screenshots and saved [Step 11B documentation](11-owner-content/verification.md) and [AI evidence](ai-evidence/11b-owner-content-response.md). Owner acceptance, independent user testing, InfinityFree deployment, and final submission packaging remain pending.

## 2026-12-06 — Step 14B responsive spatial bubble layout and mobile interactive physics

Working on top of deployed release tag `v1.0.0` (`b80af0714ffcc78a208a36309c00e6b646abfe7b` on `https://anuar-portfolio.infinityfreeapp.com/`, kept intact locally and remotely), replaced the `< 46rem` two-column static mobile grid with a responsive normalized-coordinate spatial bubble constellation across desktop, tablet, and portrait/landscape mobile screens. Preserved central `Ibrashov Anuar` (`Profile`), prominent `Projects`, approved manga campus background artwork, and desktop-relative category ordering across [site.css](../src/styles/site.css) and [bubble-preview.css](../src/styles/bubble-preview.css).

Enabled mobile autonomous floating (`floatScale`) and Pointer Events touch dragging (`9px` threshold, multi-touch/pinch cancellation, scroll guards, selective `.bubble` `touch-action: none`) alongside circular in-place expansion and ghost-free collapse in [bubble-simulation.mjs](../src/interaction/bubble-simulation.mjs), [bubble-physics.mjs](../src/interaction/bubble-physics.mjs), [bubble-drag.mjs](../src/interaction/bubble-drag.mjs), and [bubble-preview.mjs](../src/interaction/bubble-preview.mjs). Added [browser-14b-mobile.test.mjs](../tests/browser-14b-mobile.test.mjs) covering 19 viewports × EN/RU/KK (`57` layout checks), first-load mobile floating, touch drag on all 8 bubbles, circular expansion/collapse, outside/inside tap, direct switching, scrolling, pinch recovery, pause/resume, and reduced motion.

Built `46` static HTML pages (`56` total files in `dist/`). Verified `35/36` combined Edge checks (with `browser-08d` passing `1/1` on immediate isolated re-run; updated `browser-08b` settle wait from `500` ms to `600` ms for `< 736px` spatial expansion), `15/15` Chrome checks (including `200%` native zoom), `0` `axe-core` violations across `48` total Edge/Chrome states, `16.7 ms` median `rAF` frame intervals, `14` before/after screenshots, and [mobile-interaction-demo.mp4](14b-responsive-physics/mobile-interaction-demo.mp4). Saved Step 14B documentation under [14b-responsive-physics](14b-responsive-physics/verification.md) and [AI evidence](ai-evidence/14b-responsive-physics-response.md). **Owner manually accepted Step 14B on 2026-12-06**, confirming the responsive spatial layout, mobile physics, and animated bubble interactions, and saved local development checkpoint `v1.0.1` (`fc7f800`, not yet deployed; live site remains on `v1.0.0`).

## 2026-12-06 — Step 14C cinematic manga animations, page transitions and interactive internal pages

Working on top of local Step 14B checkpoint `fc7f800` (`v1.0.1`), added shared motion tokens (`--motion-micro`, `--motion-reveal`, `--motion-entrance`, `--motion-transition`, `--motion-stagger`, `--ease-manga`, `--ease-ink`) to [site.css](../src/styles/site.css), created [page-motion.mjs](../src/interaction/page-motion.mjs) loaded exclusively on internal pages in [pages.mjs](../src/templates/pages.mjs), and upgraded [internal-pages.mjs](../src/templates/internal-pages.mjs) and [internal-pages.css](../src/styles/internal-pages.css). Preserved all four homepage physics/interaction `.mjs` modules untouched.

Implemented native cross-document View Transitions (`editorial-stage` diagonal manga wipe) scoped to internal routes (`:root { view-transition-name: none; }`, disabled on `pagehide`, restored on `pageshow` via `requestAnimationFrame`, and skipped on `traverse` or internal -> Home navigation via `pageswap`), choreographed chapter headers (`01`–`09`, `02.1`–`02.5` across `en`/`ru`/`kk`), one-shot `IntersectionObserver` scroll reveals with `focusin`/scroll/no-JS fallbacks, staggered project entries, interactive stage-selectable & replayable workflow diagrams across all `5` projects, scoped verified Scene 4 PoC/V2.1 comparison bars on `PRJ-01`, Skills practice/study badges, Education/Future roadmap progression, Activities/Contact vector accents, calm Privacy animation, and complete `prefers-reduced-motion` support.

Updated [build.mjs](../scripts/build.mjs) and [localization.test.mjs](../tests/localization.test.mjs) (`57` files / `1,332,527` bytes in `dist/`) and added [browser-14c-page-motion.test.mjs](../tests/browser-14c-page-motion.test.mjs). Verified `38/40` combined Edge checks (`14b` `4/4`, `14c` `4/4`, `browser-localization` `6/6`, `browser-release` `4/4`, `09c` `4/4`), `2/2` isolated Edge re-run of `browser-08d` and `browser-09a`, `19/19` Chrome checks (with native `200%` zoom), `0` `axe-core` violations across `48` total states, `16.7 ms` median `rAF`, `22` before/after screenshot pairs, and `461`-frame [page-motion-demo.mp4](14c-page-motion/page-motion-demo.mp4). Saved Step 14C docs under [14c-page-motion](14c-page-motion/verification.md) and [AI evidence](ai-evidence/14c-page-motion-response.md). **Owner manually accepted Step 14C on 2026-12-06** and authorized final `v1.0.2` production release and InfinityFree redeployment.
