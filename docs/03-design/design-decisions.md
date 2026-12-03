# Preliminary architecture decision records

The decisions below are proposed. Hosting, browser and product behavior remain to be verified.

## ADR-01 · Static frontend

- **Context** — The public portfolio needs no accounts or submission processing.
- **Alternatives** — Backend-rendered pages or a static build.
- **Proposed decision** — Generate public documents at build time and enhance Home with client interaction.
- **Advantages** — Simple deployment and conventional links without a persistent runtime.
- **Disadvantages** — Changes require a rebuild and upload.
- **Risks** — Private draft data could enter the output if the approved-content filter fails.
- **Verification method** — Inspect the deployment archive and audit public routes and assets.
- **Status** — Proposed.

## ADR-02 · Static multi-page routing

- **Context** — Release needs direct locale and project URLs on InfinityFree.
- **Alternatives** — Hash routing; history SPA with fallback.
- **Proposed decision** — Emit physical documents for all route and locale pairs.
- **Advantages** — Refresh and native navigation can use concrete files with useful metadata.
- **Disadvantages** — More files and document transitions.
- **Risks** — Account directory-index behavior is unverified.
- **Verification method** — Test directory indexes and explicit file URLs on the host, including Back and refresh.
- **Status** — Proposed.

## ADR-03 · Localized JSON and preference storage

- **Context** — Three locales share routes and content IDs.
- **Alternatives** — Inline translated HTML; remote CMS.
- **Proposed decision** — Build from validated dictionaries and approved locale records. Store optional locale preference locally, with URL precedence.
- **Advantages** — One source for repeat content and a stable locale URL.
- **Disadvantages** — Manual review and build validation are necessary.
- **Risks** — Missing keys or unpublished content may leak through fallbacks.
- **Verification method** — Verify locale parity, disabled storage behavior and every translated document.
- **Status** — Proposed.

## ADR-04 · Physics behind an adapter

- **Context** — Movement should preserve reliable interaction.
- **Alternatives** — Static anchors; CSS floating; D3-force; Matter.js.
- **Proposed decision** — Start static, optionally add bounded CSS drift, and test D3-force in a separate branch.
- **Advantages** — Simple prototype and replaceable future physics.
- **Disadvantages** — CSS has no collision solver and force tuning needs time.
- **Risks** — Moving targets or collisions may compromise usability.
- **Verification method** — Measure overlaps and responsiveness and retest keyboard, touch and reduced motion.
- **Status** — Proposed.

## ADR-05 · Progressive and reduced-motion access

- **Context** — Reading and navigation need to work without motion.
- **Alternatives** — Always-active simulated layout; modal previews; static-only view.
- **Proposed decision** — Use ordinary links, inline previews, visible focus and a static layout when constrained. Respect the system motion preference.
- **Advantages** — Preserves keyboard, touch and no-script navigation.
- **Disadvantages** — Two presentation layouts need verification.
- **Risks** — Focus may be lost on interruption or layout change.
- **Verification method** — Test Escape, switching previews, 200% zoom, keyboard order and reduced-motion updates.
- **Status** — Proposed.
