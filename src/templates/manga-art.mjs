const iconPaths = {
  privacy: '<path d="M12 3 20 6v5c0 5-3.4 8.1-8 10-4.6-1.9-8-5-8-10V6l8-3Z" fill="var(--icon-wash)"/><path d="m8.5 12 2.1 2.1 4.9-5"/>',
  about: '<circle cx="12" cy="8" r="4" fill="var(--icon-wash)"/><path d="M4 21v-1a8 8 0 0 1 16 0v1Z"/>',
  projects: '<path d="M3 19V6l7-2 3 3 8-1v13l-18 2Z" fill="var(--icon-wash)"/><path d="m3 11 18-2M7 15l5-.55"/>',
  skills: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5m-3-13-4 16"/><path d="M4 4h2M18 20h2"/>',
  education: '<path d="M3 5c3-1 6-.5 9 2 3-2.5 6-3 9-2v13c-3-1-6-.5-9 2-3-2.5-6-3-9-2Z" fill="var(--icon-wash)"/><path d="M12 7v13m-6-10 3 .55m6 0 3-.55"/>',
  achievements: '<path d="m8 14-2 7 6-3 6 3-2-7" fill="var(--icon-wash)"/><circle cx="12" cy="9" r="6"/><path d="m12 6 1 2 2 .2-1.5 1.5.3 2.1-1.8-1-1.8 1 .3-2.1L9 8.2l2-.2Z" fill="currentColor" stroke="none"/>',
  activities: '<path d="M12 5c3-5 7-1 5 3 5-1 6 4 2 6 3 4-1 7-5 4-2 5-7 3-7-2-5 .5-7-4-2-7-2-5 3-7 7-4Z" fill="var(--icon-wash)"/><path d="M12 9v5m-2.5-2.5h5"/>',
  future: '<path d="M12 2v3m0 14v3M2 12h3m14 0h3"/><circle cx="12" cy="12" r="8"/><path d="m16 8-2 6-6 2 2-6Z" fill="var(--icon-wash)"/>',
  contact: '<path d="m3 7 18-2v13L3 20Z" fill="var(--icon-wash)"/><path d="m3 8 9 5 9-7"/>'
};

export function sectionIcon(id) {
  return `<svg class="section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[id]}</svg>`;
}

export function profileEmblem() {
  return `<svg class="profile-emblem" viewBox="0 0 120 104" fill="none" aria-hidden="true">
    <defs>
      <pattern id="profile-screentone" width="4" height="4" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r=".7" fill="#7853a7"/>
      </pattern>
    </defs>
    <path d="M18 19 97 8l-2 74-76 10Z" fill="#e3d6f8" stroke="#36224f" stroke-width="1.4"/>
    <path d="m19 69 76-36v49L19 92Z" fill="url(#profile-screentone)"/>
    <path d="m25 22 20-3M22 31v12m66 29v7l-13 2" stroke="#fffcff" stroke-width="2" stroke-linecap="round"/>
    <path d="M36 87v-8c0-14 10-22 24-22s24 8 24 22v3Z" fill="#fdf8ff" stroke="#291a42" stroke-width="2"/>
    <path d="M60 60c9 0 16-7 16-18s-6-18-16-18-16 7-16 18 7 18 16 18Z" fill="#fffaff" stroke="#291a42" stroke-width="2"/>
    <path d="M65 25c6 8 6 24-3 34 8-1 14-8 14-17 0-8-4-14-11-17ZM39 86l11-21 12 11 10-13c6 4 12 9 12 16v3Z" fill="#c7afea"/>
    <path d="m50 65 12 11 10-13m-19 7-8 14m29-13 5 9" stroke="#503575" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M103 15c.4 5.9 2.2 7.8 8 8-5.8.5-7.6 2.3-8 8-.5-5.7-2.3-7.5-8-8 5.7-.2 7.5-2.1 8-8Z" fill="#6a4395"/>
    <path d="m11 63-6 2m9 5-5 5m95-22 6-3" stroke="#6a4395" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`;
}
