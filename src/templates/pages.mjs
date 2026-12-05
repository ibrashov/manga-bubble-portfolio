import { exampleProject, pages, routeUrl } from '../navigation/routes.mjs';
import { renderBubbleHub } from './bubble-hub.mjs';

export function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

export function renderPage({ locale, page, strings, content }) {
  const t = (key) => {
    if (!Object.hasOwn(strings, key)) {
      throw new Error(`Missing ${locale} translation: ${key}`);
    }
    return escapeHtml(strings[key]);
  };
  const url = (path) => routeUrl(locale, path);
  const title = page.id === exampleProject.id
    ? escapeHtml(content.projects[page.id])
    : t(`nav.${page.id}`);
  const navLinks = pages.map(({ id, path, bubbleKey }) =>
    `<li><a href="${url(path)}"${id === page.id ? ' aria-current="page"' : ''}>${t(bubbleKey ?? `nav.${id}`)}</a></li>`
  ).join('\n            ');
  const navigation = `<nav aria-label="${t('nav.main')}"><ul class="main-nav">${navLinks}</ul></nav>`;

  function pendingFields(fields) {
    return `<dl class="fields">
        ${fields.map(({ label, id }) => `<div${id ? ` data-content-id="${id}"` : ''}>
          <dt>${escapeHtml(label)}</dt><dd>${t('content.pending')}</dd>
        </div>`).join('\n        ')}
      </dl>`;
  }

  function pageBody() {
    switch (page.id) {
      case 'home':
        return renderBubbleHub({ content, t, url, escapeHtml });
      case 'projects':
        return `<ul class="project-list">
        ${Object.entries(content.projects).map(([id, name]) => `<li>
          <h2>${escapeHtml(name)}</h2>
          <p>${t('project.draft')}</p>
          ${id === exampleProject.id ? `<a href="${url(exampleProject.path)}">${t('project.open')}</a>` : ''}
        </li>`).join('\n        ')}
      </ul>`;
      case exampleProject.id:
        return `<p>${t('project.draft')}</p>
      <p><a href="${url('projects/')}">${t('project.back')}</a></p>
      ${pendingFields(content.projectFields.map((label) => ({ label })))}`;
      case 'privacy':
        return content.privacy.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('\n      ');
      default:
        return `${pendingFields(content.sections[page.id])}
      ${page.id === 'contact' ? `<p><a href="${url('privacy/')}">${t('nav.privacy')}</a></p>` : ''}`;
    }
  }

  return `<!doctype html>
<html lang="${locale}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex">
    <title>${title} | ${t('site.title')}</title>
    <link rel="stylesheet" href="/assets/site.css">
    ${page.id === 'home' ? '<link rel="stylesheet" href="/assets/bubble-preview.css">\n    <link rel="stylesheet" href="/assets/bubble-motion.css">\n    <script type="module" src="/assets/bubble-preview.mjs"></script>' : ''}
    <link rel="icon" href="data:,">
  </head>
  <body class="${page.id === 'home' ? 'home-page' : 'inner-page'}">
    <a class="skip-link" href="#main">${t('nav.skip')}</a>
    <header class="site-header">
      <div class="container">
        <a class="site-title" href="${url('')}">
          <svg class="title-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M5 8 22 5l-2 20-15 2V8Z" stroke="currentColor" stroke-width="1.5"/>
            <path d="M14 9c.8 4.8 2.1 6 7 7-4.9.9-6.2 2.2-7 7-.9-4.8-2.2-6.1-7-7 4.8-1 6.1-2.2 7-7Z" fill="currentColor"/>
            <path d="m24 10 3-2m-3 15 3 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <span>${t('site.title')}</span>
        </a>
        <div class="wide-navigation">${navigation}</div>
        <div class="header-tools">
          <span class="locale-badge" title="${t('locale.pending')}">
            <span class="visually-hidden">${t('locale.current')}</span><span aria-hidden="true">${locale.toUpperCase()}</span>
          </span>
          <details class="section-menu">
            <summary>
              <span>${t('nav.menu')}</span>
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </summary>
            ${navigation}
          </details>
        </div>
      </div>
    </header>
     <main class="${page.id === 'home' ? 'manga-scene' : 'container'}" id="main" tabindex="-1">
       <h1${page.id === 'home' ? ' class="visually-hidden"' : ''}>${page.id === 'home' ? t('site.title') : title}</h1>
      ${pageBody()}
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
