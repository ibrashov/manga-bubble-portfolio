# Design experiment protocol

The experiments require future authorization. Freeze one functional prototype commit plus its approved content and assets before branching. A (Impeccable) and B (Taste Skill) start independently from that commit. C (Hallmark or Uizze, selection pending) reviews one preselected A/B result. Score C against its own pre-polish snapshot and report that delta separately.

Hold constant the visual reference, requirements, page and interaction scenarios, screenshots, content, machine and browser configuration, and evaluation criteria. Use the same coding model when possible and predeclare equal time or token limits. Log any deviation. Run identical checks in each branch and capture comparable desktop and mobile views.

| Criterion | Weight | Evidence |
| --- | --- | --- |
| Reference fidelity | 30% | Reviewer rating of palette, ink, halftone, bubble composition and setting |
| Aesthetic quality and originality | 25% | Reviewer rating of hierarchy, readability and original visual expression |
| Usability | 15% | Task completion, keyboard, focus and reduced-motion checks |
| Code quality | 10% | Review of module boundaries, duplication, diff scope and regressions |
| Responsiveness | 10% | Viewport checks at 320, 375, 768 and 1440 CSS px |
| Performance | 10% | Three cold mobile Lighthouse runs and median LCP |

Use a 0–5 score per category and sum weight × score / 5. Keep subjective ratings and measured outcomes visible alongside the weighted total. Flag any acceptance regression before considering adoption. Record baseline and variant commits, date, tool and version, model, prompt, budget, screenshots, changes, requirements affected, measurements, limitations and decision. Evidence and results are pending.
