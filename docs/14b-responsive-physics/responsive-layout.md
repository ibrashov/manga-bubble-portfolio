# Responsive Spatial Layout Architecture (Step 14B)

## Why the previous mobile grid existed

Steps 04–08B originally fell back to a static two-column CSS grid below `46rem` (`736px`), placing `Profile` at the top and stacking the remaining categories in pairs. That approach was originally chosen to avoid cramped labels on `320px`–`375px` viewports when bubble labels did not yet use container-query (`cqi`) scaling and `bubble-physics.mjs` restricted autonomous motion to `(any-pointer: fine)` devices.

## Normalized spatial mapping across viewports

| Band | Media condition | Hub aspect ratio | Profile (`about`) | Surrounding anchor strategy |
| --- | --- | --- | --- | --- |
| Portrait mobile | `< 36rem` (`< 576px`) | `10 / 18.2` (`width: min(100%, 30rem)`) | `52%`, `47%`, `42%` width | `Skills` (`22%, 16%`), `Projects` (`77%, 25%`), `Achievements` (`17%, 35%`), `Activities` (`18%, 66%`), `Future Plans` (`83%, 64%`), `Contact` (`40%, 86%`), `Education` (`72%, 85%`) — verified `>= 15px` clearance even at `320×640` |
| Intermediate portrait | `36rem–45.99rem` (`576–735px`) | `4 / 4.4` (`width: min(100%, 40rem)`) | `50%`, `44%`, `36%` width | Preserves tablet proportions with `>= 14px` pairwise clearance at `600×960` and `712×792` |
| Tablet portrait | `46rem+` (`736px+`, portrait) | `4 / 4.2` | `50%`, `44%`, `36%` width | Unchanged tablet constellation (`768×1024`, `820×1180`) |
| Desktop & landscape | `(min-width: 46rem) and (min-aspect-ratio: 11/10), (min-width: 62.01rem)` | `1200 / 690` | `48%`, `48%`, `33%` width | **Unchanged** desktop layout; for short landscape (`max-height: 30rem` like `844×390`), `cqi` label sizing and slightly larger small-bubble radii (`13.5%`–`14.5%`) prevent label clipping |

## Expanded bubble & preview adaptation

- On `< 450px` scene widths (`computeExpandedRadius`), expanded diameters scale cleanly up to `availW - 4` (`~304px` at `320px`, `~368px` at `390px`) while keeping `top: 10`, `left/right: 6` margins.
- Inside the circular `.bubble-preview`, `@media (max-width: 45.99rem)` reserves `padding: 3.35rem .3rem .9rem` above `<h2>` for the top-centered `.preview-close` button (`inset: .25rem auto auto 50%`), sets `max-height: 90%; overflow-y: auto; overscroll-behavior: contain`, and keeps `.preview-projects` single-column below `36rem` so project titles never squeeze or truncate.
- Background artwork retains `manga-campus-mobile.webp` on `< 46rem` and `manga-campus-desktop.webp` on `>= 46rem` with `background-size: cover` and non-interactive `.scene-ink` overlays (`pointer-events: none`).
