# Hosting Configuration (`anuar-portfolio.infinityfreeapp.com`)

- **Provider:** InfinityFree Free Hosting (`$0`, account `if0_43625768`)
- **Domain & Protocol:** `https://anuar-portfolio.infinityfreeapp.com/`
- **Document Root:** `/htdocs/`
- **Server-side `.htaccess` (`173 B`, preserved separately from generated `dist/`):**
  - `AddType text/javascript .mjs` — ensures ES modules (`bubble-preview.mjs`, `bubble-physics.mjs`, `bubble-drag.mjs`, `bubble-simulation.mjs`, `page-motion.mjs`) return `Content-Type: text/javascript`.
  - HTTP-to-HTTPS 301 redirect (`<IfModule mod_rewrite.c>` / `RewriteEngine On` / `RewriteCond %{HTTPS} off` / `RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]`).
- **Cache-Control Compatibility (`v1.0.2`):**
  - InfinityFree / client caching retained earlier `v1.0.0` `.css`/`.mjs` bundles across revisits; source commit `5ad422bfa6023df44a47f68d1e15e9ad55b1c269` added deterministic `?v=1.0.2` query strings across HTML stylesheet/script tags and internal `.mjs` imports so returning browsers fetch updated `v1.0.2` assets cleanly.
- **Excluded From `/htdocs/`:** `.git/`, `node_modules/`, `scripts/`, `docs/`, `tests/`, raw PNG assets, upload ZIPs, credentials, and private repositories (`ai-clip-finder` source).
