# Deployment file inventory

The deployed **`v1.0.3`** production artifact in `dist/` (source commit `e399520d149c56f01d16757c3f6b0029cb81b0d3`) contains **46 HTML files, 11 shared `/assets/` files, and 3 root Sakura Bubble favicon assets** (**60 total generated files**, **`1,395,237` bytes**; itemized in [artifact-sha256.json](artifact-sha256.json)). Server-side `/htdocs/.htaccess` (`421 B`) is maintained separately on InfinityFree and preserved alongside `dist/` in `/htdocs/`.

| Path | Files | Contents |
| --- | ---: | --- |
| `index.html` | 1 | Entry redirect (`0; url=/en/`), English Home fallback link, and Sakura Bubble favicon links |
| Root favicons | 3 | `favicon.svg`, `favicon.ico` (`16/32/48`), and `apple-touch-icon.png` (`180×180`) |
| `en/`, `ru/` and `kk/` | 45 | 15 pages per locale (`9` section pages + `1` Home + `5` approved project case studies) |
| `assets/` CSS | 4 | `site.css`, `internal-pages.css`, `bubble-preview.css`, `bubble-motion.css` |
| `assets/` JavaScript | 5 | `bubble-preview.mjs`, `bubble-physics.mjs`, `bubble-drag.mjs`, `bubble-simulation.mjs`, `page-motion.mjs` |
| `assets/images/` | 2 | `manga-campus-desktop.webp` and `manga-campus-mobile.webp` |

*(Historical baselines preserved: `v1.0.0` at `b80af07` with `56` files / `1,229,290` bytes and `v1.0.2` at `5ad422b` with `57` files / `1,335,526` bytes.)*

Exact local route checks validate filename case, same-origin asset references (normalized for `?v=1.0.3`), approved external HTTPS links, and the absence of unlisted files, stale routes, and symlinks. Source files, `.git/`, `node_modules/`, raw screenshots/recordings, `docs/`, and private repository source stay outside `/htdocs/`.
