# Step 05C — Review of Taste Skill Findings

Experiment B (`C:\dev\manga-portfolio-taste\docs\05-experiments\taste-skill\verification.md`) reported **21 failures** (`GATE: FAIL 21 (round 2 of 3)`) and **5 warnings** from Taste Skill's automated commercial layout gate. Each finding is classified below against the project's actual requirements (`FR-01`–`FR-15`, `NFR-01`–`NFR-09`) and `docs/references/concept-01.png`.

## Classification of the 21 Reported Failures

| Finding Group (Count) | Classification | Justification |
| --- | --- | --- |
| Container-edge findings (8) | **Project-specific design exception** | The approved concept (`concept-01.png`) uses a full-bleed illustrated sky and campus canvas spanning edge-to-edge, not a boxed SaaS content container. |
| Section-height findings (2) | **Project-specific design exception** | The homepage is intentionally a single-viewport interactive bubble hub (`calc(100svh - 62px)` on desktop), not a multi-band scrolling marketing page. |
| Off-grid findings (2) | **Project-specific design exception** | Organic asymmetric orbital bubble placement around the central profile is an explicit requirement of the manga constellation concept. |
| One-section rhythm finding (1) | **Project-specific design exception** | The homepage serves as a single-screen navigation hub linking to dedicated inner pages (`FR-02`, `FR-12`), rather than a multi-section landing funnel. |
| Screen height finding (1) | **Project-specific design exception** | Fitting the bubble hub within one desktop viewport prevents scrolling past the constellation. |
| Flush finding (1) | **Irrelevant commercial website convention** | Commercial SaaS grid-edge alignment heuristic that does not apply to an illustrated scene. |
| CTA finding (1) | **Irrelevant commercial website convention** | This is a non-commercial student portfolio (`FR-01`–`FR-08`); no sales/signup CTA belongs on the homepage (though the future expanded Projects bubble will include `Open full project page`). |
| First-screen copy fact finding (1) | **Irrelevant commercial website convention** | Commercial hero value-proposition/proof-point rule; the portfolio uses concise section bubbles and pending profile copy (`FR-01`). |
| Missing moment finding (1) | **Irrelevant commercial website convention** | Commercial storytelling/social-proof band heuristic irrelevant to a bubble navigation hub. |
| Footer left-edge alignment finding (1) | **Irrelevant commercial website convention** | The compact 2-item footer (`Functional prototype v0.1.0` + `Privacy`) intentionally uses `justify-content: space-between`. |
| Hero-fold classification finding (1) | **Irrelevant commercial website convention** | Automated commercial hero-fold classifier misclassifying an illustrated hub as a service landing page. |
| Wrapping navigation finding (1) | **Valid improvement opportunity** | While wrapping keeps all 10 links visible and keyboard-accessible on `320px`/`375px` (`NFR-01`, `NFR-03`), it creates a tall 3-row header on mobile. A cleaner compact mobile nav pattern (while keeping ≥44px targets) would improve above-the-fold framing. |

## Classification of the 5 Reported Warnings

| Warning | Classification | Justification |
| --- | --- | --- |
| Footer flush spacing | **Irrelevant commercial website convention** | Commercial spacing rule inapplicable to the compact 2-item footer. |
| Page metadata | **Valid improvement opportunity** | Production HTML should include `<meta name="description">` and appropriate locale metadata once copy is approved. |
| Share metadata | **Irrelevant commercial website convention** | OpenGraph/social share tags are unnecessary on a `noindex` prototype, though optional for final release. |
| Navigation spacing | **Valid improvement opportunity** | Header link spacing/wrapping on `768px` and `320px`–`375px` can be tightened so the header occupies less vertical height. |
| Button contrast | **Unverified finding** | Static WCAG 2.x checks on all CSS color pairs passed (`5.11:1` to `15.65:1`, all `>= 4.5:1`). However, Taste Skill's `scene-enter` animation starts at `opacity: .35` for 380 ms; if the automated gate sampled during that fade, transient contrast would fail. Removing or shortening the opacity fade eliminates this risk. |

## Summary

- **Genuine defects:** 0 of the 26 automated gate items (the actual genuine visual defect—`"Achievements"` overflowing its bubble border at `768×1024`—was caught by our independent visual inspection, not by Taste Skill's layout gate).
- **Valid improvement opportunities:** 3 (wrapping navigation, navigation spacing, page metadata).
- **Project-specific design exceptions:** 14.
- **Irrelevant commercial website conventions:** 8.
- **Unverified findings:** 1 (button contrast, likely triggered by `opacity: .35` entrance fade).
