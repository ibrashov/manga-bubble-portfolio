# Hosting Configuration (`anuar-portfolio.infinityfreeapp.com`)

- **Provider:** InfinityFree Free Hosting (`$0`, account `if0_43625768`)
- **Domain & Protocol:** `https://anuar-portfolio.infinityfreeapp.com/`
- **Document Root:** `/htdocs/`
- **Server-side `.htaccess` (`421 B`, preserved separately from generated `dist/`):**
  - `AddType text/javascript .mjs` — ensures ES modules (`bubble-preview.mjs`, `bubble-physics.mjs`, `bubble-drag.mjs`, `bubble-simulation.mjs`, `page-motion.mjs`) return `Content-Type: text/javascript`.
  - HTTP-to-HTTPS 301 redirect (`<IfModule mod_rewrite.c>` / `RewriteEngine On` / `RewriteCond %{HTTPS} off` / `RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]`).
  - HTML revalidation (`<IfModule mod_expires.c>` + `<FilesMatch "\.(html|htm)$">` `ExpiresActive Off` and `<IfModule mod_headers.c>` + `<FilesMatch "\.(html|htm)$">` `Header set Cache-Control "no-cache, must-revalidate"`).
- **Cache-Control Verification (`v1.0.3` live headers, `2026-12-06`):**
  - Earlier `v1.0.2` inspection showed InfinityFree served `Cache-Control: max-age=2592000, public, proxy-revalidate` and `Expires` `+30 days` on HTML by default. In `v1.0.3`, `/htdocs/.htaccess` was updated to disable `mod_expires` and enforce `no-cache, must-revalidate` on `.html`/`.htm` files while keeping `?v=1.0.3` asset URLs across CSS, ES modules, and Sakura Bubble favicons. Live HTTPS verification confirmed `/en/`, `/ru/`, `/kk/`, and `/kk/?v=1.0.3` now return `Cache-Control: no-cache, must-revalidate` (with `Expires` unset), `/favicon.svg?v=1.0.3` returns `image/svg+xml` (`max-age=0`), and `.mjs` modules return `text/javascript`.
- **Excluded From `/htdocs/`:** `.git/`, `node_modules/`, `scripts/`, `docs/`, `tests/`, raw PNG assets, upload ZIPs, credentials, and private repositories (`ai-clip-finder` source).
