# Step 14C Architecture Diagrams & Verified Metrics

## Interactive workflow diagrams (`PRJ-01` – `PRJ-05`)

Every diagram uses existing owner-approved stage definitions from `src/content/{en,ru,kk}.json` rendered as semantic ordered lists (`<ol class="diagram-steps" role="list">`) with `<button type="button" class="diagram-node">` elements containing visible index numbers (`01`..`0N`) and localized stage labels:

1. **AI Video Production Pipeline (`PRJ-01`, 7 stages):** `Pre-production` -> `Multi-Agent Studio` -> `Model Routing` -> `AI Video Generation` -> `Deterministic Post-production` -> `Quality Control` -> `Film Output`.
2. **AI Clip Finder (`PRJ-02`, 5 stages):** `VOD Chat & Audio` -> `Statistical & Experimental Ranking` -> `Blind Human Review` -> `Approved Shorts Editing` -> `SRT Correction & QA` (high-level public non-sensitive summary only).
3. **DeepLearning (`PRJ-03`, 6 topics):** `Derivatives & NumPy` -> `Perceptrons & Backprop` -> `Optimization & Losses` -> `MLPs & CNNs` -> `Transfer Learning & OCR` -> `RNNs & LSTMs` (non-chronological topic progression).
4. **Free AI (`PRJ-04`, dual lane, 6 stages):** Separate read-only chat lane (`VS Code Panel` -> `Local Gateway` -> `AI Providers (Cloud / Ollama)`) and authorized agent lane (`VS Code Panel` -> `Explicit Agent Mode` -> `Workspace Files`).
5. **UneBil (`PRJ-05`, 5 stages):** `Flutter Mobile App` -> `Node.js AI Proxy` -> `AI Provider` -> `Local Cache & Deduplication` -> `Scheduled Notifications`.

### Interactive & graceful degradation behavior
- **When IntersectionObserver triggers:** Automatically runs a single `260ms`-per-step walkthrough across the nodes (`is-passed-stage` -> `is-active-stage`) and updates the localized `Stage X/N: <Name>` readout.
- **Direct interaction & Replay:** Clicking/tapping or activating any stage button with keyboard highlights that stage and cancels any running playback timer; clicking `↻ Replay workflow` restarts the sequence and cleanly stops if `document.hidden` switches to `true`.
- **No-JS & Reduced Motion:** `.diagram-controls` stays `hidden` in static HTML (unhidden solely by `page-motion.mjs`), keeping the static semantic node-and-arrow workflow clean and fully legible without dead controls; under `prefers-reduced-motion: reduce`, playback skips immediately to the final overview state.

## Scoped verified results panel (`PRJ-01` only)

Only `PRJ-01` publishes verified quantitative before/after audit measurements in `src/content/{en,ru,kk}.json` (`fields.results`):
- **Veo-to-Omni brightness delta:** Before `(+28.9)` -> After `(+4.2)` proportional `scaleX` bar reveal (`1.0` -> `0.145`).
- **Saturation variance:** Before `(8.5)` -> After `(1.1)` proportional `scaleX` bar reveal (`1.0` -> `0.129`).
- **Master loudness & format targets:** `-14.03 LUFS · Rec.709 · 1080p Full HD` card.
- **Source disclaimer:** Renders `t('metrics.note')` verbatim below the cards, stating these numbers are repository audit logs rather than independently reproduced benchmarks. `PRJ-02`–`PRJ-05` do not invent or display synthetic numbers.
