# Route inventory (Updated for Step 11B)

The clean static build emits **15 pages per locale**, **45 localized HTML pages**, and **1 root entry**, for **46 HTML documents**. Every row below expands once under `/en/`, `/ru/`, and `/kk/`. Each directory contains an `index.html`.

| Stable ID | Path relative to locale root |
| --- | --- |
| `home` | Locale root |
| `about` | `about/` |
| `projects` | `projects/` |
| `skills` | `skills/` |
| `education` | `education/` |
| `achievements` | `achievements/` |
| `activities` | `activities/` |
| `future` | `future/` |
| `contact` | `contact/` |
| `privacy` | `privacy/` |
| `PRJ-01` | `projects/ai-video-production-pipeline/` |
| `PRJ-02` | `projects/ai-clip-finder/` |
| `PRJ-03` | `projects/deep-learning/` |
| `PRJ-04` | `projects/free-ai/` |
| `PRJ-05` | `projects/unebil/` |

The preview root `/` redirects to `/en/`. The ten shared assets are four JavaScript modules, four CSS files, and two campus WebP images. Obsolete candidate project routes from Steps 10–11 (`study-materials-exchange`, `smart-campus-booking-system`, `ocr-project`, `cnn-vs-mlp`, `rnn-and-lstm`) are removed on every clean build via `rm(output, { recursive: true, force: true })` in `scripts/build.mjs`. `scripts/preview.py` serves `dist/` with `Cache-Control: no-store` and HTTP 404 for unknown paths.
