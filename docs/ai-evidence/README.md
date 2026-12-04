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

The [Step 03 experiment protocol](../03-design/design-experiment-plan.md) sets the comparison conditions and weights. The Step 05C prompt record provides the available summary.

## Step 04 AI-use record

On 2026-12-03, Codex generated the initial functional prototype from the saved prompt and the requirements and design baseline. The resulting source is in `src/` and `scripts/`. The [implementation summary](../04-prototype/implementation-summary.md) records the scope and decisions. The [verification record](../04-prototype/baseline-verification.md) records the checks and limitations.

| Candidate | Planned role | Status |
| --- | --- | --- |
| Impeccable | Selected foundation | Evaluated |
| Taste Skill | Alternative preserved for later consideration | Evaluated |
| Hallmark or Uizze | Secondary review and polish candidate, selection TBD | Planned |

Both experiments branched from `v0.1.0-baseline` and used the [visual reference](../references/concept-01.png). The independent scorecard excludes the unverified performance criterion. No secondary polish experiment has run.
