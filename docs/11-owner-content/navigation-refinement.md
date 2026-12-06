# Navigation refinement — Header Home removal (Step 11B)

In Step 11B, the owner requested removing the redundant `Home` (`Главная`, `Басты бет`) navigation link from the global header because the `Manga Bubble Portfolio` wordmark already returns to the localized homepage.

## Implemented changes

- **`src/templates/pages.mjs`:**
  - Filtered `pages` for the header navigation (`pages.filter(({ id }) => id !== 'home')`), removing the `Home` / `Главная` / `Басты бет` menu item from both `.wide-navigation` (desktop) and `.section-menu` (compact/mobile disclosure menu) across all 45 localized pages.
  - Preserved `<a class="site-title" href="${url('')}" aria-label="${t('site.homeLink')}"${isHome ? ' aria-current="page"' : ''}>` as a standard anchor link to `/en/`, `/ru/`, and `/kk/` with localized accessible labels (`Manga Bubble Portfolio — Home`, `Manga Bubble Portfolio — На главную`, `Manga Bubble Portfolio — Басты бетке`).
- **Preserved internal navigation:**
  - Kept the localized `Home` link in internal-page breadcrumbs (`src/templates/internal-pages.mjs`) and the bottom `Back to Home` (`На главную`, `Басты бетке қайту`) link.
  - Kept the nine remaining header menu items (`About Me`, `Projects`, `Skills`, `Education`, `Achievements`, `Activities`, `Future Plans`, `Contact`, `Privacy`) and the compact plum masthead styling without empty slots or leftover spacing.
- **Verification:**
  - `tests/localization.test.mjs` asserts that `.main-nav` contains exactly `9` items and contains no `href` to the locale root on any of the 45 localized pages, while `.site-title` points to the locale root with the localized accessible label.
  - `tests/support/browser.mjs` and `capture-step11b.mjs` verify clicking `.site-title` from internal and project pages returns to the localized homepage and immediately restores autonomous bubble floating and pointer dragging, both with JS enabled and with JS disabled.
