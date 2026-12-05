# Step 09 — Visual Audit (`v0.5.0-interactive-physics` Baseline)

## Impeccable availability note

The Impeccable skill is not installed in this Antigravity environment. This audit and subsequent refinement apply the documented Impeccable design foundation from [docs/05-experiments/impeccable/design-decisions.md](../05-experiments/impeccable/design-decisions.md) and [docs/05-experiments/comparison/visual-review.md](../05-experiments/comparison/visual-review.md).

## Identified visual weaknesses before editing

1. **Flat single-gradient bubble surfaces**: Collapsed and expanded bubbles used one radial gradient and a single white pill highlight, lacking multi-layered spherical depth, secondary specular bounce, and subtle rim lighting.
2. **`1280 × 720` vertical framing**: At `1280 × 720` (`desktop-1280x720-collapsed.png`), `.bubble-hub` had no viewport-height constraint, pushing `Contact` and `Education` near/below the bottom fold.
3. **Header integration & localization readiness**: The header lacked a subtle manga editorial accent and a coherent future `KZ / RU / EN` language indicator matching `concept-01.png`.
4. **Neutral Profile placeholder**: The `Profile pending` caption looked like plain unstyled text rather than an intentional editorial badge inside the double-ringed portrait frame.
5. **Footer clutter**: The visitor-facing footer displayed `"Functional prototype v0.1.0"`, which belongs in development documentation rather than the public footer.
6. **Static background atmosphere**: Aside from the floating bubbles, the campus sky had no subtle drifting sakura petals to tie the illustration and interactive foreground together.
