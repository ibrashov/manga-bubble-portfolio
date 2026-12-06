# Deployment file inventory

The deployed **`v1.0.2`** production artifact in `dist/` (source commit `5ad422bfa6023df44a47f68d1e15e9ad55b1c269`) contains **46 HTML files and 11 shared assets** (**57 total generated files**, **`1,335,526` bytes**; itemized in [artifact-sha256.json](artifact-sha256.json)). Server-side `/htdocs/.htaccess` (`173 B`) is maintained separately on InfinityFree and preserved alongside `dist/` in `/htdocs/`.

| Path | Files | Contents |
| --- | ---: | --- |
| `index.html` | 1 | Entry redirect (`0; url=/en/`) and English Home fallback link |
| `en/`, `ru/` and `kk/` | 45 | 15 pages per locale (`9` section pages + `1` Home + `5` approved project case studies) |
| `assets/` CSS | 4 | `site.css`, `internal-pages.css`, `bubble-preview.css`, `bubble-motion.css` |
| `assets/` JavaScript | 5 | `bubble-preview.mjs`, `bubble-physics.mjs`, `bubble-drag.mjs`, `bubble-simulation.mjs`, `page-motion.mjs` |
| `assets/images/` | 2 | `manga-campus-desktop.webp` and `manga-campus-mobile.webp` |

*(Historical `v1.0.0` at `b80af07` contained `56` files / `1,229,290` bytes prior to `page-motion.mjs` and Step 14B/14C/14D updates.)*

Exact local route checks validate filename case, same-origin asset references (normalized for `?v=1.0.2`), approved external HTTPS links, and the absence of unlisted files, stale routes, and symlinks. Source files, `.git/`, `node_modules/`, raw screenshots/recordings, `docs/`, and private repository source stay outside `/htdocs/`.
