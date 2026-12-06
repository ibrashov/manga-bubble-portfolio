# Step 14B Design Decisions & Trade-offs

## Decision 1 — Continuous spatial constellation instead of a responsive breakpoint grid

- **Options considered:** (A) Retain the `< 46rem` two-column grid with mobile animations; (B) Scale the desktop `1200 / 690` box with CSS `transform: scale()`; (C) Adapt normalized `(x%, y%, size%)` anchors across portrait and landscape aspect ratios.
- **Decision:** Option C. Option A broke the spatial character of the portfolio on phones and `712px` widths. Option B would shrink labels on `320px–390px` screens below readable limits and cause horizontal clipping or blurry text. Option C preserves the exact desktop ordering, keeps readable `cqi`-scaled typography and `>= 78px` touch targets at `320px`, and scales to a slightly taller `10 / 18.2` portrait scene on narrow phones.
- **Trade-off:** On `320×640` phones, the `546px` hub plus header/footer extends slightly past `640px` (`~660px` total), requiring gentle vertical scroll to reach the bottom edge, which is explicitly preferred over reverting to a grid.

## Decision 2 — Circular in-place mobile preview with internal scroll over a bottom-sheet modal

- **Options considered:** (A) Full-width rectangular modal / bottom sheet on mobile; (B) Shrinking preview font down to `8px` so all 5 projects fit without scrolling; (C) Keeping the expanding circular manga bubble with `max-height: 90%`, reserved `3.35rem` top close-button clearance, and internal `overflow-y: auto`.
- **Decision:** Option C. Preserves the living physical bubble transformation without duplicate modals or unreadable text, while keeping all 5 project links and the `44×44px` Close button reachable on `320×640` screens.
- **Trade-off:** Only `Projects` (5 links + CTA) requires short vertical scrolling inside the expanded circle on `< 400px` portrait phones; the other 7 bubbles fit cleanly without scrolling.

## Decision 3 — Selective `touch-action: none` on collapsed `.bubble` targets only

- **Options considered:** (A) `touch-action: none` on `.manga-scene` with manual JS page scrolling; (B) `touch-action: none` only on collapsed `.bubble` triggers when draggable.
- **Decision:** Option B. Preserves native browser vertical scrolling and pinch-to-zoom from the background, gaps, header, footer, and expanded preview content while guaranteeing one-finger bubble dragging doesn't fight browser scroll heuristics.
