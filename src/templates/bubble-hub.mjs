import { exampleProject, pages } from '../navigation/routes.mjs';
import { sectionIcon } from './manga-art.mjs';

const sections = pages.filter(({ id, bubble }) => id === 'about' || bubble);

export function renderBubbleHub({ content, t, url, escapeHtml }) {
  const links = sections.map(({ id, path, bubbleKey }) => {
    const label = t(bubbleKey ?? 'nav.' + id);
    const icon = sectionIcon(id);
    const body = id === 'about'
      ? '<span class="portrait-frame">' + icon + '</span><strong>' + label + '</strong><span class="profile-note">' + t('profile.pending') + '</span>'
      : icon + '<span>' + label + '</span>';
    return '<li class="' + (id === 'about' ? 'profile' : 'bubble-' + id) + '"><a class="bubble" data-bubble="' + id + '" href="' + url(path) + '">' + body + '</a></li>';
  });

  const previews = sections.map(({ id, path, bubbleKey }) => {
    const projects = id === 'projects';
    const rows = projects ? Object.entries(content.projects).map(([projectId, title]) => {
      const label = escapeHtml(title);
      return projectId === exampleProject.id
        ? '<a href="' + url(exampleProject.path) + '">' + label + '<span aria-hidden="true">↗</span></a>'
        : '<span>' + label + '</span>';
    }) : content.previews[id].map((label) => '<span>' + escapeHtml(label) + '</span>');
    const privacy = id === 'contact'
      ? '<a class="preview-secondary" href="' + url('privacy/') + '">' + t('nav.privacy') + '</a>'
      : '';

    return '<template data-preview="' + id + '"><div class="preview-content">'
      + '<h2 id="preview-title" tabindex="-1">' + sectionIcon(id) + t(bubbleKey ?? 'nav.' + id) + '</h2>'
      + '<button class="preview-close" type="button" aria-label="' + t('preview.close') + '">×</button>'
      + '<p>' + t(projects ? 'preview.candidates' : 'preview.pending') + '</p>'
      + '<ul class="preview-rows' + (projects ? ' preview-projects' : '') + '">'
      + rows.map((row) => '<li>' + row + '</li>').join('\n') + '</ul>'
      + '<div class="preview-actions"><a class="preview-primary" href="' + url(path) + '">'
      + t(projects ? 'preview.projects' : 'preview.learn') + ' <span aria-hidden="true">↗</span></a>'
      + privacy + '</div></div></template>';
  });

  const sakura = '<div class="sakura-layer" aria-hidden="true">'
    + '<span class="sakura-petal p1"></span><span class="sakura-petal p2"></span>'
    + '<span class="sakura-petal p3"></span><span class="sakura-petal p4"></span>'
    + '<span class="sakura-petal p5"></span><span class="sakura-petal p6"></span>'
    + '</div>';
  const motion = '<button class="motion-control" type="button" data-motion-control hidden'
    + ' data-pause="' + t('motion.pause') + '" data-resume="' + t('motion.resume') + '">' + t('motion.pause') + '</button>';
  return sakura + '<div class="bubble-layout" data-bubble-layout>' + motion + '<nav aria-label="' + t('nav.bubbles') + '">'
    + '<ul class="bubble-hub">' + links.join('\n') + '</ul></nav>'
    + '<section id="bubble-preview" class="bubble-preview" hidden></section>'
    + previews.join('\n') + '</div>';
}
