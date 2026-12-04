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

export const campusScene = `<svg class="campus-art" viewBox="0 0 1440 780" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs>
    <pattern id="sky-tone" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.05" fill="#5c4b8c" opacity=".35"/></pattern>
    <pattern id="windows" width="45" height="53" patternUnits="userSpaceOnUse">
      <rect x="6" y="7" width="29" height="34" fill="#d6ceeb" stroke="#504469" />
      <path d="M20 7v34M6 23h29m-25 9 16-23m-12 30L32 13" fill="none" stroke="#887aa8" stroke-width=".8"/>
    </pattern>
    <path id="cloud" d="M0 54h285q-18-15-48-13-8-20-42-15-16-26-52-13-23-21-52 0-35-9-53 18Q13 32 0 54Z"/>
    <g id="blossom" fill="#f9e9fa" stroke="#775382" stroke-width=".7">
      <path d="M0 0C-16-7-9-16-3-11Q1-18 6-10C15-13 17-3 8 0c10 5 5 13-3 10-2 9-12 5-11-1-10 2-13-6-6-9Z"/>
      <circle r="2.2" fill="#bb79a3"/>
    </g>
    <path id="petal" d="M0 0Q10-12 23-5 13 8 0 0Z" fill="#f5d6ed" stroke="#94638c" stroke-width=".9"/>
  </defs>
  <path d="M0 0h420Q233 51 114 216L0 282ZM1440 0h-250q169 51 250 152ZM0 780v-55q245-8 401 55Zm1440 0h-284q130-80 284-113Z" fill="url(#sky-tone)"/>
  <g fill="#fbf8ff" stroke="#9688bb" stroke-width="1.1">
    <use href="#cloud" transform="translate(-68 258) scale(1.65)"/>
    <use href="#cloud" transform="translate(1050 151) scale(1.6)"/>
    <use href="#cloud" transform="translate(357 637) scale(1.45)"/>
    <use href="#cloud" transform="translate(875 505) scale(1.18)"/>
  </g>
  <g fill="none" stroke="#fffaff" opacity=".85">
    <ellipse cx="724" cy="391" rx="518" ry="248" transform="rotate(-19 724 391)" stroke-width="2"/>
    <ellipse cx="738" cy="399" rx="374" ry="284" transform="rotate(31 738 399)" stroke-dasharray="3 10"/>
  </g>
  <g stroke="#54496a" stroke-width="1.5">
    <g transform="translate(-24 435) skewY(23)">
      <path d="M0 0h297v380H0Z" fill="#f8f3fb"/>
      <path d="M0 25h297v326H0Z" fill="url(#windows)"/>
      <path d="M0 0h297v12H0Z" fill="#ded4ec"/>
      <path d="M0 105h297M0 212h297M0 318h297M92 12v370M225 12v370" fill="none"/>
    </g>
    <g transform="translate(1074 637) skewY(-24)">
      <path d="M0 0h395v360H0Z" fill="#f7f2fb"/>
      <path d="M0 21h395v300H0Z" fill="url(#windows)"/>
      <path d="M0 0h395v12H0Z" fill="#ddd2e9"/>
      <path d="M0 108h395m-395 105h395M96 12v350M231 12v350" fill="none"/>
    </g>
  </g>
  <g fill="none" stroke="#342641" stroke-linecap="round">
    <path d="M-25 154Q73 81 283 5M64 98q52-41 72-107M110 74q100 6 219-26" stroke-width="7"/>
    <path d="M146 60q80-25 110-72M205 60q57 15 105 8M1410 790q-39-82-107-104m101 81q17-62 49-90" stroke-width="3"/>
  </g>
  <g>
    <use href="#blossom" transform="translate(53 102) scale(1.25)"/><use href="#blossom" transform="translate(99 69)"/>
    <use href="#blossom" transform="translate(136 28) scale(1.6)"/><use href="#blossom" transform="translate(172 63) scale(1.35)"/>
    <use href="#blossom" transform="translate(206 37) scale(.9)"/><use href="#blossom" transform="translate(248 16) scale(1.5)"/>
    <use href="#blossom" transform="translate(251 60) scale(1.15)"/><use href="#blossom" transform="translate(290 53) scale(1.45)"/>
    <use href="#blossom" transform="translate(330 45)"/><use href="#blossom" transform="translate(312 73) scale(.8)"/>
    <use href="#blossom" transform="translate(1306 690) scale(1.2)"/><use href="#blossom" transform="translate(1347 717) scale(1.65)"/>
    <use href="#blossom" transform="translate(1402 739) scale(1.4)"/><use href="#blossom" transform="translate(1434 699) scale(1.8)"/>
    <use href="#petal" transform="translate(206 183) rotate(33)"/><use href="#petal" transform="translate(362 570) rotate(-54)"/>
    <use href="#petal" transform="translate(1186 298) rotate(-22)"/><use href="#petal" transform="translate(1282 539) rotate(37)"/>
    <use href="#petal" transform="translate(716 696) rotate(34)"/>
  </g>
</svg>`;
