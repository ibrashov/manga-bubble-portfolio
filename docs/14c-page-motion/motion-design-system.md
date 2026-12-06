# Step 14C Motion Design System

Designed directly on the preserved Step 05A Impeccable visual design system ([design-decisions.md](../05-experiments/impeccable/design-decisions.md)) and Step 09 visual audit ([visual-audit.md](../09-premium-design/visual-audit.md)) using pure native CSS tokens, `@keyframes`, `IntersectionObserver`, and progressive CSS View Transitions Level 2. *(No unverified external motion libraries or unavailable skills were claimed or installed.)*

## Motion tokens (`src/styles/site.css`)

| Token | Value | Purpose |
| --- | --- | --- |
| `--motion-micro` | `180ms` | Button/link hover, press, chevron rotation, badge & arrow nudges |
| `--motion-reveal` | `380ms` | One-shot scroll-triggered reveal of panels, rows, and catalogue cards |
| `--motion-entrance` | `460ms` | Internal page hero container fade + subtle `14px` upward panel settle |
| `--motion-transition` | `320ms` | Shared editorial transition pacing token (cross-document tuned to `190ms` / `210ms`) |
| `--motion-stagger` | `65ms` | Base incremental stagger interval (`min(var(--stagger, 0), 4) * 55–70ms`, capped at `<= 280ms` wait) |
| `--ease-manga` | `cubic-bezier(0.22, 1, 0.36, 1)` | Crisp deceleration curve without bouncy overshoot |
| `--ease-ink` | `cubic-bezier(0.16, 1, 0.3, 1)` | Sharp ink-stroke draw & diagonal wipe curve |

## Cross-document page transition design

- **Scoped to internal routes only:** `<header class="site-header">` stays excluded (`:root { view-transition-name: none; }`) so header navigation remains interactive at all times while `<article class="editorial-article">` renders as `editorial-stage`.
- **Manga diagonal wipe (`manga-panel-out` / `manga-panel-in`):** Outgoing panel translates `(-16px, 4px)` with `190ms` fade; incoming panel reveals left-to-right across a polygon clip mask in `210ms`.
- **Homepage & history safety (`pageswap` + `pagehide` / `pageshow`):**
  - Returning to Home (`/en/`, `/ru/`, `/kk/`) skips cross-document transitions via `event.viewTransition.skipTransition()` so homepage physics start instantaneously with zero overlay interference.
  - `traverse` navigations (Browser Back/Forward) and BFCache snapshots disable `@view-transition` cleanly on `pagehide` and restore it after `requestAnimationFrame` on `pageshow`, preventing headless Chromium BFCache `InvalidStateError` promise rejections.
  - `@media (prefers-reduced-motion: no-preference)` and dynamic script opt-in leave JavaScript-disabled navigation `100%` synchronous and unblocked.
