import { pages, projects } from '../navigation/routes.mjs';
import { profileEmblem, sectionIcon } from './manga-art.mjs';

const relatedPages = {
  about: ['projects', 'skills', 'education'],
  skills: ['projects'],
  education: ['skills'],
  contact: ['privacy'],
  privacy: ['contact']
};

const chapterNumbers = {
  about: '01',
  projects: '02',
  skills: '03',
  education: '04',
  achievements: '05',
  activities: '06',
  future: '07',
  contact: '08',
  privacy: '09'
};

const atmosphericPages = new Set(['about', 'projects', 'skills', 'activities', 'future']);
const studySkillKeys = new Set(['ml_study']);
const studyFields = ['problem', 'objective', 'solution', 'functionality', 'workflow', 'implementation', 'contribution', 'results', 'lessons'];
const materialFields = ['repository', 'visibility'];
const projectNumber = (index) => String(index + 1).padStart(2, '0');

const activityIcons = {
  ai_exploration: '<svg class="field-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2.5c.6 4.1 2 5.4 6 6-4 .6-5.4 2-6 6-.6-4-2-5.4-6-6 4-.6 5.4-1.9 6-6Z"/></svg>',
  'CNT-11': '<svg class="field-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="2.2"/><circle cx="14" cy="14" r="2.2"/><path d="M8.2 6H12a2 2 0 0 1 2 2v3.8"/></svg>',
  extensions: '<svg class="field-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="13" height="11" rx="2"/><path d="M7.5 8.5 5.8 10l1.7 1.5m5-3 1.7 1.5-1.7 1.5"/></svg>',
  ml_dl: '<svg class="field-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="4.5" cy="6.5" r="1.6"/><circle cx="4.5" cy="13.5" r="1.6"/><circle cx="15.5" cy="10" r="1.8"/><path d="m6.1 6.9 7.8 2.7m-7.8 3.5 7.8-2.7"/></svg>',
  'CNT-12': '<svg class="field-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15.5 8.5 5l3 6.5 2-3.5 2.5 7.5Z"/></svg>'
};

const contactIcons = {
  'CNT-15_github': '<svg class="field-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2.5a7.5 7.5 0 0 0-2.4 14.6c.4.1.5-.2.5-.4v-1.4c-2.1.5-2.5-.9-2.5-.9-.3-.9-.8-1.1-.8-1.1-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.2 1.8.8 2.3.6.1-.5.3-.8.5-1-1.7-.2-3.4-.8-3.4-3.7 0-.8.3-1.5.8-2-.1-.2-.3-1 .1-2.1 0 0 .6-.2 2.1.8a7.3 7.3 0 0 1 3.8 0c1.5-1 2.1-.8 2.1-.8.4 1.1.2 1.9.1 2.1.5.5.8 1.2.8 2 0 2.9-1.7 3.5-3.4 3.7.3.2.5.7.5 1.4v2.1c0 .2.1.5.5.4A7.5 7.5 0 0 0 10 2.5Z"/></svg>',
  'CNT-15_linkedin': '<svg class="field-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="14" height="14" rx="2.5"/><path d="M6.8 8.8v4.6m0-7.1v.2M10 13.4v-3a1.8 1.8 0 0 1 3.5 0v3m-3.5-4.6v1.1"/></svg>'
};

function approvedProjectUrl(value) {
  if (value === null || value === undefined) return null;
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password) {
    throw new Error('Project links must be public HTTPS URLs without credentials.');
  }
  return url;
}

function renderHeadingAtmosphere() {
  return `<div class="editorial-atmosphere" aria-hidden="true">
    <svg class="atmo-sparkle" width="24" height="24" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M20 3c.9 10.6 3.5 13.2 14 14-10.5.8-13.1 3.4-14 14-.9-10.6-3.5-13.2-14-14 10.5-.8 13.1-3.4 14-14Z" fill="currentColor"/></svg>
    <svg class="atmo-petal" width="20" height="18" viewBox="0 0 28 24" fill="none" aria-hidden="true"><path d="M15 2c5.5 1.2 9.8 5.2 9.8 10.4 0 5-4.3 9-10 9.6C8.5 22 4 17.8 4.4 12.2 4.8 7 9.6 3.4 15 2Z" fill="currentColor"/></svg>
  </div>`;
}

function renderFields(fields, { layout, t, escapeHtml }) {
  const activeFields = fields.filter(({ value, link }) => value !== null || link);
  return `<dl class="editorial-fields">${activeFields.map(({ id, label, value, link }, index) => {
    let prefix = '';
    let badge = '';
    let wrappedLink = link;
    if (layout === 'skills' && id) {
      const isStudy = studySkillKeys.has(id);
      badge = `<span class="field-badge ${isStudy ? 'badge-study' : 'badge-practice'}">${t(isStudy ? 'skills.study' : 'skills.practice')}</span>`;
    } else if (layout === 'future') {
      badge = `<span class="field-badge badge-goal">${projectNumber(index)} · ${t('future.goal')}</span>`;
    } else if (layout === 'activities' && id && activityIcons[id]) {
      prefix = activityIcons[id];
    } else if (layout === 'contact' && id && contactIcons[id]) {
      prefix = contactIcons[id];
      if (wrappedLink) {
        wrappedLink = wrappedLink.replace('</a>', ' <span class="link-arrow" aria-hidden="true">↗</span></a>');
      }
    }
    return `
    <div${id?.startsWith('CNT-') ? ` data-content-id="${id}"` : ''} data-reveal style="--stagger:${index}">
      <dt>${prefix}<span>${label}</span>${badge}</dt>
      <dd>${wrappedLink ?? escapeHtml(value)}</dd>
    </div>`;
  }).join('')}</dl>`;
}

function renderVerifiedMetrics(projectId, t) {
  if (projectId !== 'PRJ-01') return '';
  return `<section class="case-metrics editorial-panel" data-reveal style="--stagger:3">
    <h2>${t('metrics.heading')}</h2>
    <div class="metrics-grid">
      <div class="metric-card">
        <p class="metric-title">${t('metrics.brightness')}</p>
        <div class="metric-bars">
          <div class="metric-bar-row"><span>${t('metrics.before')} (+28.9)</span><span class="metric-track"><i class="metric-fill fill-before" style="--scale:1"></i></span></div>
          <div class="metric-bar-row"><span>${t('metrics.after')} (+4.2)</span><span class="metric-track"><i class="metric-fill fill-after" style="--scale:.145"></i></span></div>
        </div>
      </div>
      <div class="metric-card">
        <p class="metric-title">${t('metrics.saturation')}</p>
        <div class="metric-bars">
          <div class="metric-bar-row"><span>${t('metrics.before')} (8.5)</span><span class="metric-track"><i class="metric-fill fill-before" style="--scale:1"></i></span></div>
          <div class="metric-bar-row"><span>${t('metrics.after')} (1.1)</span><span class="metric-track"><i class="metric-fill fill-after" style="--scale:.129"></i></span></div>
        </div>
      </div>
      <div class="metric-card metric-card-pill">
        <p class="metric-title">${t('metrics.audio')}</p>
        <p class="metric-readout">-14.03 LUFS · Rec.709 · 1080p Full HD</p>
      </div>
    </div>
    <p class="diagram-caption">${t('metrics.note')}</p>
  </section>`;
}

function renderDiagram(diagram, t, escapeHtml) {
  if (!diagram) return '';
  let stepCounter = 0;
  const lanes = diagram.lanes.map((lane) => `
    <div class="diagram-lane">
      ${lane.label ? `<p class="diagram-lane-label">${escapeHtml(lane.label)}</p>` : ''}
      <ol class="diagram-steps" role="list">
        ${lane.steps.map((step) => {
          const current = stepCounter++;
          return `<li style="--step-stagger:${current}"><button type="button" class="diagram-node" data-stage-index="${current}"><em class="diagram-step-index" aria-hidden="true">${projectNumber(current)}</em><span>${escapeHtml(step)}</span></button></li>`;
        }).join('')}
      </ol>
    </div>`).join('');
  return `<section class="case-diagram editorial-panel" data-reveal style="--stagger:4">
    <div class="diagram-header">
      <h2>${escapeHtml(diagram.title)}</h2>
      <div class="diagram-controls" hidden>
        <span class="diagram-stage-status" data-stage-label="${t('diagram.stage')}" data-hint-label="${t('diagram.hint')}">${t('diagram.hint')}</span>
        <button type="button" class="diagram-replay"><span aria-hidden="true">↻</span> ${t('diagram.replay')}</button>
      </div>
    </div>
    ${lanes}
    ${diagram.caption ? `<p class="diagram-caption">${escapeHtml(diagram.caption)}</p>` : ''}
  </section>`;
}

function renderCatalogue(content, t, url, escapeHtml) {
  const rows = projects.map(({ id, path, featured }, index) => {
    const { title, category, overview, fields } = content.projects[id];
    const repository = approvedProjectUrl(fields.repository);
    return `<li class="catalogue-entry${featured ? ' catalogue-featured' : ''}" data-reveal style="--stagger:${index}">
      <span class="catalogue-number" aria-hidden="true">${projectNumber(index)}</span>
      <div class="catalogue-copy">
        <p class="catalogue-category">${featured ? `<span class="featured-tag">${t('project.featured')}</span> · ` : ''}${escapeHtml(category)}</p>
        <h2><a href="${url(path)}">${escapeHtml(title)} <span class="link-arrow" aria-hidden="true">↗</span></a></h2>
        <p>${escapeHtml(overview)}</p>
      </div>
      <p class="catalogue-status">${escapeHtml(fields.status)}</p>
      ${fields.technologies ? `<p class="catalogue-tools">${escapeHtml(fields.technologies)}</p>` : ''}
      ${repository
        ? `<a class="catalogue-tools catalogue-repo-link" href="${escapeHtml(repository.href)}">${t('project.repository')} <span class="link-arrow" aria-hidden="true">↗</span></a>`
        : `<p class="catalogue-tools private-repo-note">${t('project.privateStatus')}</p>`}
    </li>`;
  });
  return `<ol class="catalogue" role="list">${rows.join('')}</ol>`;
}

function renderProjectPage(pageId, index, project, content, t, url, escapeHtml) {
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
          link: `<a href="${escapeHtml(destination.href)}">${escapeHtml(destination.href.replace(/^https:\/\//, ''))} <span class="link-arrow" aria-hidden="true">↗</span></a>`
        }];
      }
      return [{ label: t('project.' + key), value: t('project.privateStatus'), link: null }];
    }
    if (value === null || value === undefined) return [];
    return [{ label: t('project.' + key), value, link: null }];
  }), { layout: 'case', t, escapeHtml });

  const neighbors = [
    { destination: projects[index - 1], label: t('project.previous') },
    { destination: projects[index + 1], label: t('project.next') }
  ].map(({ destination, label }) => destination ? `<a href="${url(destination.path)}">
    <small>${label}</small><span>${escapeHtml(content.projects[destination.id].title)} <em class="link-arrow" aria-hidden="true">↗</em></span>
  </a>` : '').join('');

  return `<div class="case-layout">
    <section class="case-facts editorial-panel" data-reveal style="--stagger:0">
      <h2>${featured ? `<span class="featured-tag">${t('project.featured')}</span> ` : ''}${escapeHtml(project.category)}</h2>
      ${fields(['status', 'technologies'])}
    </section>
    <section class="case-body editorial-panel" data-reveal style="--stagger:1">
      <h2>${t('project.details')}</h2>
      ${fields(studyFields)}
    </section>
    <section class="case-materials editorial-panel" data-reveal style="--stagger:2">
      <h2>${t('project.materials')}</h2>
      ${fields(materialFields)}
    </section>
    ${renderVerifiedMetrics(pageId, t)}
    ${renderDiagram(project.diagram, t, escapeHtml)}
  </div>
  <nav class="project-navigation" aria-label="${t('project.nav')}" data-reveal style="--stagger:5">
    <a class="editorial-button" href="${url('projects/')}"><span class="link-arrow-back" aria-hidden="true">←</span> ${t('project.back')}</a>
    ${neighbors}
  </nav>`;
}

export function renderInternalPage({ page, project, title, description, content, t, url, escapeHtml }) {
  const section = content.sections[page.id];
  const isCatalogue = page.id === 'projects';
  const layout = project ? 'case' : page.id;
  const index = projects.findIndex(({ id }) => id === page.id);
  const chapterCode = project ? `02.${index + 1}` : (chapterNumbers[page.id] ?? '01');
  const artwork = page.id === 'about' ? profileEmblem() : sectionIcon(project ? 'projects' : page.id);
  const showAtmosphere = project || atmosphericPages.has(page.id);

  const breadcrumb = `<nav class="breadcrumb" aria-label="${t('nav.breadcrumbs')}">
    <ol><li><a href="${url('')}">${t('nav.home')}</a></li>
      ${project ? `<li><a href="${url('projects/')}">${t('nav.projects')}</a></li>` : ''}
      <li aria-current="page">${title}</li>
    </ol>
  </nav>`;
  let body;
  if (project) {
    body = renderProjectPage(page.id, index, project, content, t, url, escapeHtml);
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
      `<a class="editorial-button" href="${url(path)}">${t('nav.' + id)} <span class="link-arrow" aria-hidden="true">↗</span></a>`
    );
    body = `<section class="editorial-panel section-copy" data-reveal style="--stagger:0">
      <h2>${escapeHtml(section.heading)}</h2>
      ${renderFields(fields, { layout, t, escapeHtml })}
    </section>
    ${links.length ? `<nav class="related-links" aria-label="${t('nav.related')}" data-reveal style="--stagger:2">${links.join('')}</nav>` : ''}`;
  }

  return `${breadcrumb}
  <article class="editorial-article" data-layout="${layout}">
    <header class="editorial-heading">
      ${showAtmosphere ? renderHeadingAtmosphere() : ''}
      <div class="editorial-heading-copy">
        <p class="editorial-chapter"><span class="chapter-code">${t('chapter.label')} ${chapterCode}</span></p>
        <h1>${title}</h1>
        <p class="editorial-intro">${description}</p>
      </div>
      <div class="editorial-art" aria-hidden="true">${artwork}</div>
    </header>
    ${body}
    <a class="editorial-home" href="${url('')}"><span class="link-arrow-back" aria-hidden="true">←</span> ${t('nav.backHome')}</a>
  </article>`;
}
