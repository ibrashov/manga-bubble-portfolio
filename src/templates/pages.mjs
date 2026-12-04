import { exampleProject, pages, routeUrl } from '../navigation/routes.mjs';
import { campusScene, symbol } from './campus.mjs';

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
        return `<section class="campus" aria-labelledby="campus-title">
      ${campusScene}
      <div class="scene-heading">
        <h1 id="campus-title">${t('site.title')}</h1>
        <p>${t('home.intro')}</p>
      </div>
      <nav aria-label="${t('nav.bubbles')}">
        <ul class="bubble-hub">
          <li class="profile"><a class="bubble" href="${url('about/')}">
            <span class="portrait-frame">${symbol('about')}</span>
            <strong>${t('nav.about')}</strong><span class="profile-note">${t('profile.pending')}</span>
          </a></li>
          ${pages.filter(({ bubble }) => bubble).map(({ id, path, bubbleKey }) => (
            `<li class="bubble-${id}"><a class="bubble" href="${url(path)}">${symbol(id)}<span>${t(bubbleKey ?? `nav.${id}`)}</span></a></li>`
          )).join('\n          ')}
        </ul>
      </nav>
      </section>`;
      case 'projects':
        return `<ol class="project-list">
        ${Object.entries(content.projects).map(([id, name]) => `<li>
          <h2>${escapeHtml(name)}</h2>
          <p>${t('project.draft')}</p>
          ${id === exampleProject.id ? `<a href="${url(exampleProject.path)}">${t('project.open')}</a>` : ''}
        </li>`).join('\n        ')}
      </ol>`;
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
    <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='15' fill='%23e9d8fa'/%3E%3Cpath d='M16 4l3 9 9 3-9 3-3 9-3-9-9-3 9-3z' fill='%23592b82'/%3E%3C/svg%3E">
    <link rel="stylesheet" href="/assets/site.css">
  </head>
  <body>
    <a class="skip-link" href="#main">${t('nav.skip')}</a>
    <header class="site-header">
      <div class="container">
        <p class="site-title"><span aria-hidden="true">✦</span> ${t('site.title')}</p>
        <!-- The masthead can accommodate a language selector when reviewed locales are active. -->
        <nav aria-label="${t('nav.main')}">
          <ul class="main-nav">
            ${pages.map(({ id, path, bubbleKey }) => `<li><a href="${url(path)}"${id === page.id ? ' aria-current="page"' : ''}>${t(bubbleKey ?? `nav.${id}`)}</a></li>`).join('\n            ')}
          </ul>
        </nav>
      </div>
    </header>
    <main class="${page.id === 'home' ? 'home' : 'container inner-page'}" id="main" tabindex="-1">
      ${page.id === 'home' ? '' : `<h1>${title}</h1>`}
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
