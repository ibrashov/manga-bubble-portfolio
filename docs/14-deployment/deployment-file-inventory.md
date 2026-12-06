# Deployment file inventory

The production artifact contains **49 HTML files and 10 assets**. Each locale directory includes 16 physical page indexes. See [the full route inventory](../11-localization/route-inventory.md).

| Path | Files | Contents |
| --- | ---: | --- |
| `index.html` | 1 | Entry redirect and regular English Home link |
| `en/`, `ru/` and `kk/` | 48 | 16 pages per locale, including six project details |
| `assets/` CSS | 4 | `site.css`, `internal-pages.css`, `bubble-preview.css`, `bubble-motion.css` |
| `assets/` JavaScript | 4 | `bubble-preview.mjs`, `bubble-physics.mjs`, `bubble-drag.mjs`, `bubble-simulation.mjs` |
| `assets/images/` | 2 | `manga-campus-desktop.webp` and `manga-campus-mobile.webp` |

The exact local test checks filename case, same-origin asset references and the absence of unlisted files and symlinks. Source, private data, Git files, raw media, test logs, recordings and coursework evidence stay outside the web root. The final noindex setting is an owner decision. Module MIME and directory behavior must be verified on the deployed host.
