# Step 09 — Design Decisions

| Decision | Choice | Rationale |
| --- | --- | --- |
| Atmospheric sakura | 6 pure-CSS `.sakura-petal` spans (`pointer-events: none`, `aria-hidden="true"`) | Adds living manga atmosphere with zero JS physics overhead and automatic `prefers-reduced-motion` disablement. |
| Language indicator | Static `KZ / RU / EN` pill (`EN` active, `KZ`/`RU` `aria-disabled="true"`) | Matches `concept-01.png` header balance without adding fake switching before Step 10 localization. |
| Desktop height scaling | `width: min(100%, 76rem, max(44rem, calc((100svh - 132px) * (1200 / 690))))` | Prevents `Contact` and `Education` from clipping below the fold on `1280 × 720` and `1366 × 768` laptops. |
| Bubble depth | Layered CSS `radial-gradient` + inset rim + secondary highlight | Enhances spherical glass realism without changing collision radii or adding DOM nodes. |
| Footer cleanup | Replaced `"Functional prototype v0.1.0"` with `"Manga Bubble Portfolio"` + `Privacy` | Removes developer-only version clutter from the visitor-facing footer while keeping version notes in docs. |
