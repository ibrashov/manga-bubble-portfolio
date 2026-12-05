# Step 09 — Before-and-After Comparison

Baseline reference: `v0.5.0-interactive-physics` (`6c8042b`).

| Criterion | Before (`v0.5.0`) | After (Step 09) |
| --- | --- | --- |
| **Artistic coherence** | Cohesive KBTU illustration and ink bubbles; static sky. | Six gently falling sakura petals and editorial `✦` header unify foreground and sky. |
| **Visual hierarchy** | Strong Profile/Projects scale; plain `"Profile pending"` text. | Refined double-ringed portrait frame and `"Profile pending"` pill strengthen center focus. |
| **Bubble appearance** | Single radial gradient and single specular pill. | Multi-layered spherical gradients, inner rim bounce, and secondary specular reflection. |
| **Typography & header** | Clean single-row at `1440px`; no locale cue. | Crisp single-row header down to `1280 × 720` with `KZ / RU / EN` editorial indicator. |
| **Expanded bubble design** | Good in-place circle; flat list rows and thin close border. | Layered depth matching collapsed bubbles, crisp `1.8px` ink close button, and subtle link hover lift. |
| **Footer** | Displayed `"Functional prototype v0.1.0"`. | Clean `"Manga Bubble Portfolio"` + `Privacy` link without developer badge clutter. |
| **Responsive composition** | `Contact`/`Education` clipped near bottom at `1280 × 720`. | Height-aware `.bubble-hub` keeps all 8 bubbles above the fold at `1280 × 720`. |
| **Usability, accessibility & physics** | 8-body physics, dragging, outside-click, direct switch. | All interactions preserved identically; 0 regressions across all 4 test suites. |
| **Performance (measured)** | Step 08 baseline: `764,525 B` total, `15,734 B` JS, `14,094 B` CSS, `52.3` rAF/s (`max 50.10 ms`). | Step 09: `801,387 B` total, `41,633 B` JS (incl. 08B–08D), `19,042 B` CSS, `48.2` rAF/s (`mean 20.75 ms`, `p95 33.4 ms`, `max 33.4 ms`), `0` runtime deps. |

## Comparable captures

- `1440 × 900` collapsed: [Before](screenshots/before/desktop-1440-collapsed.png) · [After](screenshots/after/desktop-1440-collapsed.png)
- `1440 × 900` Projects expanded: [Before](screenshots/before/desktop-1440-projects.png) · [After](screenshots/after/desktop-1440-projects.png)
- `1440 × 900` Profile expanded: [Before](screenshots/before/desktop-1440-profile.png) · [After](screenshots/after/desktop-1440-profile.png)
- `1280 × 720` collapsed: [Before](screenshots/before/desktop-1280x720-collapsed.png) · [After](screenshots/after/desktop-1280x720-collapsed.png)
- `768 × 1024` tablet: [Before](screenshots/before/tablet-768-collapsed.png) · [After](screenshots/after/tablet-768-collapsed.png)
- `375 × 812` mobile: [Before](screenshots/before/mobile-375-collapsed.png) · [After](screenshots/after/mobile-375-collapsed.png)
