# AI evidence

- [Step 01 planning prompt](01-planning-prompt.md)
- [Step 02 content, privacy and ethics prompt](02-content-prompt.md)
- [Step 03 software design, architecture and UML prompt](03-design-prompt.md)
- [Step 04 initial functional prototype prompt](04-initial-prototype-prompt.md)
- [Step 05A Impeccable prompt](05a-impeccable-prompt.md) and [response](05a-impeccable-response.md)
- Step 05B Taste Skill prompt and response are preserved at `v0.2.0-taste-skill`.
- [Step 05C comparative review prompt record](05c-comparative-review-prompt.md) and [available Antigravity response](../05-experiments/comparison/comparative-evaluation.md)
- [Step 05D design selection prompt](05d-design-selection-prompt.md) and [owner decision](../05-experiments/comparison/final-design-selection.md)
- [Step 06B background integration prompt](06b-background-integration-prompt.md), [full implementation response](06b-background-integration-response.md) and [image provenance](../06-visual-design/asset-provenance.md)
- [Step 07 bubble expansion prompt](07-bubble-expansion-prompt.md), [implementation response](07-bubble-expansion-response.md) and [verification](../07-bubble-expansion/verification.md)
- [Step 08 physics prompt](08-bubble-physics-prompt.md), [implementation response](08-bubble-physics-response.md) and [verification](../08-bubble-physics/verification.md)
- [Step 08B in-place expansion prompt](08b-in-place-expansion-prompt.md), [Antigravity implementation response](08b-in-place-expansion-response.md), [architecture notes](../08-bubble-physics/in-place-expansion.md) and [updated verification](../08-bubble-physics/verification.md)
- [Step 08C regression fix prompt](08c-regression-fix-prompt.md), [Antigravity regression response](08c-regression-fix-response.md), [root-cause analysis](../08-bubble-physics/08c-regression-fixes.md) and [Step 08C verification](../08-bubble-physics/08c-verification.md)
- [Step 08D physics restoration prompt](08d-physics-restoration-prompt.md), [Antigravity response](08d-physics-restoration-response.md), [architecture & outside-click notes](../08-bubble-physics/08d-physics-restoration.md), [environment diagnostics](../08-bubble-physics/08d-environment-diagnostics.md) and [Step 08D verification](../08-bubble-physics/08d-verification.md)
- [Step 09 premium design prompt](09-premium-design-prompt.md), [Antigravity response](09-premium-design-response.md), [visual audit](../09-premium-design/visual-audit.md), [before-and-after comparison](../09-premium-design/before-after-comparison.md) and [verification](../09-premium-design/verification.md)
- [Step 09A first-load & touchpad regression prompt](09a-regression-fix-prompt.md), [Antigravity response](09a-regression-fix-response.md), [root-cause analysis](../09-premium-design/09a-regression-fixes.md) and [Step 09A verification](../09-premium-design/09a-verification.md)
- [Step 09B handover and exact redesign prompt](09b-major-redesign-prompt.md), [Codex response](09b-major-redesign-response.md), [design decisions](../09-premium-design/09b-design-decisions.md), [browser verification](../09-premium-design/09b-verification.md), [comparison captures](../09-premium-design/09b-before-after.md) and [browser recording](../09-premium-design/09b-browser-demonstration.mp4)
- [Step 09C exact lifecycle prompt](09c-lifecycle-fix-prompt.md), [Codex response](09c-lifecycle-fix-response.md), [lifecycle diagnosis](../09-premium-design/09c-lifecycle-fix.md), [animation measurements](../09-premium-design/09c-animation-analysis.md), [verification](../09-premium-design/09c-verification.md) and [browser recording](../09-premium-design/09c-browser-demonstration.mp4)

The [Step 03 experiment protocol](../03-design/design-experiment-plan.md) sets the comparison conditions and weights. The Step 05C prompt record provides the available summary.

## Step 04 AI-use record

On 2026-12-03, Codex generated the initial functional prototype from the saved prompt and the requirements and design baseline. The resulting source is in `src/` and `scripts/`. The [implementation summary](../04-prototype/implementation-summary.md) records the scope and decisions. The [verification record](../04-prototype/baseline-verification.md) records the checks and limitations.

| Candidate | Planned role | Status |
| --- | --- | --- |
| Impeccable | Selected foundation | Evaluated |
| Taste Skill | Alternative preserved for later consideration | Evaluated |
| Hallmark or Uizze | Secondary review and polish candidate, selection TBD | Planned |

Both experiments branched from `v0.1.0-baseline` and used the [visual reference](../references/concept-01.png). The independent scorecard excludes the unverified performance criterion. No secondary polish experiment has run.

## Step 08B AI-use handover record

On 2026-12-04, development transitioned from Codex to **Antigravity** for Step 08B, Step 08C, and Step 08D. Antigravity preserved all existing Codex Step 08 physics work and historical evidence, replaced the rejected separate right-hand preview layout with continuous in-place bubble expansion coupled to the 8-body collision solver, resolved the Step 08C dragging and collapse ghost-bubble regressions, restored decoupled live physics with pointer-validated outside-click dismissal in Step 08D, and verified all criteria across deterministic and live-browser test suites. On 2026-12-04, the owner manually tested Step 08D and accepted Steps 08, 08B, 08C, and 08D under tag `v0.5.0-interactive-physics`.
