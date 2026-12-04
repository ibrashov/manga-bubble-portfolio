const iconPaths = {
  about: '<circle cx="12" cy="8" r="4"/><path d="M4 22v-2a8 8 0 0 1 16 0v2z"/>',
  projects: '<path d="M2 19V6a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Z"/>',
  skills: '<path d="m7 6-6 6 6 6m10-12 6 6-6 6m-3-14-4 16"/>',
  education: '<path d="m1 8 11-5 11 5-11 5L1 8Zm5 3v6q6 5 12 0v-6m5-3v9"/>',
  achievements: '<circle cx="12" cy="9" r="6"/><path d="m8 14-3 8 5-2 2 3 2-3 5 2-3-8m-4-8v6m-3-3h6"/>',
  activities: '<rect x="2" y="3" width="20" height="18" rx="2"/><circle cx="16" cy="8" r="2"/><path d="m2 17 6-6 5 5 3-2 6 5"/>',
  future: '<circle cx="12" cy="12" r="10"/><path d="m16 8-2 6-6 2 2-6 6-2Z"/>',
  contact: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>'
};

export function sectionIcon(id) {
  return `<svg class="section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[id]}</svg>`;
}
