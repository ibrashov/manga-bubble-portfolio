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
