# Step 08 verification

Executed on 2026-12-04 with Node.js 24.13.1, Python 3.14.3 and headless Edge 158.0.4370.45. Codex (GPT-6) implemented and checked the stage using the saved owner prompt. The test setup used the DevTools protocol on loopback. Mobile dimensions and touch input were emulated.

| Check | Expected and observed |
| --- | --- |
| Syntax and build | Module syntax checks and `npm.cmd run build` passed. The build contains 12 HTML documents and nine static assets. |
| Deterministic physics | `node --test --test-isolation=none tests/bubble-simulation.test.mjs` passed 11 tests. They cover eight valid initial bodies, category contacts, bidirectional Profile contacts and momentum, mass, coincident centers, release and return, finite values, walls, frame/velocity caps, resize and suspension. Idle stability was exercised for 30 simulated seconds. |
| Step 07 regression | All 12 routes and internal links resolved, the missing route returned 404, and project detail reload passed. All 40 preview/viewport combinations and 55 page/viewport width checks passed. Enter, Space, Tab exit, Escape, focus return, rapid switching, reduced motion and ordinary links with JavaScript disabled passed. |
| Real pointer motion | All eight bodies moved autonomously and passed native mouse drags. The Profile moved 186.4 CSS px in the recorded gesture and displaced Projects. The opposite gesture displaced Profile. Release moved the body briefly and it returned within the measured 20 px anchor tolerance. Circle bounds, label fit and separation were checked. |
| Capture and selection | Drag release kept the preview closed. A fresh click immediately after dragging opened Profile and Projects, and pointer Close resumed movement. Verified the pointer-cancel handler by dispatching a cancel on the captured button. |
| Pause and focus | Pause held positions, and resume restarted movement. Keyboard focus held the scene still, Enter opened a preview and Escape restored focus. Reduced motion made the scene static. Simulated the hidden flag and visibility event and observed frozen positions until restoration. |
| Responsive behavior | 1920 × 1080 and 1440 × 900 ran full physics. 768 × 1024, 375 × 812 and 320 × 640 used static composition with working previews. Resize switched layouts. Injected a touch swipe and verified page scroll on the 375 px viewport. |
| Errors and scope | The completed browser runs recorded zero exceptions, console errors or failed requests. `git diff --check` passed. The approved art and historical experiment evidence were preserved. |

## Discovered defects and corrections

- The first integrated regression exposed an undefined trigger collection at the adapter entry point. The attachment point now passes the actual enhanced buttons.
- A viewport resize could cancel an active drag. Desktop rebasing keeps offsets and velocities, and a deterministic resize test covers that path.
- Native selection could steal pointer capture while starting a drag on bubble text. The eligible pointer press now prevents the competing native gesture, and the active desktop buttons suppress text selection. The rerun verified dragging, fresh clicks, and touch scrolling.

## Runtime measurements

The uncompressed build totaled **764,525 bytes**. Four JavaScript modules totaled **15,734 bytes**, and three stylesheets totaled **14,094 bytes**. Runtime dependency count was **0**. The proof recording and screenshots are outside the build.

At 1440 × 900 with idle physics running, a 7.02-second headless Edge sample observed 367 requestAnimationFrame intervals. Their mean was 19.12 ms, p95 was 33.30 ms and maximum was 50.10 ms, about 52.3 observed callbacks/s. The sample includes slower frames. It measures local callback cadence. Lighthouse, physical-device performance, background-tab throttling on a physical browser and a wider browser/device matrix remain unverified.

## Actual browser evidence

| State | Capture |
| --- | --- |
| Desktop floating | [Initial composition](screenshots/01-desktop-floating.png) |
| Profile drag | [Profile displaced](screenshots/02-profile-displaced.png) |
| Projects drag | [Projects displaced](screenshots/03-projects-displaced.png) |
| Collision | [Profile pushes Projects](screenshots/04-profile-pushing-projects.png) |
| Return | [Profile returning](screenshots/05-profile-returning.png) |
| Projects preview | [Expanded Projects](screenshots/06-expanded-projects.png) |
| About Me preview | [Expanded Profile](screenshots/07-expanded-profile.png) |
| Motion paused | [Paused composition](screenshots/08-motion-paused.png) |
| Tablet | [768 × 1024 viewport](screenshots/09-tablet-static.png) |
| Mobile | [375 × 812 viewport](screenshots/10-mobile-static.png) |

[Actual browser demonstration](physics-demonstration.mp4) — 206 screencast frames from Edge, encoded as a 960 × 600, 11.8-second H.264 clip using the recorded timestamps. It shows floating, both drag directions, release and return, previews, and pause/resume.

## Reproduce

```powershell
npm.cmd run build
node --test --test-isolation=none tests/bubble-simulation.test.mjs
python -m http.server 4210 --bind 127.0.0.1 --directory dist
```

Open [Home](http://127.0.0.1:4210/en/), drag Profile into Projects and then Projects into Profile, release and watch both return. Click immediately after releasing to check the distinction between dragging and selecting. Tab into a trigger, press Enter, dismiss with Escape and toggle Pause/Resume. Repeat at the listed viewport sizes and emulate reduced motion and JavaScript-disabled navigation.

---

## Step 08B verification — In-place animated bubble expansion

Executed on 2026-12-04 by Antigravity with Node.js 24.13.1, Python 3.14.3, FFmpeg 9.0.2 and headless Microsoft Edge via the DevTools protocol against `http://127.0.0.1:4210/en/`. Previous Step 08 captures (`01-desktop-floating.png` through `10-mobile-static.png` and `physics-demonstration.mp4`) are preserved alongside the new Step 08B evidence.

### Automated and browser verification summary

| Check | Expected and observed |
| --- | --- |
| Syntax, build and whitespace | `node --check` on all scripts/modules, `npm.cmd run build` (12 HTML documents + 9 assets) and `git diff --check` passed. |
| Deterministic simulation (`tests/bubble-simulation.test.mjs`) | 12/12 tests passed, including Step 08 regression tests plus pinned in-place radius expansion from a displaced coordinate, zero-overlap neighbor push, zero-drift reading stability, and smooth collapse/anchor return. |
| Step 07 & 08B browser suite (`tests/browser-08b.test.mjs`) | Passed all 28 Step 08B checks and 40 responsive preview/viewport combinations (`1920 × 1080`, `1440 × 900`, `768 × 1024`, `375 × 812`, `320 × 640`). |
| In-place origin & displaced expansion | All 8 bubbles expand from their live coordinates; no duplicate collapsed trigger remains visible; physics body count stays strictly 8; hub never snaps to a left-side grid. Verified dragging `Projects` to lower-left (`x ≈ 290, y ≈ 560`), `Education` to center-left, and `Profile` (`about`) to right (`x ≈ 960`) and expanding each in place without teleportation. |
| Collision coupling & stability | Visible diameter matches `2 * body.radius`; neighboring bubbles move away smoothly without overlap and remain inside scene boundaries; expanded bubble speed is `0.00 px/s` with `< 0.2 px` drift during reading. |
| Interruption, resize & accessibility | Rapid mid-expansion switching (`about` -> `skills` -> `future` -> `contact`), viewport resize while expanded (`1440 × 900` -> `1920 × 1080`), `Escape` and `Close` dismissal, trigger focus restoration, zero nested interactive elements, `prefers-reduced-motion: reduce`, preview detail navigation (`/en/projects/ai-clip-finder/`), and JavaScript-disabled static links all passed with zero console or network errors. |

### Discovered defects and corrections during Step 08B

1. **Neighbor oscillation against anchor springs while a bubble was expanded**: During initial deterministic testing, neighbors pushed away by an enlarged bubble still felt strong pull toward covered anchors, leaving residual velocity (`~4.16 px/s`). Corrected by suspending anchor attraction (`spring = 0`), disabling contact restitution (`dampedContacts`), and applying `expandDamping = 14.5` whenever a body is pinned open so neighbors push aside once and come cleanly to rest.
2. **Close-button pointer click inadvertently triggering keyboard-focus pause**: Restoring `.focus()` to the collapsed `<button>` after clicking `×` matched `:focus-visible` in headless Chromium, setting `keyboardFocus = true` and freezing post-close anchor return. Corrected in `src/interaction/bubble-physics.mjs` by tracking pointer-down timestamps so pointer-originated focus restoration allows immediate autonomous anchor return while `Tab`/keyboard focus still pauses motion.
3. **Category bubble stalling directly behind the heavy Profile bubble on cross-scene return**: When `Projects` was dragged across to the lower-left (`x ≈ 260, y ≈ 620`), expanded, and closed, its straight-line spring vector back to `(1036, 325)` pointed nearly dead-center through `Profile` (`mass = 3`), causing slow radial equilibrium against `Profile`'s rim. Added a smooth tangential glide term around `Profile` when a returning category bubble's anchor lies across `Profile`, allowing `Projects` to curve naturally around `Profile` back to its anchor.
4. **Close button and heading visual spacing**: First screenshot pass showed the circular `×` button slightly close to the top of the italic preview heading. Increased spatial `.preview-content` top padding (`4.15rem` general, `3.95rem` Projects) and adjusted minimum expanded diameters (`385 px` category, `445 px` Projects) for balanced manga speech-bubble framing.

### Step 08B browser screenshots and demonstration recording

| State | Capture |
| --- | --- |
| Collapsed homepage (`1440 × 900`) | [08b-01-collapsed-home.png](screenshots/08b-01-collapsed-home.png) |
| Projects expanded in place from default position | [08b-02-projects-expanded-default.png](screenshots/08b-02-projects-expanded-default.png) |
| Projects expanded in place after dragging to lower-left | [08b-03-projects-expanded-displaced.png](screenshots/08b-03-projects-expanded-displaced.png) |
| Education expanded in place from its own position | [08b-04-education-expanded.png](screenshots/08b-04-education-expanded.png) |
| Profile expanded in place after dragging away from center | [08b-05-profile-expanded-displaced.png](screenshots/08b-05-profile-expanded-displaced.png) |
| Skills expanded in place (`1440 × 900`) | [08b-06-skills-expanded.png](screenshots/08b-06-skills-expanded.png) |
| Tablet Projects expanded in place (`768 × 1024`) | [08b-07-tablet-projects-expanded.png](screenshots/08b-07-tablet-projects-expanded.png) |
| Mobile Projects expanded in flow (`375 × 812`) | [08b-08-mobile-projects-expanded.png](screenshots/08b-08-mobile-projects-expanded.png) |

[Step 08B live browser demonstration](in-place-expansion-demo.mp4) — 491 Edge screencast frames encoded as a `960 × 600`, 13.6-second H.264 MP4 clip demonstrating autonomous floating, dragging `Projects` to the lower-left, clicking `Projects` to expand from that exact displaced position while pushing neighboring bubbles away, progressive preview reveal, closing `Projects` with smooth tangential return, expanding `Education` in place, and dragging and expanding the central `Profile` bubble.
