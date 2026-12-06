# Step 11 · Route inventory

The static build emits 16 pages per locale, 48 localized HTML pages, and the root entry, for **49 HTML documents**. Every row below expands once under each of `/en/`, `/ru/` and `/kk/`. Each directory contains an `index.html`.

| Stable ID | Path relative to locale root |
| --- | --- |
| home | Locale root |
| about | `about/` |
| projects | `projects/` |
| skills | `skills/` |
| education | `education/` |
| achievements | `achievements/` |
| activities | `activities/` |
| future | `future/` |
| contact | `contact/` |
| privacy | `privacy/` |
| PRJ-01 | `projects/ai-clip-finder/` |
| PRJ-02 | `projects/study-materials-exchange/` |
| PRJ-03 | `projects/smart-campus-booking-system/` |
| PRJ-04 | `projects/ocr-project/` |
| PRJ-05 | `projects/cnn-vs-mlp/` |
| PRJ-06 | `projects/rnn-and-lstm/` |

The preview root, `/`, serves the English entry page and redirects to `/en/`. The ten shared assets are four JavaScript modules, four CSS files and two campus WebP images. Root-relative asset and page paths suit a site served from the web root. `scripts/preview.py` serves the production directory, sends `Cache-Control: no-store` and uses standard HTTP 404 handling for unknown paths. Hosted directory indexes, errors and HTTPS require deployment-stage verification.
