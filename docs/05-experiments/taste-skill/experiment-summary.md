# Step 05B — Taste Skill experiment

**Review status:** Ready for owner review. Teacher and owner decisions are pending.

| Item | Recorded value |
| --- | --- |
| Workspace and branch | `C:/dev/manga-portfolio-taste`, `experiment/taste-skill` |
| Baseline | `v0.1.0-baseline`, `39fa1b6147505fbaaa460bd6d0089bad9376eda1` |
| Initial workspace differences | Untracked `.agents/` and `skills-lock.json`, the skill installation files |
| Skill | design-taste-frontend 2.5.1, Leonxlnx/taste-skill revision `952435f63acece7d2fcb4b4d3c1786c1c43603e0` |
| Coding model | GPT-6 Codex as identified by the session. Exact variant and token usage were unavailable. |
| Reference | `docs/references/concept-01.png` |
| Reference SHA-256 | `157732c5e203f7119aa94fc3a7f436b5a8abbea02fc828bb47b3f03fb8a3a10f` |
| Start | December 4, 2026, 11:30 UTC+05:00 by the first recorded skill gate setup. Environment review began earlier. |
| Refinement passes | Two. Desktop inspection led to smaller Achievements text and more compact mobile navigation. Browser checks then led to repositioning Skills and Education and adding an embedded favicon. |

Experiment B started from the Step 04 prototype after checking the branch and baseline tag. The concept image and four Step 04 screenshots were visually inspected. Experiment A materials were outside the review. No comparative score was assigned and no equal-time or equal-token budget was available in the brief.

The homepage presents a drawn campus under a lilac sky, with a large profile frame and seven surrounding navigation bubbles. Projects carries the strongest emphasis among the categories. Inner pages have a quieter paper surface, with draft projects arranged as a ruled list.

## Changed files

- `src/templates/pages.mjs` uses the scene and icon markup, keeps the navigation accessible and presents the existing candidates as a list.
- `src/templates/campus.mjs` contains the original decorative SVG scene and category symbols.
- `src/styles/site.css` defines the palette, typography, responsive compositions and interaction states.
- `docs/development-log.md` records the stage and links to this evidence.
- This directory holds the summary, design decisions, verification and five viewport captures. [Original prompt](../../ai-evidence/05b-taste-skill-prompt.md)

[Design decisions](design-decisions.md) · [Verification and screenshots](verification.md)

Evidence finalized 4 December 2026 at 11:38:02 (UTC+05:00).

The owner authorized preservation, local commit, and tagging after a repeat verification pass. The implementation response is archived with the [AI evidence](../../ai-evidence/05b-taste-skill-response.md).
