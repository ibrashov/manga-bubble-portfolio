# Step 06B verification

Executed on 2026-12-04 against the local static production build in Microsoft Edge 158.0.4370.45. Mobile dimensions were emulated.

| Check | Actual result |
| --- | --- |
| `node --check` on the three edited Node modules and `npm.cmd run build` | Passed. Build contains 12 HTML documents, one stylesheet and two WebPs totaling **734,487 bytes** uncompressed. |
| HTTP routes and internal links | All 12 routes and their internal links resolved. The unknown route returned 404. |
| Navigation | Activated all eight bubble links and Home links. Conventional Projects navigation showed six entries. The representative detail opened, reloaded and returned to Projects. |
| Keyboard | Tab reached the skip link, main navigation and profile bubble, each with a visible 3 px outline. |
| Responsive layout | All 11 English pages passed at five widths, for 55 overflow checks. All eight bubble targets were separated, at least 44 × 44 CSS px and had label bounds inset by at least 4 CSS px at each viewport. |
| Background images | The requested WebP variant matched the viewport and both variants loaded with HTTP 200. |
| Browser errors | The first run exposed an automatic favicon 404. After suppressing that unused request, the full rerun recorded zero console errors or exceptions and zero failed browser requests. |
| Git and original asset | `git diff --check` passed. The original PNG matched its initial SHA-256. |

## Actual browser captures

The filenames identify the viewport dimensions. The captures include the full page, so image height may exceed viewport height.

- [1920 × 1080 desktop](screenshots/home-1920x1080.png)
- [1440 × 900 desktop](screenshots/home-1440x900.png)
- [768 × 1024 tablet](screenshots/home-768x1024.png)
- [375 × 812 mobile](screenshots/home-375x812.png)
- [320 × 640 mobile](screenshots/home-320x640.png)

Preview at [localhost](http://127.0.0.1:4187/en/). To reproduce, run `npm.cmd run build` and then `python -m http.server 4187 --bind 127.0.0.1 --directory dist`. File size is recorded as artifact size. Loading performance, deployment and a cross-browser audit remain unverified.

## Finalization review

Repeated the Node syntax, production build, local HTTP and Edge regression checks. All checks passed again, including 55 page-width checks, both WebP requests and zero console errors or failed browser requests. The previous five screenshot files were preserved. Verified the original prompt against the attachment and recorded the dimensions and SHA-256 of all three image files. The content review found no private information added to the application. Both experiment refs still point to their preserved commits.
