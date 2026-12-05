# Step 09 — Implementation Summary

Refined the homepage visual system on top of `v0.5.0-interactive-physics` (`6c8042b`) while preserving the 120 Hz physics engine, in-place expansion, outside-click dismissal, and zero-dependency static build.

## Key visual improvements

1. **Multi-layered spherical bubbles (`site.css`, `bubble-preview.css`, `bubble-motion.css`)**: Added off-center specular core gradients, inner rim bounce, subtle lower-right depth shadow, secondary specular dot highlight, category-tuned ink borders, and smooth hover/drag elevation.
2. **Restrained falling sakura layer (`bubble-hub.mjs`, `site.css`)**: Added six lightweight CSS-animated `.sakura-petal` elements inside `.sakura-layer` (`aria-hidden="true"`, `pointer-events: none`, disabled under `prefers-reduced-motion: reduce`).
3. **Header, future locale badge & calm footer (`pages.mjs`, `site.css`, `en.json`)**: Added a `✦` editorial title mark, tightened desktop navigation so the full header fits on one row at `1280 × 720`, added a non-interactive `KZ / RU / EN` status pill (`EN` active, `KZ`/`RU` `aria-disabled="true"`), integrated the motion toggle button, and replaced `"Functional prototype v0.1.0"` in the footer with `"Manga Bubble Portfolio"`.
4. **Height-aware desktop constellation (`site.css`)**: Constrained `.bubble-hub` width by `calc((100svh - 132px) * (1200 / 690))` so all eight bubbles fit cleanly above the fold at `1280 × 720`, `1366 × 768`, `1258 × 630`, and `1024 × 600`.
5. **Neutral Profile & expanded preview polish (`site.css`, `bubble-preview.css`)**: Upgraded `.portrait-frame` with layered depth, styled `.profile-note` as an editorial pill, and refined `.preview-close` and `.preview-rows li` hover/focus states.
