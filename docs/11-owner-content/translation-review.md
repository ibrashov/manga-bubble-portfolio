# Trilingual translation review (Step 11B)

All UI strings (`src/localization/{en,ru,kk}.json`) and portfolio content (`src/content/{en,ru,kk}.json`) were updated across English (`en`), Russian (`ru`), and Kazakh (`kk`) for the 45 localized HTML pages (`15` pages per language).

## Automated & structural checks

- **Build-time key validation (`scripts/build.mjs`):** Confirmed identical JSON key trees and non-empty UTF-8 strings across `en`, `ru`, and `kk`, with zero replacement characters (`\uFFFD`).
- **Fallback detection (`tests/localization.test.mjs`):** Verified that every translatable UI string, heading, meta description, preview item, case-study field, architecture diagram label, and accessibility label differs from English unless explicitly marked as language-independent (`Manga Bubble Portfolio`, `Ibrashov Anuar`, established project names `AI Video Production Pipeline`, `AI Clip Finder`, `DeepLearning`, `UneBil`, repository URLs, brand names `GitHub`/`LinkedIn`, and pure library/language lists).
- **Authoritative naming & terminology:**
  - `Ibrashov Anuar` preserved in exact Latin-script spelling in all three languages.
  - Professional headline localized as `Information Systems Student | Aspiring AI Engineer` (EN), `Студент специальности «Информационные системы» | Будущий AI-инженер` (RU), and `«Ақпараттық жүйелер» мамандығының студенті | Болашақ AI инженері` (KK).
  - Achievements statement uses the exact owner-approved English, Russian, and Kazakh wording.
  - Kazakh Cyrillic characters (`Қ`, `Ғ`, `Ө`, `Ү`, `Ұ`, `І`, `Ә`, `Ң`, `Һ`) verified in UTF-8 output and rendered screenshots (`kk-home-desktop.png`, `kk-home-mobile-375.png`).
  - Equivalent route language switching verified between `/en/`, `/ru/`, and `/kk/` on Home, Privacy, Projects, and individual project detail pages.
