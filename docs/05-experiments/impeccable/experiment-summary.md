# Step 05A · Impeccable experiment

| Item | Record |
| --- | --- |
| Workspace and branch | `C:\dev\manga-portfolio-impeccable`, `experiment/impeccable` |
| Baseline | `v0.1.0-baseline`, `39fa1b6147505fbaaa460bd6d0089bad9376eda1`; tracked content matched at the start |
| Installation artifacts at start | Untracked skill directories `.agent/`, `.agents/`, `.claude/`, `.gemini/`, `.grok/`, and `.opencode/` |
| Skill and coding tool | Impeccable 4.13.2, verified with the local launcher. Codex on GPT-6. Exact model variant and run token usage were unavailable. |
| Reference | [concept-01.png](../../references/concept-01.png), SHA-256 `157732c5e203f7119aa94fc3a7f436b5a8abbea02fc828bb47b3f03fb8a3a10f` |
| Prompt | [Exact prompt](../../ai-evidence/05a-impeccable-prompt.md), SHA-256 verified against the supplied attachment |
| Timing | 2026-12-04, Asia/Qyzylorda. Exact start time was unavailable. The review package was completed at approximately 10:39 local time. No equal-run budget was specified. |
| Passes | One implementation pass and one focused visual refinement pass |
| Preservation | Owner authorized preservation on `experiment/impeccable` under the local tag `v0.2.0-impeccable`. |

The baseline used uniform grey rings. The experiment puts the profile link at the center of an illustrated lavender campus scene. Seven ink-outlined category bubbles surround it, with Projects emphasized by size and tint. The tablet and phone layouts keep the profile above the section links and give the categories their own space.

Impeccable supplied context, composition and craft guidance, the mechanical CSS detector and supplementary desktop and mobile captures. The selected reference and the existing repository supplied the product and design constraints. Edge DevTools produced the five reproducible evidence captures and the baseline checks. See [design decisions](design-decisions.md) and [verification](verification.md).

## Changed files

- `src/templates/pages.mjs` and `src/templates/manga-art.mjs` for page markup, original decorative vectors and section symbols.
- `src/styles/site.css` for the shared palette, header, bubbles and responsive composition.
- `docs/05-experiments/impeccable/` for this summary, decisions, verification and seven browser screenshots.
- [Exact brief](../../ai-evidence/05a-impeccable-prompt.md), [complete implementation response](../../ai-evidence/05a-impeccable-response.md), and the [development log](../../development-log.md).

The owner will decide whether to advance the visual direction. A finished portrait, approved public introduction, and more detailed campus and blossom artwork remain production-stage assets. Comparative ratings, broader accessibility review and Lighthouse measurements are pending.

## Reproduce the local tooling

The static build needs Node.js and the preview uses Python. Run `npm.cmd run build` and then `python -m http.server 4174 --bind 127.0.0.1 --directory dist`.

To recreate the optional design tooling in a fresh checkout, run `npx.cmd impeccable@4.13.2 install` and select Codex and project scope. Reload Codex and verify the installed launcher reports `4.13.2` with `.agents/skills/impeccable/scripts/impeccable.cmd --version`. The experiment used the manual detector and shot commands. Local provider installations, browser caches, and hook configuration are excluded from the experiment commit. See the [official Impeccable installation guide](https://impeccable.style/tutorials/getting-started/).
