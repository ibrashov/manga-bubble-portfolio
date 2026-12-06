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
  { id: 'PRJ-01', path: 'projects/ai-clip-finder/' },
  { id: 'PRJ-02', path: 'projects/study-materials-exchange/' },
  { id: 'PRJ-03', path: 'projects/smart-campus-booking-system/' },
  { id: 'PRJ-04', path: 'projects/ocr-project/' },
  { id: 'PRJ-05', path: 'projects/cnn-vs-mlp/' },
  { id: 'PRJ-06', path: 'projects/rnn-and-lstm/' }
];

export const localizedPages = [...pages, ...projects];

export function routeUrl(locale, path) {
  return `/${locale}/${path}`;
}
