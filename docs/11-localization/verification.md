# Step 11 · Localization and physics verification

The production preview runs at [English](http://127.0.0.1:4216/en/), [Russian](http://127.0.0.1:4216/ru/) and [Kazakh](http://127.0.0.1:4216/kk/). Checks used Node 24.13.1, Python 3.14.3 and Edge 158.0.4370.61 on Windows.

| Check | Observed result |
| --- | --- |
| Static build and HTTP | 49 HTML documents, 10 shared assets. All 59 responses match the generated files and send `Cache-Control: no-store`. An unknown localized URL returns HTTP 404 locally. |
| Localization and routes | Both automated tests passed. Dictionary and structured content keys align and required strings are populated. Only the two invariant names match their English strings exactly. All language links and metadata point to equivalent pages. |
| Responsive layout | 360 internal-page viewport combinations and 39 homepage combinations passed for overflow, heading count and masthead clipping. Collapsed bubble labels fit in the 13-size homepage matrix. |
| Short and narrow previews | All seven link actions and Close are reachable in the Projects preview at 18 language and size combinations. |
| Keyboard and script-free behavior | Focus-visible skip link reaches main. Enter opens the compact language menu, Tab moves through languages, and Privacy keeps its context. Native section and locale links reach a project with JavaScript disabled. |
| Fonts and contrast | Verified all nine required Kazakh uppercase letters, their lowercase forms and the Russian alphabet in the local Times New Roman and Segoe UI font files. Selected opaque foreground/background contrast pairs measured 15.08:1 for the masthead, 16.55:1 for body copy, 5.86:1 for pending fields, and 6.86:1 for hero copy. |
| Localized browser suite | Six tests passed, with zero browser console errors or failed network requests. All three physics paths verify eight bodies, first-load movement, immediate Profile drag, inertia, collision response, in-place expansion, ghost-free dismissal, direct switching, links, native Back/Forward, restored motion and reduced motion. |
| Simulation and design checks | All 12 simulation tests passed. Impeccable reported zero mechanical findings on the updated templates and styles. Production JavaScript passed syntax checks. |

## Existing physics suites

Step 08B, Step 08C, Step 08D and Step 09A passed. Three of the four Step 09C tests passed, including the ordinary-rate native navigation, frame-queue and keyboard-focused history checks. The combined Edge run passed seven of eight legacy tests.

The Step 09C synthetic 144 Hz test failed at the first drag after browser Forward on both the modified build and the saved original build at `8254342`. The baseline run opened the same original test against the pre-change English build. It measured 12.67 px against a threshold of more than 24 px. The final regression run measured 7.20 px in that scenario. This leaves that high-refresh history gesture unverified. The homepage interaction modules are byte-identical to the starting commit.

## Production size

| Artifact | Files | Bytes |
| --- | ---: | ---: |
| HTML | 49 | 392,763 |
| JavaScript | 4 | 45,867 |
| CSS | 4 | 28,820 |
| WebP images | 2 | 701,802 |
| Shared assets subtotal | 10 | 776,489 |
| Total production payload | 59 | 1,169,252 |

The desktop WebP is 489,940 bytes, and the mobile WebP is 211,862 bytes. Measurements are uncompressed file totals. They do not establish hosted transfer size or a Lighthouse score.

## Reproduce

Run `npm.cmd run build` and `python scripts/preview.py` in the repository root. With that server running:

```powershell
node --test --test-isolation=none tests/localization.test.mjs tests/bubble-simulation.test.mjs
node --test --test-isolation=none tests/browser-localization.test.mjs
node --test --test-isolation=none tests/browser-08b.test.mjs tests/browser-08c.test.mjs tests/browser-08d.test.mjs tests/browser-09a.test.mjs tests/browser-09c.test.mjs
```

Set `TEST_CAPTURE_SCREENSHOTS=1` in the shell environment to regenerate final screenshots. The existing test harness accepts optional `TEST_BASE_URL` and `EDGE_PATH` values. The 19-second walkthrough used 301 live Edge frames and follows the project link from an expanded bubble before switching to Kazakh and returning Home. FFmpeg decoded the 1280 × 720 H.264 file successfully. [Screenshots](screenshots/) · [Browser demonstration](localized-portfolio-demo.mp4)

## Remaining verification

The Edge browser checks used a desktop installation, responsive emulation, explicit keyboard input and actual navigation. The 320 CSS px layout exercises narrow reflow. Physical touchpad and 144 Hz hardware retesting, manual screen-reader review, browser zoom, full cross-browser testing, hosted InfinityFree checks and Lighthouse acceptance remain open. Owner content and language review remain pending.
