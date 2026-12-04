# Step 05C — Technical & Code Quality Comparison

Independent checks were executed on 2026-12-04 against the live local builds on `127.0.0.1:4173` (Baseline), `127.0.0.1:4174` (Impeccable), and `127.0.0.1:4175` (Taste Skill).

## 1. Build Size, Dependencies & Source Organization

| Metric | Baseline (`v0.1.0`) | Experiment A — Impeccable | Experiment B — Taste Skill |
| --- | ---: | ---: | ---: |
| Runtime dependencies | 0 | 0 | 0 |
| Generated HTML files (`dist/`) | 12 | 12 | 12 |
| HTML total bytes (`dist/`) | 23,669 B | 29,446 B (+5,777 B) | 34,794 B (+11,125 B) |
| CSS bytes (`dist/assets/site.css`) | 2,911 B | 6,502 B (+3,591 B) | 8,061 B (+5,150 B) |
| Total uncompressed `dist/` | 26,580 B | 35,948 B (+9,368 B) | 42,855 B (+16,275 B) |
| External HTTP URLs / client `<script>` | 0 / 0 | 0 / 0 | 0 / 0 |
| Scene/icon module | — | `src/templates/manga-art.mjs` (4,917 B) | `src/templates/campus.mjs` (5,255 B) |
| Page template (`pages.mjs`) | 3,602 B | 4,095 B | 4,568 B |

- **Source organization & maintainability:** Both experiments cleanly isolate inline SVG scenery and icons into a dedicated template module (`manga-art.mjs` vs `campus.mjs`) and preserve `src/content/`, `src/localization/`, and `src/navigation/` untouched (NFR-08 preserved). Taste Skill's `campus.mjs` uses a small `Array.from` generator for repeated window grids, reducing SVG markup duplication, whereas Impeccable uses an SVG `<pattern>` for windows, resulting in slightly smaller HTML output.
- **CSS quality:** Both use CSS custom properties (`--ink`, `--paper`, `--display`), modern logical properties, `aspect-ratio: 1`, and `@media (prefers-reduced-motion)`. Impeccable's `site.css` is 19% smaller (6,502 B vs 8,061 B) and uses cleaner breakpoint boundaries (`46rem`–`62rem` tablet grid, `62.01rem+` orbital desktop). Taste Skill keeps the orbital layout down to `700px`, which causes bubble text overflow at `768px`.

## 2. Independent Verification Results

| Check | Baseline (`:4173`) | Experiment A — Impeccable (`:4174`) | Experiment B — Taste Skill (`:4175`) |
| --- | --- | --- | --- |
| All 12 routes return HTTP 200 | Pass (12/12) | Pass (12/12) | Pass (12/12) |
| Unknown route returns HTTP 404 | Pass (404) | Pass (404) | Pass (404) |
| Single `<h1>` & `<html lang="en">` per page | Pass (0 issues) | Pass (0 issues) | Pass (0 issues) |
| Console errors & failed requests (browser) | 0 / 0 | 0 / 0 | 0 / 0 |
| Horizontal overflow (`1440`, `768`, `375`, `320`) | Pass (0) | Pass (0) | Pass (0) |
| Pairwise bubble bounding-box overlap | Pass (0) | Pass (0) | Pass (0) |
| Minimum bubble target (`>= 44×44 px`) | Pass (`120px` min; nav `"Skills"` is `34.88px` wide) | Pass (`121.6px` min bubble; 0 links `< 44×44`) | Pass (`108.8px` min bubble; 0 links `< 44×44`) |
| Projects → Detail → Home navigation flow | Not re-run (verified in Step 04) | Pass (HTTP 200, 0 errors) | Pass (HTTP 200, 0 errors) |
| Static hosting compatibility (InfinityFree) | Pass (pure HTML/CSS) | Pass (pure HTML/CSS) | Pass (pure HTML/CSS + data-URI favicon) |

## 3. WCAG 2.x Contrast & Accessibility Notes

Computed directly from each stylesheet's hex tokens:
- **Impeccable:** `ink` on `paper` = **15.83:1**; link `#503173` on `paper` = **9.87:1**; `ink` on nav active `#ecdaf9` = **12.63:1**; `ink` on bubble tint `#dfcef4` = **11.29:1**; `ink` on projects tint `#e9bdf3` = **10.32:1**; `profile-note` `#543d68` on `#d5beed` = **5.53:1**. All pass WCAG AA (`>= 4.5:1`).
- **Taste Skill:** `ink` on `paper` = **15.65:1**; accent `#592b82` on `paper` = **9.56:1**; `ink` on nav active `#e9d8fa` = **12.25:1**; `muted` `#554466` on `paper` = **8.32:1**; `muted` on bubble rim `#d7bceb` = **5.11:1**; `scene-heading p` `#39294f` on sky `#c8cef0` = **8.44:1**. All static states pass WCAG AA (`>= 4.5:1`), though Taste Skill's `scene-enter` animation starts at `opacity: .35` for 380 ms when `prefers-reduced-motion: no-preference`.
- **Keyboard & Focus:** Both preserve the skip link (`.skip-link`), logical DOM order, and a `3px` `:focus-visible` outline (`outline-offset: 3px` in Impeccable; `4px` in Taste Skill).
- **Unavailable measurements:** Lighthouse CLI is not installed in the local environment (`npx --no-install lighthouse --version` exited with code 1). Therefore, independent three-run cold mobile Lighthouse scores and median LCP measurements are **unavailable**.
