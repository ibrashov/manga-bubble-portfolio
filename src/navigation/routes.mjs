export const pages = [
  { id: 'home', path: '' },
  { id: 'about', path: 'about/' },
  { id: 'projects', path: 'projects/', bubble: true },
  { id: 'skills', path: 'skills/', bubble: true },
  { id: 'education', path: 'education/', bubble: true, bubbleKey: 'bubble.education' },
  { id: 'achievements', path: 'achievements/', bubble: true },
  { id: 'activities', path: 'activities/', bubble: true, bubbleKey: 'bubble.activities' },
  { id: 'future', path: 'future/', bubble: true },
  { id: 'contact', path: 'contact/', bubble: true },
  { id: 'privacy', path: 'privacy/' }
];

export const exampleProject = { id: 'PRJ-01', path: 'projects/ai-clip-finder/' };

export function routeUrl(locale, path) {
  return `/${locale}/${path}`;
}
