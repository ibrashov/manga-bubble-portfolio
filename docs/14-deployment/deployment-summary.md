# InfinityFree HTTPS Deployment Summary

## Current Live Release — `v1.0.3` (December 6, 2026)

- **Public HTTPS URL:** `https://anuar-portfolio.infinityfreeapp.com/`
- **Localized Entry URLs:**
  - English: `https://anuar-portfolio.infinityfreeapp.com/en/`
  - Russian: `https://anuar-portfolio.infinityfreeapp.com/ru/`
  - Kazakh: `https://anuar-portfolio.infinityfreeapp.com/kk/` (cache-busted entry: `https://anuar-portfolio.infinityfreeapp.com/kk/?v=1.0.3`)
- **Hosting Provider & Plan:** InfinityFree Free Hosting (`$0`, account `if0_43625768`, status `Active`)
- **Document Root:** `/htdocs/`
- **Release Tag & Deployed Source Commit:** `v1.0.3` at `e399520d149c56f01d16757c3f6b0029cb81b0d3` (preserving `v1.0.0` at `b80af0714ffcc78a208a36309c00e6b646abfe7b`, local `v1.0.1` checkpoint at `fc7f800459b8ac753fe41c04eaf0e5d0513d3756`, and `v1.0.2` at `5ad422bfa6023df44a47f68d1e15e9ad55b1c269`)
- **Upload Method:** Authenticated InfinityFree File Manager (`filemanager.ai`) — `Zip & Extract` of clean `dist/` (`60` generated files, `1,395,237` bytes; stale files cleared before extraction while preserving and updating `.htaccess` `421 B`)
- **HTTPS, MIME, Caching & Favicon Verification:**
  - `http://anuar-portfolio.infinityfreeapp.com/en/` redirects to `https://anuar-portfolio.infinityfreeapp.com/en/` (`200 OK`, zero mixed-content or `.htaccess` `500` errors).
  - `/en/`, `/ru/`, `/kk/`, and `/kk/?v=1.0.3` serve `Cache-Control: no-cache, must-revalidate` (`expires` unset).
  - `/favicon.svg?v=1.0.3` (`image/svg+xml`), `/favicon.ico?v=1.0.3` (`image/x-icon`), `/apple-touch-icon.png?v=1.0.3` (`image/png`), all `4` `?v=1.0.3` CSS files (`text/css`), and `?v=1.0.3` ES modules (`text/javascript`) serve `200 OK`.
- **Hosted Verification & Scope:**
  - Fresh cache-bypassed HTTPS verification confirmed all `45` localized routes (`200 OK` with `?v=1.0.3` favicon and CSS tags), `0` console/page/network errors, `1280×800` desktop physics & `/en/projects/ai-video-production-pipeline/` workflow diagram replay, and `393×873` / `320×568` compact smartphone spatial layouts, `44×44` circular motion control, non-clipped Kazakh labels, and circular preview rings ([hosted-test-results.md](hosted-test-results.md)). *(Historical `v1.0.2` visual walkthrough preserved in [v1.0.2-hosted-verification.md](v1.0.2-hosted-verification.md) and [v1.0.2-hosted-demo.mp4](v1.0.2-hosted-demo.mp4); per Step 14F instructions, no new screenshots or videos were created for `v1.0.3`.)*

## Historical Deployed Releases (Preserved)

- **`v1.0.2` (`5ad422bfa6023df44a47f68d1e15e9ad55b1c269`):** Step 14C/14D deployment (`57` files, `1,335,526` bytes).
- **`v1.0.0` (`b80af0714ffcc78a208a36309c00e6b646abfe7b`):** Initial live launch (`56` files, `1,229,290` bytes).

## Remaining Assignment Items
- Physical mobile/tablet hardware & physical `144 Hz` monitor observation, independent external user test (`docs/13-release-testing/independent-user-test-template.md`), and final PDF submission packaging (`01_Report.pdf`, `03_AI_Evidence.pdf`, reflection) proceed in Step 15.
