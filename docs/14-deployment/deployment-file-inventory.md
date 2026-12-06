# Deployment file inventory

The clean Step 14C production artifact in `dist/` contains **46 HTML files and 11 assets** (**57 total files**, `1,332,527` bytes; live `v1.0.0` currently deployed holds the earlier 56-file bundle until Step 14C deployment authorization). Each locale directory includes 15 physical page indexes (10 main pages + 5 owner-approved project detail pages). See [the full route inventory](../11-localization/route-inventory.md).

| Path | Files | Contents |
| --- | ---: | --- |
| `index.html` | 1 | Entry redirect and regular English Home link |
| `en/`, `ru/` and `kk/` | 45 | 15 pages per locale, including 5 approved project case studies |
| `assets/` CSS | 4 | `site.css`, `internal-pages.css`, `bubble-preview.css`, `bubble-motion.css` |
| `assets/` JavaScript | 5 | `bubble-preview.mjs`, `bubble-physics.mjs`, `bubble-drag.mjs`, `bubble-simulation.mjs`, `page-motion.mjs` |
| `assets/images/` | 2 | `manga-campus-desktop.webp` and `manga-campus-mobile.webp` |

The exact local test checks filename case, same-origin asset references, approved external HTTPS links, and the absence of unlisted files, stale routes, and symlinks. Source, private data, Git files, raw media, test logs, recordings, and coursework evidence stay outside the web root. The final `noindex` setting is an owner decision. Module MIME and directory behavior must be verified on the deployed host.
