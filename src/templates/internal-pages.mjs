import { pages, projects } from '../navigation/routes.mjs';
import { profileEmblem, sectionIcon } from './manga-art.mjs';

const relatedPages = {
  about: ['projects', 'skills', 'education'],
  skills: ['projects'],
  education: ['skills'],
  contact: ['privacy'],
  privacy: ['contact']
};

const studyFields = ['problem', 'objective', 'solution', 'functionality', 'workflow', 'implementation', 'contribution', 'results', 'lessons'];
const materialFields = ['repository', 'visibility'];
const projectNumber = (index) => String(index + 1).padStart(2, '0');

function approvedProjectUrl(value) {
  if (value === null || value === undefined) return null;
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password) {
    throw new Error('Project links must be public HTTPS URLs without credentials.');
  }
  return url;
}

function renderFields(fields, t, escapeHtml) {
  const activeFields = fields.filter(({ value, link }) => value !== null || link);
  return `<dl class="editorial-fields">${activeFields.map(({ id, label, value, link }) => `
    <div${id?.startsWith('CNT-') ? ` data-content-id="${id}"` : ''}>
      <dt>${label}</dt>
      <dd>${link ?? escapeHtml(value)}</dd>
    </div>`).join('')}</dl>`;
}

function renderDiagram(diagram, escapeHtml) {
  if (!diagram) return '';
  const lanes = diagram.lanes.map((lane) => `
    <div class="diagram-lane">
      ${lane.label ? `<p class="diagram-lane-label">${escapeHtml(lane.label)}</p>` : ''}
      <ol class="diagram-steps" role="list">
        ${lane.steps.map((step) => `<li><span>${escapeHtml(step)}</span></li>`).join('')}
      </ol>
    </div>`).join('');
  return `<section class="case-diagram editorial-panel">
    <h2>${escapeHtml(diagram.title)}</h2>
    ${lanes}
    ${diagram.caption ? `<p class="diagram-caption">${escapeHtml(diagram.caption)}</p>` : ''}
  </section>`;
}

function renderCatalogue(content, t, url, escapeHtml) {
  const rows = projects.map(({ id, path, featured }, index) => {
    const { title, category, overview, fields } = content.projects[id];
    const repository = approvedProjectUrl(fields.repository);
    return `<li class="catalogue-entry${featured ? ' catalogue-featured' : ''}">
      <span class="catalogue-number" aria-hidden="true">${projectNumber(index)}</span>
      <div class="catalogue-copy">
        <p class="catalogue-category">${featured ? `<span class="featured-tag">${t('project.featured')}</span> · ` : ''}${escapeHtml(category)}</p>
        <h2><a href="${url(path)}">${escapeHtml(title)} <span aria-hidden="true">↗</span></a></h2>
        <p>${escapeHtml(overview)}</p>
      </div>
      <p class="catalogue-status">${escapeHtml(fields.status)}</p>
      ${fields.technologies ? `<p class="catalogue-tools">${escapeHtml(fields.technologies)}</p>` : ''}
      ${repository
        ? `<a class="catalogue-tools" href="${escapeHtml(repository.href)}">${t('project.repository')} <span aria-hidden="true">↗</span></a>`
        : `<p class="catalogue-tools private-repo-note">${t('project.privateStatus')}</p>`}
    </li>`;
  });
  return `<ol class="catalogue" role="list">${rows.join('')}</ol>`;
}

function renderProjectPage(index, project, content, t, url, escapeHtml) {
  const featured = Boolean(projects[index]?.featured);
  const fields = (keys) => renderFields(keys.flatMap((key) => {
    if (!Object.hasOwn(project.fields, key)) return [];
    const value = project.fields[key];
    if (key === 'repository') {
      const destination = approvedProjectUrl(value);
      if (destination) {
        return [{
          label: t('project.' + key),
          value,
          link: `<a href="${escapeHtml(destination.href)}">${escapeHtml(destination.href.replace(/^https:\/\//, ''))}</a>`
        }];
      }
      return [{ label: t('project.' + key), value: t('project.privateStatus'), link: null }];
    }
    if (value === null || value === undefined) return [];
    return [{ label: t('project.' + key), value, link: null }];
  }), t, escapeHtml);

  const neighbors = [
    { destination: projects[index - 1], label: t('project.previous') },
    { destination: projects[index + 1], label: t('project.next') }
  ].map(({ destination, label }) => destination ? `<a href="${url(destination.path)}">
    <small>${label}</small><span>${escapeHtml(content.projects[destination.id].title)}</span>
  </a>` : '').join('');

  return `<div class="case-layout">
    <section class="case-facts editorial-panel">
      <h2>${featured ? `<span class="featured-tag">${t('project.featured')}</span> ` : ''}${escapeHtml(project.category)}</h2>
      ${fields(['status', 'technologies'])}
    </section>
    <section class="case-body editorial-panel">
      <h2>${t('project.details')}</h2>
      ${fields(studyFields)}
    </section>
    <section class="case-materials editorial-panel">
      <h2>${t('project.materials')}</h2>
      ${fields(materialFields)}
    </section>
    ${renderDiagram(project.diagram, escapeHtml)}
  </div>
  <nav class="project-navigation" aria-label="${t('project.nav')}">
    <a class="editorial-button" href="${url('projects/')}"><span aria-hidden="true">←</span> ${t('project.back')}</a>
    ${neighbors}
  </nav>`;
}

export function renderInternalPage({ page, project, title, description, content, t, url, escapeHtml }) {
  const section = content.sections[page.id];
  const isCatalogue = page.id === 'projects';
  const layout = project ? 'case' : page.id;
  const index = projects.findIndex(({ id }) => id === page.id);
  const artwork = page.id === 'about' ? profileEmblem() : sectionIcon(project ? 'projects' : page.id);
  const breadcrumb = `<nav class="breadcrumb" aria-label="${t('nav.breadcrumbs')}">
    <ol><li><a href="${url('')}">${t('nav.home')}</a></li>
      ${project ? `<li><a href="${url('projects/')}">${t('nav.projects')}</a></li>` : ''}
      <li aria-current="page">${title}</li>
    </ol>
  </nav>`;
  let body;
  if (project) {
    body = renderProjectPage(index, project, content, t, url, escapeHtml);
  } else if (isCatalogue) {
    body = renderCatalogue(content, t, url, escapeHtml);
  } else {
    const fields = Object.entries(section.fields).map(([id, field]) => {
      const destination = approvedProjectUrl(field.url);
      const link = destination
        ? `<a href="${escapeHtml(destination.href)}">${escapeHtml(field.value)}</a>`
        : null;
      return { id, label: escapeHtml(field.label), value: field.value, link };
    });
    const links = pages.filter(({ id }) => relatedPages[page.id]?.includes(id)).map(({ id, path }) =>
      `<a class="editorial-button" href="${url(path)}">${t('nav.' + id)} <span aria-hidden="true">↗</span></a>`
    );
    body = `<section class="editorial-panel section-copy">
      <h2>${escapeHtml(section.heading)}</h2>
      ${renderFields(fields, t, escapeHtml)}
    </section>
    ${links.length ? `<nav class="related-links" aria-label="${t('nav.related')}">${links.join('')}</nav>` : ''}`;
  }

  return `${breadcrumb}
  <article class="editorial-article" data-layout="${layout}">
    <header class="editorial-heading">
      <div class="editorial-heading-copy">
        <h1>${title}</h1>
        <p class="editorial-intro">${description}</p>
      </div>
      <div class="editorial-art" aria-hidden="true">${artwork}</div>
    </header>
    ${body}
    <a class="editorial-home" href="${url('')}"><span aria-hidden="true">←</span> ${t('nav.backHome')}</a>
  </article>`;
}
