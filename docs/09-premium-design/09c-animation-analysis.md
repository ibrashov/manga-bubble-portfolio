# Step 09C animation analysis

The baseline is the accepted Step 09B design. The reference checkpoint is a fresh build of `v0.5.1-physics-stable`. Codex used the same headless Edge instance, 1440 × 900 viewport and pointer sequence across builds. The sequence sampled idle floating, opening Projects, switching directly to Skills, closing and mouse dragging. Three runs per build collected browser `requestAnimationFrame` intervals and Chrome DevTools Protocol layout and style counters. These are local callback measurements.

| Phase | Checkpoint median / p95 | Step 09B median / p95 | Step 09C median / p95 |
| --- | --- | --- | --- |
| Idle | 16.7 / 33.4–33.5 ms | 16.7 / 16.7–16.8 ms | 16.7 / 16.7–16.8 ms |
| Open Projects | 16.7–16.8 / 33.4 ms | 33.4 / 66.6–83.3 ms | 16.7 / 16.8–49.9 ms |
| Switch to Skills | 16.7 / 33.4 ms | 33.3–50.0 / 50.1–66.7 ms | 16.7 / 33.3–33.4 ms |
| Collapse | 16.7 / 33.3–33.4 ms | 16.7 / 16.7–16.8 ms | 16.7 / 16.7–16.8 ms |
| Drag | 16.7 / 33.4 ms | 16.7 / 16.7–16.8 ms | 16.7 / 16.7 ms |

Step 09B's expansion and switch spikes were distinct from its smooth idle samples. Entering an expanded state dropped the translation promotion that had been tied to floating or drag eligibility. At the same time the browser laid out preview text against a panel whose diameter changed frame by frame. The visual surface still changes diameter in Step 09C so it matches the pinned collision body. Translating items stay promoted through the transition, and the text retains its target width until the panel settles. The browser recorded more rendered expansion samples per run while the combined layout time for the window fell from 10.2–24.9 ms to 7.3–7.9 ms.

Preview content now starts its reveal at 155 ms on the same clock as the expanding geometry. This keeps the content in step with a slow or suspended animation. The accepted 540 ms expansion and 420 ms collapse timings remain in place. In-place geometry, the artwork, the iridescent treatments, category colors, typography, Profile emblem and preview list are preserved. [Accepted Home](screenshots/09c/before/accepted-home.png) · [Step 09C Home](screenshots/09c/after/accepted-home.png) · [Accepted Projects](screenshots/09c/before/accepted-projects.png) · [Step 09C Projects](screenshots/09c/after/accepted-projects.png)

## Trace sample

A separate Chrome DevTools trace measured one pointer sequence per build using the same viewport. Raster work fell from 261 to 229 recorded tasks for expansion, from 236 to 75 for switching and from 79 to 53 for collapse. Expansion produced 43 compositor commits compared with 18 on Step 09B. Traced layout time for expansion was 8.98 ms before and 10.01 ms after while the number of layouts rose from 20 to 38. The increased number of rendered updates and reduced raster workload point to rendering costs as a factor alongside layout. Trace event times aggregate across threads and are separate from the untraced callback intervals.

Shorter callback intervals do not by themselves establish a hardware frame rate. One optimized expansion run still registered a 49.9 ms p95 and the direct switch retained occasional longer intervals.
