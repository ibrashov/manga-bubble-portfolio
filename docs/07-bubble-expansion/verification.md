# Step 07 verification

Executed on 2026-12-04 in Microsoft Edge 158.0.4370.45 against the local production build. Viewports below 768 CSS px used browser emulation.

| Check | Expected and observed result |
| --- | --- |
| Node syntax and production build | `node --check` passed on the build, page template, hub template and client module. `npm.cmd run build` generated 12 HTML pages and five assets, totaling 752,172 bytes uncompressed. |
| HTTP and direct navigation | All 12 static routes and internal links returned 200. An unknown route returned 404. Conventional Projects and Home links worked, and direct project detail reload kept the correct heading. |
| Preview selection | All eight sections opened with matching actions and only one expanded trigger. Repeated switching and reopening during collapse landed on the last selected section. |
| Keyboard | Native Enter and Space opened the preview. Tab reached the visible Close control, project link and section action, then advanced to the footer. Close and Escape restored trigger focus. |
| Projects | The preview displayed six candidates. AI Clip Finder opened the existing detail and returned to Projects. The remaining candidates were text rows. |
| JavaScript disabled | Emulation exposed eight ordinary links with the expected routes. A real browser mouse event followed About Me. |
| Responsive behavior | Checked 11 English routes at 1920, 1440, 768, 375 and 320 CSS px, for 55 page-width checks. All 40 preview and viewport combinations passed panel, row and label bounds checks, no horizontal overflow, nonoverlapping controls and minimum 44 × 44 CSS px interactive targets. |
| Motion | The normal panel transform transition was 380 ms. Reduced-motion emulation showed a 0 s duration and immediate Escape dismissal. |
| Browser errors | Zero uncaught exceptions, console errors or failed requests in the final run. |
| Git and evidence | `git diff --check` passed. The saved prompt matched the attachment. The approved image assets remained unchanged. |

The first visual pass tightened compact Achievements text and moved the highlight inside the rim. The second refined close-control clearance, tablet project rows and label fit at 320 px. The final browser run refreshed the evidence below. Full accessibility acceptance, physical-device testing and cross-browser rendering remain pending.

The finalization run repeated syntax validation, the production build, HTTP and Edge checks against the separate Step 06B parent commit. All eight previews again passed at all five viewport sizes, and the JavaScript-disabled navigation check passed. The eight original screenshot files were preserved.

## Reproduce

Run `npm.cmd run build`, then `python -m http.server 4195 --bind 127.0.0.1 --directory dist`. Open [Home](http://127.0.0.1:4195/en/). In DevTools, test all eight previews at the five viewport sizes, inspect expanded and focus states, and use the Rendering panel to emulate reduced motion. Disable JavaScript and reload to inspect the original links. The executed checks used the Edge DevTools protocol for keyboard input, route navigation, DOM geometry and full-page captures.

## Browser screenshots

| State | Capture |
| --- | --- |
| Desktop Home, collapsed | [1440 × 900](screenshots/desktop-collapsed-1440.png) |
| Desktop Projects | [1440 × 900](screenshots/desktop-projects-1440.png) |
| Desktop Skills | [1440 × 900](screenshots/desktop-skills-1440.png) |
| Desktop Profile | [1440 × 900](screenshots/desktop-about-1440.png) |
| Tablet Projects | [768 × 1024](screenshots/tablet-projects-768.png) |
| Mobile Home, collapsed | [375 × 812](screenshots/mobile-collapsed-375.png) |
| Mobile Projects | [375 × 812](screenshots/mobile-projects-375.png) |
| Existing project detail | [1440 × 900](screenshots/desktop-project-detail-1440.png) |

The dimensions identify the viewport for each full-page capture.
