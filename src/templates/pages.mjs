import { exampleProject, pages, routeUrl } from '../navigation/routes.mjs';
import { sectionIcon } from './manga-art.mjs';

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
        return `<nav aria-label="${t('nav.bubbles')}">
        <ul class="bubble-hub">
          <li class="profile"><a class="bubble" href="${url('about/')}">
            <span class="portrait-frame">${sectionIcon('about')}</span>
            <strong>${t('nav.about')}</strong><span class="profile-note">${t('profile.pending')}</span>
          </a></li>
          ${pages.filter(({ bubble }) => bubble).map(({ id, path, bubbleKey }) => (
            `<li class="bubble-${id}"><a class="bubble" href="${url(path)}">${sectionIcon(id)}<span>${t(bubbleKey ?? `nav.${id}`)}</span></a></li>`
          )).join('\n          ')}
        </ul>
      </nav>`;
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
    <link rel="icon" href="data:,">
  </head>
  <body class="${page.id === 'home' ? 'home-page' : 'inner-page'}">
    <a class="skip-link" href="#main">${t('nav.skip')}</a>
    <header class="site-header">
      <div class="container">
        <p class="site-title">${t('site.title')}</p>
        <nav aria-label="${t('nav.main')}">
          <ul class="main-nav">
            ${pages.map(({ id, path, bubbleKey }) => `<li><a href="${url(path)}"${id === page.id ? ' aria-current="page"' : ''}>${t(bubbleKey ?? `nav.${id}`)}</a></li>`).join('\n            ')}
          </ul>
        </nav>
      </div>
    </header>
     <main class="${page.id === 'home' ? 'manga-scene' : 'container'}" id="main" tabindex="-1">
       <h1${page.id === 'home' ? ' class="visually-hidden"' : ''}>${page.id === 'home' ? t('site.title') : title}</h1>
      ${pageBody()}
    </main>
    <footer class="site-footer">
      <div class="container">
        <span>${t('site.version')}</span>
        <a href="${url('privacy/')}">${t('nav.privacy')}</a>
      </div>
    </footer>
  </body>
</html>
`;
}
