import { defaultLocale, localeLabels, supportedLocales } from '../localization/locales.mjs';
import { pages, routeUrl } from '../navigation/routes.mjs';
import { renderBubbleHub } from './bubble-hub.mjs';
import { renderInternalPage } from './internal-pages.mjs';

export function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function renderLanguageSelector(locale, path, t) {
  const current = localeLabels[locale];
  const links = supportedLocales.map((language) => {
    const label = localeLabels[language];
    return `<li><a href="${routeUrl(language, path)}" lang="${language}" hreflang="${language}"${language === locale ? ' aria-current="page"' : ''}>${label.name}</a></li>`;
  }).join('');
  return `<details class="locale-menu" name="masthead">
    <summary>
      <span class="visually-hidden">${t('locale.menu')}</span>
      <span class="locale-code">${current.code}</span>
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </summary>
    <nav aria-label="${t('locale.menu')}"><ul>${links}</ul></nav>
  </details>`;
}

export function renderPage({ locale, page, strings, content }) {
  const t = (key) => {
    if (!Object.hasOwn(strings, key) || typeof strings[key] !== 'string' || !strings[key].trim()) {
      throw new Error(`Missing ${locale} translation: ${key}`);
    }
    return escapeHtml(strings[key]);
  };
  const url = (path) => routeUrl(locale, path);
  const isHome = page.id === 'home';
  const project = content.projects[page.id];
  const title = isHome ? t('site.title') : project ? escapeHtml(project.title) : t(`nav.${page.id}`);
  const description = isHome ? t('home.description') : escapeHtml(project?.overview ?? content.sections[page.id].intro);
  const headerPages = pages.filter(({ id }) => id !== 'home');
  const navLinks = headerPages.map(({ id, path, bubbleKey }) =>
    `<li><a href="${url(path)}"${id === page.id ? ' aria-current="page"' : ''}>${t(bubbleKey ?? `nav.${id}`)}</a></li>`
  ).join('\n            ');
  const navigation = `<nav aria-label="${t('nav.main')}"><ul class="main-nav">${navLinks}</ul></nav>`;
  const alternateLinks = [...supportedLocales, 'x-default'].map((language) =>
    `<link rel="alternate" hreflang="${language}" href="${routeUrl(language === 'x-default' ? defaultLocale : language, page.path)}">`
  ).join('\n    ');
  const pageBody = isHome
    ? `<h1 class="visually-hidden">${title}</h1>` + renderBubbleHub({ content, t, url, escapeHtml })
    : renderInternalPage({ page, project, title, description, content, t, url, escapeHtml });

  return `<!doctype html>
<html lang="${locale}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex">
    <meta name="description" content="${description}">
    <title>${isHome ? title : `${title} | ${t('site.title')}`}</title>
    ${alternateLinks}
    <link rel="stylesheet" href="/assets/site.css?v=1.0.3">
    ${isHome ? '<link rel="stylesheet" href="/assets/bubble-preview.css?v=1.0.3">\n    <link rel="stylesheet" href="/assets/bubble-motion.css?v=1.0.3">\n    <script type="module" src="/assets/bubble-preview.mjs?v=1.0.3"></script>' : '<link rel="stylesheet" href="/assets/internal-pages.css?v=1.0.3">\n    <script type="module" src="/assets/page-motion.mjs?v=1.0.3"></script>'}
    <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=1.0.3">
    <link rel="icon" href="/favicon.ico?v=1.0.3" sizes="any">
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=1.0.3">
  </head>
  <body class="${isHome ? 'home-page' : 'inner-page'}">
    <a class="skip-link" href="#main">${t('nav.skip')}</a>
    <header class="site-header">
      <div class="container">
        <a class="site-title" href="${url('')}" aria-label="${t('site.homeLink')}"${isHome ? ' aria-current="page"' : ''}>
          <svg class="title-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M5 8 22 5l-2 20-15 2V8Z" stroke="currentColor" stroke-width="1.5"/>
            <path d="M14 9c.8 4.8 2.1 6 7 7-4.9.9-6.2 2.2-7 7-.9-4.8-2.2-6.1-7-7 4.8-1 6.1-2.2 7-7Z" fill="currentColor"/>
            <path d="m24 10 3-2m-3 15 3 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <span>${t('site.title')}</span>
        </a>
        <div class="wide-navigation">${navigation}</div>
        <div class="header-tools">
          ${renderLanguageSelector(locale, page.path, t)}
          <details class="section-menu" name="masthead">
            <summary>
              <span>${t('nav.menu')}</span>
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </summary>
            ${navigation}
          </details>
        </div>
      </div>
    </header>
    <main class="${isHome ? 'manga-scene' : 'container editorial-page'}" id="main" tabindex="-1">
      ${pageBody}
    </main>
    <footer class="site-footer">
      <div class="container">
        <span class="footer-brand">${t('site.title')}</span>
        <a href="${url('privacy/')}">${t('nav.privacy')}</a>
      </div>
    </footer>
  </body>
</html>
`;
}
