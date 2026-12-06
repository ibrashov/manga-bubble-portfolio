# Step 14C Page Animation Inventory

Every internal route retains identical factual owner-approved content across `en`, `ru`, and `kk`. Chapter labels (`01`–`09`, `02.1`–`02.5`) use localized `chapter.label` strings.

| Page / Route | Initial State Weaknesses (Before) | Step 14C Animations & Interactions (After) | Safety / Tone Boundaries |
| --- | --- | --- | --- |
| **Shared Hero Header** (`all internal pages`) | Static panel, static underline, no chapter numbering | Chapter badge fade (`40ms`) -> `<h1>` slide-up (`90ms`) -> brush underline `scaleX` stroke (`180ms`) -> intro (`160ms`) -> emblem scale-in (`200ms`); selective atmospheric sparkle/petal accents | Zero bounce on headings; `pointer-events: none` + `aria-hidden="true"` accents suspended on hidden tabs |
| **About Me** (`01`, `/about/`) | Plain definition list beside static profile card | Animated neutral manga profile emblem entry, chapter `01` header, sequential definition-row reveal | Preserves neutral SVG emblem (no photo) |
| **Projects Catalogue** (`02`, `/projects/`) | Flat list without interactive hover/touch feedback | Staggered `01`–`05` entry reveals, sliding left plum accent rail, shifting tabular numbers, directional `↗` shift, press scale | Preserves exact 5 projects (`01` & `02` featured) and private `PRJ-02` note |
| **Project Case Studies** (`02.1`–`02.5`, `/projects/*/`) | Static text sections and plain boxed step labels | One-shot scroll reveal across sidebar metadata, case body, materials, and interactive workflow diagrams; `PRJ-01` verified log bars | Only `PRJ-01` renders repository-logged PoC bars; zero fabricated scores on `PRJ-02`–`PRJ-05` |
| **Skills** (`03`, `/skills/`) | Uniform row table mixing practice and study visually | Sequential category reveals, subtle left-border hover wash, localized `Practical build` vs `Study & research` pills | Distinguishes practice vs independent study without fake percentages |
| **Education** (`04`, `/education/`) | Static left vertical rail and diamond bullets | Non-chronological progressive path reveals with scaling diamond nodes on hover/focus | Preserves KBTU, Information Systems, 178 Lyceum, University School SITE; no invented dates |
| **Achievements** (`05`, `/achievements/`) | Static statement box | Calm heading and single-panel reveal only | Zero fake awards or celebratory confetti respecting owner privacy |
| **Activities** (`06`, `/activities/`) | Text-only rows | Category SVG stroke glyphs (`ai_exploration`, `CNT-11`, `extensions`, `ml_dl`, `CNT-12`) with hover/press micro-rotation + sequential reveals | Confirmed interests only; decorations non-interactive |
| **Future Plans** (`07`, `/future/`) | Undifferentiated list on plain connector line | Milestone `01`–`04 · Planned direction` badges along animated diamond roadmap rail | Framed strictly as goals (no deadlines or completion percentages) |
| **Contact** (`08`, `/contact/`) | Unstyled URL text rows | Vector GitHub/LinkedIn icons + animated external link arrows (`↗`) + tactile 44px focus/press states | Approved GitHub/LinkedIn links only; zero artificial outbound delay |
| **Privacy** (`09`, `/privacy/`) | Plain panel | Restrained fast heading (`280ms`) and content reveal; zero decorative sparkle/petal elements | Maximizes reading clarity |
