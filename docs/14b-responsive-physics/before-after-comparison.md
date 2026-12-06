# Before-and-After Comparison — Step 14B vs. v1.0.0

All screenshots compare the preserved `v1.0.0` deployed baseline (`screenshots/before/`) against the Step 14B responsive spatial build (`screenshots/after/`) at identical viewport dimensions in Microsoft Edge (`http://127.0.0.1:4216/en/`).

| Viewport & State | `v1.0.0` (Before) | Step 14B (After) |
| --- | --- | --- |
| `1440 × 900` Desktop | [before](screenshots/before/home-1440x900.png) — Spatial 1200/690 composition | [after](screenshots/after/home-1440x900.png) — Preserved unchanged (`diff`: 0 desktop regressions) |
| `960 × 800` Narrow desktop | [before](screenshots/before/home-960x800.png) — Spatial 1200/690 | [after](screenshots/after/home-960x800.png) — Preserved |
| `768 × 1024` Tablet portrait | [before](screenshots/before/home-768x1024-portrait.png) — Static spatial (`no-fine-pointer`) | [after](screenshots/after/home-768x1024-portrait.png) — Active floating & touch dragging (`Pause bubble motion` visible) |
| `712 × 792` Below `46rem` | [before](screenshots/before/home-712x792.png) — Snapped into 2-column vertical grid | [after](screenshots/after/home-712x792.png) — Spatial constellation with central Profile and active physics |
| `390 × 844` Mobile portrait | [before](screenshots/before/home-390x844-portrait.png) — 2-column vertical grid, Profile at top, static | [after](screenshots/after/home-390x844-portrait.png) — Spatial constellation matching desktop ordering, live floating & touch drag |
| `375 × 812` Mobile portrait | [before](screenshots/before/home-375x812.png) — 2-column vertical grid | [after](screenshots/after/home-375x812.png) — Spatial constellation |
| `320 × 640` Small mobile | [before](screenshots/before/home-320x640.png) — 2-column grid | [after](screenshots/after/home-320x640.png) — Spatial constellation with readable labels and native scroll |
| `844 × 390` Mobile landscape | [before](screenshots/before/home-844x390-landscape.png) — Static; `Achievements` clipped horizontally | [after](screenshots/after/home-844x390-landscape.png) — Active floating & dragging; `Achievements` and Kazakh `Қызығушылық` fit cleanly |
| `390 × 844` Expanded Profile | [before](screenshots/before/mobile-390x844-expanded-profile.png) — Static squircle card | [after](screenshots/after/mobile-390x844-expanded-profile.png) — Circular in-place bubble expansion pushing neighboring bubbles |
| `390 × 844` Direct Switch (`Projects`) | [before](screenshots/before/mobile-390x844-direct-switch-projects.png) — Static squircle card | [after](screenshots/after/mobile-390x844-direct-switch-projects.png) — Circular in-place `Projects` bubble with `X` clear above heading |
| `390 × 844` Mobile menu | [before](screenshots/before/mobile-390x844-menu.png) — 9-item compact menu | [after](screenshots/after/mobile-390x844-menu.png) — Preserved 9-item compact menu |
| `768 × 1024` Expanded Projects | [before](screenshots/before/tablet-768x1024-expanded-projects.png) — Circular expansion | [after](screenshots/after/tablet-768x1024-expanded-projects.png) — Preserved circular expansion |
| `1440 × 900` Expanded Profile & Projects | [before Profile](screenshots/before/desktop-1440x900-expanded-profile.png), [before Projects](screenshots/before/desktop-1440x900-expanded-projects.png) | [after Profile](screenshots/after/desktop-1440x900-expanded-profile.png), [after Projects](screenshots/after/desktop-1440x900-expanded-projects.png) — Preserved unchanged |
