import { pages, projects } from '../navigation/routes.mjs';
import { profileEmblem, sectionIcon } from './manga-art.mjs';

const sections = pages.filter(({ id, bubble }) => id === 'about' || bubble);

export function renderBubbleHub({ content, t, url, escapeHtml }) {
  const sectionLabel = (id, bubbleKey) => t(id === 'about' ? 'bubble.profile' : (bubbleKey ?? 'nav.' + id));
  const links = sections.map(({ id, path, bubbleKey }) => {
    const label = sectionLabel(id, bubbleKey);
    const icon = sectionIcon(id);
    const body = id === 'about'
      ? profileEmblem()
        + '<strong class="bubble-label">' + t('profile.name') + '</strong>'
        + '<span class="bubble-role">' + t('profile.role') + '</span>'
      : icon + '<span class="bubble-label">' + label + '</span>';
    return '<li class="' + (id === 'about' ? 'profile' : 'bubble-' + id) + '"><a class="bubble" data-bubble="' + id + '" href="' + url(path) + '">'
      + '<span class="bubble-screentone" aria-hidden="true"></span>' + body + '</a></li>';
  });

  const previews = sections.map(({ id, path, bubbleKey }) => {
    const isCatalogue = id === 'projects';
    const rows = isCatalogue ? projects.map(({ id: projectId, path: projectPath }) => {
      const label = escapeHtml(content.projects[projectId].title);
      return '<a href="' + url(projectPath) + '">' + label + '<span aria-hidden="true">↗</span></a>';
    }) : content.previews[id].map((label) => '<span>' + escapeHtml(label) + '</span>');
    const privacy = id === 'contact'
      ? '<a class="preview-secondary" href="' + url('privacy/') + '">' + t('nav.privacy') + '</a>'
      : '';
    const rowList = isCatalogue ? 'ol' : 'ul';

    const summary = escapeHtml(content.previewSummaries[id]);
    const titleText = id === 'about' ? t('profile.name') : sectionLabel(id, bubbleKey);

    return '<template data-preview="' + id + '"><div class="preview-content">'
      + '<h2 id="preview-title" tabindex="-1">' + sectionIcon(id) + titleText + '</h2>'
      + '<button class="preview-close" type="button" aria-label="' + t('preview.close') + '"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 5 10 10m0-10L5 15" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></button>'
      + '<p>' + summary + '</p>'
      + '<' + rowList + ' class="preview-rows' + (isCatalogue ? ' preview-projects' : '') + '" role="list">'
      + rows.map((row, index) => '<li>' + (isCatalogue ? '<span class="project-index" aria-hidden="true">' + String(index + 1).padStart(2, '0') + '</span>' : '') + row + '</li>').join('\n') + '</' + rowList + '>'
      + '<div class="preview-actions"><a class="preview-primary" href="' + url(path) + '">'
      + t(isCatalogue ? 'preview.projects' : 'preview.learn') + ' <span aria-hidden="true">↗</span></a>'
      + privacy + '</div></div></template>';
  });

  const accents = '<div class="scene-ink" aria-hidden="true">'
    + '<svg viewBox="0 0 64 50"><path d="M25 3c0 14 6 21 20 22-14 1-20 8-20 22C24 33 18 26 4 25 18 24 24 17 25 3Zm26 2c0 6 3 9 9 9-6 1-9 4-9 10-1-6-4-9-10-10 6 0 9-3 10-9Z"/></svg>'
    + '<svg viewBox="0 0 64 50"><path d="M26 7c0 12 6 18 18 19-12 1-18 7-18 19-1-12-7-18-19-19 12-1 18-7 19-19Zm23-3c0 5 2 8 8 8-6 1-8 4-8 9-1-5-4-8-9-9 5 0 8-3 9-8Z"/></svg>'
    + '</div>';
  const motion = '<button class="motion-control" type="button" data-motion-control hidden'
    + ' data-pause="' + t('motion.pause') + '" data-resume="' + t('motion.resume') + '"'
    + ' aria-label="' + t('motion.pause') + '" aria-pressed="false">'
    + '<svg class="motion-icon" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<path class="icon-pause" d="M7.2 5v10M12.8 5v10"/>'
    + '<path class="icon-play" d="M6.8 4.8 15.2 10l-8.4 5.2Z"/>'
    + '</svg>'
    + '<span class="motion-label">' + t('motion.pause') + '</span></button>';
  return accents + '<div class="bubble-layout" data-bubble-layout>' + motion + '<nav aria-label="' + t('nav.bubbles') + '">'
    + '<ul class="bubble-hub">' + links.join('\n') + '</ul></nav>'
    + '<section id="bubble-preview" class="bubble-preview" hidden></section>'
    + previews.join('\n') + '</div>';
}
