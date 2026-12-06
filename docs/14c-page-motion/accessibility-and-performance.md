# Step 14C Accessibility and Performance Analysis

## Accessibility & progressive enhancement safeguards

- **Reduced motion (`@media (prefers-reduced-motion: reduce)`):** Disables View Transitions, hero/underline/petal `@keyframes`, transform transitions, and bar animations across all routes; sets `document.documentElement.dataset.motion = 'reduced'` cleanly in JS and leaves every section visible (`opacity: 1`).
- **JavaScript disabled:** `.is-reveal-pending` is added strictly inside `page-motion.mjs` when `IntersectionObserver` is available, so disabling JavaScript renders `100%` of headings, fields, links, and diagrams immediately visible (`opacity: 1`), keeps `@view-transition` inactive, and keeps JS-only diagram replay controls `hidden`.
- **Keyboard focus protection:** `document.addEventListener('focusin', ...)` immediately promotes any `.is-reveal-pending` ancestor container when keyboard navigation tabs to an off-screen element.
- **SVG semantics & contrast:** All decorative/interest/contact/atmospheric `<svg>` tags carry `aria-hidden="true"`, resulting in `0` unnamed SVGs and `0` `axe-core` violations across `48` tested desktop/mobile states in Edge & Chrome.

## Before (Step 14B `v1.0.1`) vs. After (Step 14C) measurements

### Asset & bundle inventory

| Artifact | Step 14B (`v1.0.1`) | Step 14C | Change |
| --- | --- | --- | --- |
| Total files in `dist/` | `56` (`46` HTML + `10` assets) | `57` (`46` HTML + `11` assets) | `+1` module (`page-motion.mjs`) |
| Total `dist/` payload | `1,233,666` bytes | `1,332,527` bytes | `+98,861` bytes (`+8.0%`) |
| `site.css` | `15,931` bytes | `16,638` bytes | `+707` bytes |
| `internal-pages.css` | `8,361` bytes | `20,306` bytes | `+11,945` bytes |
| `page-motion.mjs` | `0` bytes | `7,808` bytes | `+7,808` bytes (loaded only on internal pages) |
| Homepage physics scripts (`4` `.mjs`) | `48,736` bytes | `48,736` bytes | `0` bytes (untouched) |

### Local Chromium performance & frame cadence ([edge-audit.json](edge-audit.json), [chrome-audit.json](chrome-audit.json))

- **Homepage `rAF` animation callback interval (median):**
  - Edge (`en` / `ru` / `kk`): `16.7 ms` idle, `16.7 ms` expanded, `16.7 ms` collapsed (identical to Step 14B `16.7 ms`).
  - Chrome (`en` / `ru` / `kk`): `16.7 ms` idle, `16.7 ms` expanded, `16.7 ms` collapsed (identical to Step 14B `16.7 ms`).
- **Cold page load & LCP candidates (local `127.0.0.1:4216` preview):**
  - Edge: `loadMs` `74.9–145.9 ms`, `lcpCandidateMs` `172–352 ms` (vs. Step 14B `80.2–122.5 ms` / `180–232 ms`).
  - Chrome: `loadMs` `98.7–672.3 ms`, `lcpCandidateMs` `352–904 ms` (`en` cold start outlier during full test sequence; `ru`/`kk` `98.7–136.3 ms`).
- **Unexpected console errors & failed requests:** `0` across all audited runs (`en`, `ru`, `kk` in Edge and Chrome).
- **Physical-device distinction:** These timings reflect headless Chromium on local Windows hardware; real mobile-device and hosted network latency must be evaluated separately after review.
