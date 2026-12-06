# Project content inventory (Step 11B)

All five owner-approved projects are rendered in exact order in the homepage Projects bubble preview, `/projects/` catalogue, and individual localized case-study pages (`/en/`, `/ru/`, `/kk/`). Earlier AI-proposed candidates (`Study Materials Exchange`, `Smart Campus Booking System`, standalone `OCR Project`, `CNN vs MLP`, `RNN and LSTM`) were removed from the public site and clean `dist/` output.

| ID | Slug | Title (EN) | Emphasis | Visibility | Verified basis |
| --- | --- | --- | --- | --- | --- |
| `PRJ-01` | `projects/ai-video-production-pipeline/` | AI Video Production Pipeline | Featured | Public (`https://github.com/ibrashov/video-maker`) | `README.md`, `PROGRESS.md`, `MODEL_ROUTING_RULES.md`, `QUALITY_CONTROL.md`, `.agents/skills/` (8 skills), `VIDEO_PROMPT_TEMPLATE.md`, `SHOT_LIST.csv`, Python/Pillow/FFmpeg scripts |
| `PRJ-02` | `projects/ai-clip-finder/` | AI Clip Finder | Featured | Private (`[private repository address omitted]`, no public repo link) | `README.md`, `PRODUCTION_WORKFLOW.md`, `pyproject.toml`, `requirements*.txt` |
| `PRJ-03` | `projects/deep-learning/` | DeepLearning | Standard | Public (`https://github.com/ibrashov/DeepLearning`) | `hw1`–`hw6`, `hw9`, `hw10`, `pr*`, `sis1`–`sis3` Python scripts, `_notes.md`, and `.ipynb` notebooks |
| `PRJ-04` | `projects/free-ai/` | Free AI — VS Code Chat Extension | Standard | Public (`https://github.com/ibrashov/Free-Ai`) | `README.md`, `extension/package.json`, `extension/extension.js`, `docs/SEPARATE_CLAUDE_AND_FREE_AI.md`, `scripts/*.ps1`, `extension/*.test.js` |
| `PRJ-05` | `projects/unebil/` | UneBil | Standard | Public (`https://github.com/ibrashov/UneBil`) | `README.md`, `pubspec.yaml`, `backend/package.json`, `backend/src/app.js`, `lib/services/storage_service.dart`, Android/iOS configs |

## Factual boundaries enforced

- **PRJ-01:** Distinguishes repository-reported PoC Scene 4 / V2.1 remaster metrics (`+28.9` to `+4.2` Veo-to-Omni brightness jump, `8.5` to `1.1` saturation variance, `bt709`, `-14.03 LUFS`) from full-film `1080p` / `-14 LUFS` output targets. Does not imply BCC employment or endorsement.
- **PRJ-02:** Distinguishes initial transparent statistical chat heuristics (median/MAD spike detection, 7-signal scoring — explicitly not a trained deep-learning humor detector) from later optional audio/speech analysis, experimental auxiliary ML rankers, and blind human review + Shorts editing. Omits unverified accuracy, dataset sizes, and automatic publishing claims.
- **PRJ-03:** Presented as a learning and experimentation portfolio without invented dates, grades, or training benchmarks.
- **PRJ-04:** Presented as a local VS Code tool that isolates read-only chat providers from explicit workspace-editing agents; does not claim to replace Claude Code or Codex or guarantee free provider uptime.
- **PRJ-05:** Notes the README-documented Render URL (`https://unebil.onrender.com`) without claiming verified live uptime, App Store/Google Play publication, or physical iPhone verification.
