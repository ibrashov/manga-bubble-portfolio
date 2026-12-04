# Step 05C — Visual Quality Comparison

All observations below are based on live browser inspection of `http://127.0.0.1:4173/en/` (Baseline), `http://127.0.0.1:4174/en/` (Impeccable), and `http://127.0.0.1:4175/en/` (Taste Skill) at `1440×900`, `768×1024`, `375×812`, and `320×640`, compared directly against `docs/references/concept-01.png`.

## Criterion-by-Criterion Comparison

| Dimension | Baseline (`v0.1.0-baseline`) | Experiment A — Impeccable | Experiment B — Taste Skill |
| --- | --- | --- | --- |
| **Overall artistic quality** | Unstyled wireframe (`#f5f5f5` bands, 1px gray rings) | Cohesive pastel manga sky with crisp ink bubbles and strong hierarchy | Richer landscape depth (hills + foliage + 3D buildings), but undermined by duplicate hero title and mid-fade/overflow issues |
| **Originality** | Neutral functional skeleton | Faithful adaptation of the bubble constellation within SVG/CSS limits | Adds editorial `01`–`06` project list and 3D crosshatched campus wings |
| **Fidelity to `concept-01.png`** | Layout skeleton only | **Closer:** clean top bar, strong central `About Me` (`401px`), emphasized `Projects` (`231px`, 3px border, warm pink-lilac tint), dual orbital ellipses | **Mixed:** campus scenery & sparkles feel closer to the reference's depth, but oversized hero `<h1>` and faded entrance (`opacity: .35`) diverge from the crisp reference |
| **Lavender color palette** | Neutral gray/white | Soft lavender-to-periwinkle sky (`#c2b9e9` → `#e1dcf9` → `#f6e6f5`) with distinct category tints (`#e9bdf3`, `#cdd2f7`, `#f1d2eb`) | Slightly cooler lilac-indigo sky (`#c8cef0` → `#ded3f0` → `#efe6f6`) with purple hills (`#c3b5df`) |
| **Ink outlines & halftone textures** | 1px gray borders, no halftones | Crisp `2px` (`3px` on Projects) `#251932` ink outlines, lower-left halftone dot crescents, glossy white specular pills, sky corner halftones | `2px` `#261938` ink outlines with hard offset shadow (`2px 5px 0`), halftone dot crescents, sky corner halftones, and crosshatched building sides |
| **Campus background quality** | None | Two flat skewed building facades, sakura branches (top-left/bottom-right), clouds, petals, dual orbital ellipses | **Stronger:** 3D-extruded faculty buildings with crosshatched side walls, rolling purple hills, dark foliage silhouettes, sakura, sparkles, single orbital arc |
| **Central profile bubble** | `176px` gray circle | `401px` bubble at `1440×900` with dashed circular avatar frame, user icon, bold italic `About Me`, `"Profile pending"` | `352px` bubble at `1440×900` with solid lavender gradient avatar badge; visually softer contrast during entrance |
| **Category bubble appearance & placement** | 7 identical `120px` gray circles | 7 asymmetric bubbles (`121.6px`–`231px` at `1440×900`) with varied tints; clear icon-over-label hierarchy | 7 asymmetric bubbles (`128px`–`208px` at `1440×900`); `Activities` uses a heart icon instead of gallery/landscape |
| **Typography & visual hierarchy** | System sans-serif, underlined blue links | Georgia italic display headings and bubble labels + clean sans-serif UI nav; strong size contrast (`About Me` → `Projects` → categories) | Same serif/sans pairing, but large `4.55rem` hero `<h1>` competes with the central `About Me` bubble for focal dominance |
| **Header design** | Verbose wrapped links (`Education and Coursework`) | Clean single-row header at `1440px` with shortened labels (`Education`, `Activities`) and lavender active pill | Adds `✦` sparkle mark before title; clean single-row at `1440px`, wraps onto 3 rows on mobile |
| **Mobile & tablet experience** | Stacked/wrapped circles | **Strong:** `768px` switches to balanced 4+3 grid (`132.8px`); `375px` & `320px` use 2-column grid + centered `Contact`. (`"Achievements"` is snug at `320px`/`375px`) | **Flawed at `768×1024`:** keeps orbital layout where bubbles shrink to `108.8px`, causing `"Achievements"` to overflow its circle borders. `375px`/`320px` 2-column grid works cleanly |
| **Inner pages (`/en/projects/`)** | Plain list | Keeps baseline 3×2 bordered card grid (`1px solid #ddd`) — functional but generic | **Stronger:** Editorial numbered list (`01`–`06`) with `2px` ink top rule and serif numerals |
| **Perceived generic AI feel** | Wireframe | Low on Home (custom manga aesthetic); moderate on `/en/projects/` (generic card grid) | Low on `/en/projects/`; slight generic SaaS hero feel from the centered H1+subtitle above the scene |

## Strongest and Weakest Elements

- **Impeccable — Strongest:** Bubble visual craft (crisp ink contrast, specular gloss, halftone crescents), clean single-row desktop header without redundant H1, and defect-free responsive transitions across `1440`, `768`, `375`, and `320` px.
- **Impeccable — Weakest:** Flat skewed campus buildings lack 3D depth/horizon grounding; `/en/projects/` retains the uninspired baseline card grid; `"Achievements"` fits very tightly inside `130px`–`132.8px` mobile bubbles.
- **Taste Skill — Strongest:** Layered campus illustration (purple hills, foliage silhouettes, 3D crosshatched buildings, 4-point sparkles) and the editorial numbered-list `/en/projects/` page.
- **Taste Skill — Weakest:** `"Achievements"` overflows its circular border at `768×1024`; `scene-enter` entrance animation starts at `opacity: .35` causing washed-out initial frames; redundant `Manga Bubble Portfolio` hero `<h1>` pushes the bubble hub down and adds vertical bloat on mobile.

## Comparable Screenshots

- Desktop `1440×900`: [Baseline](screenshots/baseline-home-1440.png) · [Impeccable](screenshots/impeccable-home-1440.png) · [Taste Skill](screenshots/taste-home-1440.png)
- Tablet `768×1024`: [Impeccable](screenshots/impeccable-home-768.png) · [Taste Skill](screenshots/taste-home-768.png)
- Mobile `375×812`: [Baseline](screenshots/baseline-home-375.png) · [Impeccable](screenshots/impeccable-home-375.png) · [Taste Skill](screenshots/taste-home-375.png)
- Mobile `320×640`: [Impeccable](screenshots/impeccable-home-320.png) · [Taste Skill](screenshots/taste-home-320.png)
- Projects `1440×900`: [Impeccable](screenshots/impeccable-projects-1440.png) · [Taste Skill](screenshots/taste-projects-1440.png)
