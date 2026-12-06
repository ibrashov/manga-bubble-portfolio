# Release test plan

## Scope

Test the existing accepted homepage, six case studies, all locale equivalents, responsive interaction, accessibility, security and the static-hosting package. Use the working-tree candidate in a clean disposable directory and the local no-cache preview at [localhost](http://127.0.0.1:4216/). Existing tests retain their assertions.

## Local commands

Run `npm.cmd run build` and `python scripts/preview.py`. Run `node --check` on modified JavaScript modules and `git diff --check`. Then execute:

```powershell
node --test --test-isolation=none tests/bubble-simulation.test.mjs tests/localization.test.mjs
node --test --test-isolation=none tests/browser-08b.test.mjs tests/browser-08c.test.mjs tests/browser-08d.test.mjs tests/browser-09a.test.mjs tests/browser-09c.test.mjs
node --test --test-isolation=none tests/browser-localization.test.mjs tests/browser-release.test.mjs
```

The browser helper defaults to Edge. Set `EDGE_PATH` to the installed Chrome executable and `TEST_CHROME_ZOOM=1` to include native Chrome zoom. Set `TEST_AXE_SCRIPT` to a local axe-core script for optional axe scans. Set `TEST_RELEASE_REPORT` to a JSON destination and `TEST_RELEASE_EVIDENCE` to a screenshot directory. Tools used only by the audit stay outside the production artifact.

## Release gates

- Validate 49 page responses, 10 assets, exact case and no unexpected files or symlinks. Compare clean builds by SHA-256. Verify negative/error paths and safe external-link policy.
- Run the 13-size homepage matrix in all three languages and the eight-size internal matrix. Check native keyboard, reduced motion, storage, touch emulation, real browser zoom and fallback links.
- Record timings and console/request failures without extrapolating to hosted results. Use the [browser matrix](browser-matrix.md) and [performance report](performance-report.md).
- Run the [independent protocol](independent-user-test-template.md) with a genuine participant. In the authorized deployment stage repeat the hosted [deployment checklist](../14-deployment/deployment-guide.md). Record unexecuted cases as NOT RUN.
