# Step 06B — Manga background integration

Integrated the owner-selected illustration into the Impeccable homepage on `main` from `v0.2.0-selected-design` (`78619e8`). The scene uses a decorative CSS background and keeps the eight navigation links in the document. Removed the previous campus SVG while retaining the section icons, neutral profile placeholder, ink outlines, highlights and halftone shading. Internal page layouts and route behavior are preserved.

The image fills the scene with proportional cover cropping. Desktop and tablet use the full-resolution WebP centered horizontally with a 56% vertical focal position. Narrow screens use a smaller WebP and a crop anchored at 37% horizontally to keep the foreground campus visible alongside part of the mountain range. Narrow screens necessarily show less of the illustration. The lavender fallback and opaque bubble surfaces retain readable foreground text without a scene-wide darkening overlay.

The profile remains the largest bubble. Projects retains its desktop emphasis and gains a slightly larger footprint in the grid layouts. Achievements uses a smaller label size in all layouts. The existing mobile grid, tablet grid, desktop constellation and keyboard focus treatment remain in use.

The Node build copies only the two WebP derivatives to `dist/assets/images/`. The stylesheet resolves them relative to itself. The original PNG stays in source control scope as the master. No runtime dependency was added.

See the [asset provenance](asset-provenance.md) and [verification results](verification.md).
