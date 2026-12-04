# Step 05C — Comparative Scorecard

Scored from **0 to 10** per criterion using the weights defined in `docs/03-design/design-experiment-plan.md`. Because Lighthouse CLI is unavailable in the local environment, **Performance (10%) is marked Unverified** and no fabricated 100-point total is reported.

| Criterion | Weight | Impeccable (Exp. A) | Taste Skill (Exp. B) | Evidence & Justification |
| --- | ---: | ---: | ---: | --- |
| **Reference fidelity** | 30% | **7.0 / 10** | **6.0 / 10** | **Subjective + visual:** Impeccable preserves the clean top bar, dominant `About Me` (`401px`), emphasized `Projects` (`231px`, 3px outline, warm lilac tint), glossy highlights, and halftone crescents without hero H1 clutter. Taste Skill has richer campus scenery (hills, 3D buildings, sparkles) but adds a redundant oversized hero `<h1>` and softer entrance opacity. |
| **Aesthetic quality & originality** | 25% | **7.5 / 10** | **6.5 / 10** | **Subjective:** Impeccable's bubbles feel crisp, cohesive, and well-proportioned; `/en/projects/` is generic (card grid). Taste Skill's `/en/projects/` (`01`–`06` editorial list) and campus depth are stronger, but the duplicated title and mid-animation washout hurt first-impression polish. |
| **Usability** | 15% | **8.0 / 10** | **7.0 / 10** | **Measured + visual:** Both pass 12/12 HTTP 200 routes, 0 console/network errors, `>= 44×44 px` touch targets, `3px` focus outlines, and >= 4.5:1 static WCAG contrast. Impeccable has cleaner visual scanability without redundant H1 text and avoids the `opacity: .35` fade-in. |
| **Code quality** | 10% | **8.0 / 10** | **7.5 / 10** | **Measured:** Both have 0 runtime deps, clean separation of SVG art (`manga-art.mjs` vs `campus.mjs`), and untouched content/route modules. Impeccable has 19% smaller CSS (`6,502 B` vs `8,061 B`), cleaner git history (`v0.2.0-impeccable`), and no uncommitted working tree. |
| **Responsiveness** | 10% | **8.5 / 10** | **5.5 / 10** | **Measured + visual:** Both pass 0 horizontal overflow and 0 bubble overlaps at `1440`, `768`, `375`, `320`. However, Impeccable cleanly switches to a 4+3 tablet grid at `768×1024`, whereas Taste Skill keeps the orbital layout and suffers **visible `"Achievements"` text overflow** outside the `108.8px` bubble border at `768×1024`. |
| **Performance** | 10% | **Unverified** | **Unverified** | Local Lighthouse CLI is unavailable (`npx --no-install lighthouse` failed). Uncompressed `dist/` is smaller in Impeccable (`35,948 B` vs `42,855 B`), and Taste Skill's self-reported script logged 144–204 ms CPU-relative LCP, but independent three-run cold mobile Lighthouse measurements are unavailable. |

## Verified Partial Totals (90% of Weights)

- **Experiment A — Impeccable:**
  `(0.30 × 7.0) + (0.25 × 7.5) + (0.15 × 8.0) + (0.10 × 8.0) + (0.10 × 8.5)` = `2.10 + 1.875 + 1.20 + 0.80 + 0.85` = **68.25 / 90** (**75.8%** of verified criteria)
- **Experiment B — Taste Skill:**
  `(0.30 × 6.0) + (0.25 × 6.5) + (0.15 × 7.0) + (0.10 × 7.5) + (0.10 × 5.5)` = `1.80 + 1.625 + 1.05 + 0.75 + 0.55` = **57.75 / 90** (**64.2%** of verified criteria)
- **Full 100-point total:** **Unverified** pending Lighthouse mobile runs.
