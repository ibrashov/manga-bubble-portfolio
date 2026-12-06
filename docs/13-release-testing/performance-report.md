# Local performance report

The Steps 10–11 comparison artifact measured 1,169,252 bytes. Steps 12–13 extend tests and documentation. The clean build matched all 59 files by SHA-256 and measured the same 1,169,252 bytes.

| Type | Files | Bytes |
| --- | ---: | ---: |
| HTML | 49 | 392,763 |
| Browser JavaScript | 4 | 45,867 |
| CSS | 4 | 28,820 |
| WebP images | 2 | 701,802 |
| Shared asset subtotal | 10 | 776,489 |
| Total | 59 | 1,169,252 |

The desktop image is 489,940 bytes and the mobile image is 211,862 bytes. These are uncompressed filesystem totals. See [artifact checksums](evidence/artifact-sha256.json).

## Browser measurements

Each run used a 1440 × 900 headless viewport, local no-store responses and disabled browser cache. The tool cleared the browser cache before each homepage visit. Every measurement observed nine same-origin resources including its document and zero console errors or failed requests. The desktop LCP candidates come from browser PerformanceObserver. Lighthouse measurements, when available, use a separate mobile configuration.

| Browser and locale | Load event, ms | Desktop LCP candidate, ms | Idle median / p95 frame interval, ms | Expansion / collapse p95 frame interval, ms |
| --- | ---: | ---: | ---: | ---: |
| Edge EN | 125.7 | 240 | 16.7 / 16.7 | 16.8 / 16.7 |
| Edge RU | 62.0 | 156 | 16.7 / 16.8 | 16.8 / 16.7 |
| Edge KK | 75.4 | 224 | 16.7 / 16.7 | 16.8 / 16.7 |
| Chrome EN | 256.1 | 468 | 16.7 / 16.8 | 33.3 / 16.8 |
| Chrome RU | 92.4 | 288 | 16.7 / 16.7 | 33.3 / 33.3 |
| Chrome KK | 109.6 | 308 | 16.7 / 16.7 | 16.8 / 16.8 |

The Projects preview took **509–537 ms** from entering to open and **428–431 ms** from closing to hidden across the six measurements. These intervals describe the observed browser and transitions. Real hardware, load, refresh rate and hosted network performance remain distinct variables. [Edge timings](evidence/edge-audit.json) · [Chrome timings](evidence/chrome-audit.json)

## Mobile Lighthouse

The Lighthouse CLI was unavailable from the local cache and the shell's registry request was blocked. An isolated probe initialized Chrome's bundled Lighthouse panel, but report collection could not run in the available environment. The restricted shell could not start its browser debugging session, and Windows desktop input could not activate Chrome to complete the audit manually.

**NOT RUN** · the NFR-07 acceptance check requires three cold Lighthouse mobile runs under a consistent configuration and a median LCP at or below 2.5 s. The desktop browser samples above do not substitute for that acceptance check. Preserve the original reports with the final release evidence when the audit can be run.
