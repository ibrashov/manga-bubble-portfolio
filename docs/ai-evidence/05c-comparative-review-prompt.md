# Step 05C — Comparative Evaluation Prompt

Preserved verbatim from the Step 05C review instruction.

- **Date:** 2026-12-04 (Asia/Qyzylorda, UTC+05:00)
- **Reviewer:** Antigravity (Gemini 4 Hydrogen, Medium)
- **Scope:** Read-only independent comparative evaluation of `v0.1.0-baseline` (`39fa1b6147505fbaaa460bd6d0089bad9376eda1`), Experiment A (`C:\dev\manga-portfolio-impeccable`), and Experiment B (`C:\dev\manga-portfolio-taste`).

## Prompt summary

1. **Task 1 — Inspect the project:** Verify `AGENTS.md`, requirements, acceptance criteria, Step 03 design docs, experiment protocol, baseline verification, both experiment summaries/verifications, and `docs/references/concept-01.png`. Confirm shared baseline, branches, commits, and tags.
2. **Task 2 — Actual visual inspection:** Run and inspect live rendered pages (`http://127.0.0.1:4173/en/`, `:4174/en/`, `:4175/en/`) at `1440×900`, `768×1024`, `375×812`, and `320×640`.
3. **Task 3 — Visual quality comparison:** Compare artistic quality, originality, fidelity to concept, lavender palette, ink outlines, halftone textures, campus background, central profile, category bubbles, placement, typography, hierarchy, composition, header, mobile experience, professionalism, and generic AI feel.
4. **Task 4 — Technical comparison:** Evaluate code organization, maintainability, CSS quality, reusable styles, semantic HTML, accessibility, responsiveness, keyboard navigation, working links, bubble overlap, horizontal overflow, console errors, static hosting compatibility, runtime dependencies, production build size, and asset sizes.
5. **Task 5 — Review Taste Skill findings:** Classify all 21 failures and 5 warnings from Experiment B.
6. **Task 6 — Comparative scoring:** Score 0–10 on Reference fidelity (30%), Aesthetic quality and originality (25%), Usability (15%), Code quality (10%), Responsiveness (10%), and Performance (10%), marking unverified criteria explicitly.
7. **Task 7 — Production design recommendations:** Recommend A, B, or C, detail improvements toward the manga reference, and evaluate Hallmark vs Uizze for the polish stage.
8. **Task 8 — Save evaluation evidence:** Save all evaluation reports and comparable screenshots under `docs/05-experiments/comparison/` without modifying application source code.
