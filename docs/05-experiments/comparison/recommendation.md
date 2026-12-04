# Step 05C — Production Design Recommendations

## 1. Recommended Direction

**Select Option C: Use Experiment A (Impeccable, `v0.2.0-impeccable`) as the production base, and selectively reuse specific strengths from Experiment B (Taste Skill).**

### Why Option C?
- **Impeccable** provides the cleaner, defect-free foundation: better bubble proportions and contrast, no duplicate hero `<h1>`, a smaller stylesheet (`6,502 B`), clean `768×1024` tablet grid transition, and proper git commit/tag hygiene.
- **Taste Skill** contributed two high-value visual upgrades that Impeccable lacks and that directly improve fidelity to `concept-01.png`:
  1. **Layered campus scenery (`campus.mjs`):** Rolling purple hills (`#c3b5df`), dark foreground foliage silhouettes (`#524365`), 3D-extruded campus buildings with crosshatched side walls, and 4-point manga sparkles.
  2. **Editorial `/en/projects/` layout (`site.css`):** The `01`–`06` numbered list with `2px` ink top rule and serif numerals is far more cohesive with the manga-editorial identity than Impeccable's generic bordered cards.

*(Note: The final design selection remains with the website owner.)*

## 2. Specific Production Improvements Needed

To close the remaining gap between `v0.2.0-impeccable` and `docs/references/concept-01.png` while satisfying all `FR`/`NFR` requirements:

1. **Original manga background artwork & campus illustration:** Replace or enrich the geometric SVG buildings with either higher-detail illustrated campus wings (reusing Taste Skill's 3D crosshatching, horizon hills, and foliage layers) or an owner-cleared custom manga background illustration optimized for fast mobile loading.
2. **Approved personal portrait:** Replace the dashed placeholder icon inside `About Me` with the owner-approved manga/photo portrait inside a crisp circular ink-framed split layout (`portrait` + `"Hi, I'm ..."` + short tagline, matching `concept-01.png`).
3. **Bubble lighting, depth & decorative manga elements:** Add subtle manga action ticks (`\ | /`) near the central profile and `Projects` bubble, a lavender brush-stroke underline on the `Projects` heading, and 4-point star sparkles in the sky.
4. **Typography:** Load a curated webfont pair (e.g., `Noto Serif` italic + `Noto Sans`, as planned in `design-system.md`) after verifying glyph coverage for Kazakh (`Ә Ғ Қ Ң Ө Ұ Ү Һ І`), Russian Cyrillic, and Latin, and tune mobile bubble label sizing so `"Achievements"` has comfortable breathing room at `320px` and `375px`.
5. **Header & trilingual switcher (`FR-13`):** Add the diagonal-slash manga panel dividers (`/`) from `concept-01.png` on desktop and integrate the `KZ | RU | EN` language switcher while keeping mobile header wrapping compact.
6. **Future bubble expansion (`FR-10`, `FR-11`):** Implement the interactive ~2× expanded bubble preview (and viewport-fitting mobile modal/sheet) with `Close` button, `Escape` dismissal, and focus restoration—starting with `Projects` showing clickable project rows and `Open full project page`.
7. **Future physics integration (`FR-14`):** Add bounded, gentle drift (CSS or D3-force behind the ADR-04 adapter) on spacious motion-enabled viewports, disabled cleanly under `prefers-reduced-motion: reduce`, with pointer hover pause so movement never blocks selection.

## 3. Hallmark vs. Uizze for the Subsequent Polish Stage

**Recommendation: Use Hallmark (or targeted accessibility/UI polish) rather than Uizze**, for the following project-specific reasons:
- Our evaluation showed that commercial layout linters (like Taste Skill's gate) produce high false-positive noise on an illustrated, single-screen bubble constellation (14 of 21 failures were project-specific exceptions, and 8 were irrelevant commercial SaaS conventions).
- The actual remaining risks for production are **craft, accessibility, and responsive edge cases** (`"Achievements"` label fit at `320px`/`375px`, mobile header height, `FR-10`/`FR-11` keyboard focus restoration on bubble expand/collapse, `FR-13` trilingual parity, and `NFR-03` 200% zoom), which benefit from focused UI/accessibility polish rather than a commercial landing-page template critic.
- *Limitation:* Neither Hallmark nor Uizze was installed or tested in this stage (per strict Stage 05C restrictions), so this recommendation is based on the observed defect profile and `design-experiment-plan.md`.
