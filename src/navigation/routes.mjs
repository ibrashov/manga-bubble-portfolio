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

export const projects = [
  { id: 'PRJ-01', path: 'projects/ai-video-production-pipeline/', featured: true },
  { id: 'PRJ-02', path: 'projects/ai-clip-finder/', featured: true },
  { id: 'PRJ-03', path: 'projects/deep-learning/' },
  { id: 'PRJ-04', path: 'projects/free-ai/' },
  { id: 'PRJ-05', path: 'projects/unebil/' }
];

export const localizedPages = [...pages, ...projects];

export function routeUrl(locale, path) {
  return `/${locale}/${path}`;
}
