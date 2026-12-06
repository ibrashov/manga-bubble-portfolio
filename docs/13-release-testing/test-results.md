# Release test results

Executed December 6, 2026 on Windows, with Node 24.13.1 and Python 3.14.3. Preview served the production build at [127.0.0.1:4216](http://127.0.0.1:4216/).

| Executed check | Result |
| --- | --- |
| Production build and syntax validation | PASS · 49 HTML files and ten assets. All modified/new JavaScript files parsed |
| Deterministic simulation | PASS · 12/12 |
| Route and translation tests | PASS · 2/2. 59 exact responses, canonical case, relative dependencies, expected MIME, UTF-8, locale alternatives, neighbor links and local 404 |
| Edge legacy browser regressions | PASS · 8/8 across 08B, 08C, 08D, 09A and 09C, including the corrected 144 Hz probe |
| Edge localized browser suite | PASS · 6/6 |
| Edge release browser suite | PASS · 4/4, including axe-core |
| Chrome localized and release browser suites | PASS · 11/11, including Chrome's native 200% zoom and axe-core |
| Clean build and AC-11 walkthrough | PASS · 59 SHA-256 matches. One test title per locale propagated to Home preview, Projects, its detail and its neighbor. All 12 rendered checks correctly escaped angle brackets, ampersands and quotes. The working content files were untouched |
| Production privacy pattern scan and asset checks | PASS · zero matches for the searched signatures. Both generated image digests match provenance, with no EXIF/XMP metadata |
| Git whitespace check | PASS · `git diff --check` |
| Real independent user session, hosted verification, screen reader and actual 144 Hz hardware | NOT RUN · see readiness and browser matrix |

The final Edge run totaled **32/32**. The separate Chrome run totaled **11/11**. The translated homepage and internal layout matrices covered 39 and 360 combinations respectively per browser. The Projects preview reachability checks exercised 18 additional language/size combinations per browser. The release checks audited 24 browser states with axe-core per browser and observed zero violations in the selected rules. Incomplete contrast checks remain visible in the evidence.

The earlier high-refresh failure and initial synthetic touch fixture issue are preserved in the [defect register](defect-register.md), with causes and successful retests. Independent observations and hosting checks remain explicitly separate from the local tests.

[Edge run log](evidence/edge-test-run.txt) · [Chrome run log](evidence/chrome-test-run.txt) · [Edge audit data](evidence/edge-audit.json) · [Chrome audit data](evidence/chrome-audit.json) · [Artifact hashes](evidence/artifact-sha256.json) · [Measured performance](performance-report.md)
