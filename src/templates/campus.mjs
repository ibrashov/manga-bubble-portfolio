const paths = {
  about: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2z"/>',
  projects: '<path d="M2 6h7l2 2h11v12H2zM2 10h20"/>',
  skills: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/>',
  education: '<path d="m1 9 11-5 11 5-11 5zm5 3v6q6 5 12 0v-6m4-2v7"/>',
  achievements: '<circle cx="12" cy="9" r="6"/><path d="m8 14-3 8 7-3 7 3-3-8m-6-5 2 2 3-4"/>',
  activities: '<path d="M12 21S2 15 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 7-10 13-10 13Z"/>',
  future: '<circle cx="12" cy="12" r="10"/><path d="m16 7-2 7-6 3 2-7z"/>',
  contact: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>',
};

export function symbol(id) {
  return `<svg class="bubble-symbol" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${paths[id]}</svg>`;
}

const windows = Array.from({ length: 5 }, (_, column) =>
  Array.from({ length: 4 }, (_, row) =>
    `<use href="#campus-window" x="${25 + column * 43}" y="${30 + row * 43}"/>`
  ).join('')
).join('');

export const campusScene = `<svg class="campus-art" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <pattern id="sky-dots" width="7" height="7" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.1" fill="#63548c"/>
    </pattern>
    <pattern id="wall-ink" width="6" height="6" patternUnits="userSpaceOnUse">
      <path d="M0 6 6 0" stroke="#9b91af" stroke-width="1"/>
    </pattern>
    <g id="campus-window">
      <path d="M0 0h26v30H0z" fill="#a9aed0"/>
      <path d="M0 30 21 0h5L5 30Z" fill="#e5e8fa" stroke="none"/>
      <path d="M13 0v30M0 15h26" fill="none"/>
    </g>
    <g id="faculty" stroke="#453a60" stroke-width="2" stroke-linejoin="round">
      <path d="M0 0h238v240H0z" fill="#faf7ff"/>
      <path d="M238 0l58 26v214h-58Z" fill="#d8d4e8"/>
      <path d="M238 0l58 26v214h-58Z" fill="url(#wall-ink)"/>
      <path d="M-5 0h249v12H-5zM0 200h238v8H0z" fill="#dcd3ec"/>
      ${windows}
    </g>
    <path id="cloud" d="M0 56c21-12 35-18 55-10 7-19 27-29 51-21 10-26 46-33 68-14 15-9 41-4 49 16 26-2 42 5 48 19 21-1 40 4 55 10-110 6-221 6-326 0Z"/>
    <path id="sakura-petal" d="M0 1C-10-4-16-20-7-25L0-21 7-25C16-20 10-4 0 1Z"/>
    <g id="blossom" fill="#f8dced" stroke="#955c91" stroke-width="1.1">
      <use href="#sakura-petal"/><use href="#sakura-petal" transform="rotate(72)"/>
      <use href="#sakura-petal" transform="rotate(144)"/><use href="#sakura-petal" transform="rotate(216)"/>
      <use href="#sakura-petal" transform="rotate(288)"/><circle r="4" fill="#c486b5"/>
    </g>
  </defs>
  <path d="M0 0h460Q260 52 142 232L0 321Zm1440 472q-176 61-274 328h274Z" fill="url(#sky-dots)" opacity=".45"/>
  <g fill="#faf9ff" stroke="#a79fc1" stroke-width="1.5">
    <use href="#cloud" transform="translate(-65 350) scale(1.7)"/>
    <use href="#cloud" transform="translate(989 111) scale(1.57)"/>
    <use href="#cloud" transform="translate(500 575) scale(1.85)"/>
    <use href="#cloud" transform="translate(1070 502) scale(1.15)"/>
  </g>
  <path d="M252 612C157 485 445 215 802 172c221-27 378 15 344 141-49 182-515 403-785 373" fill="none" stroke="#fff" stroke-width="2.5" opacity=".8"/>
  <path d="M145 712q272-80 517 14 210-91 625-29v103H0Z" fill="#c3b5df"/>
  <use href="#faculty" transform="translate(-110 493) skewY(23) scale(1.18 1.9)"/>
  <use href="#faculty" transform="translate(178 694) skewY(18) scale(.73)"/>
  <use href="#faculty" transform="translate(1528 535) scale(-1.22 1.55) skewY(22)"/>
  <use href="#faculty" transform="translate(1245 681) scale(-.78 .95) skewY(14)"/>
  <path d="M0 778q94-46 196 3 171-29 308 19H0Zm1440-82q-74 31-121 88-95-26-192 16h313Z" fill="#524365"/>
  <g fill="none" stroke-linecap="round">
    <path d="M-40 191Q109 48 275-17M12 153q90-8 169-68m-70-11q9-34 46-63M1485 721q-95-20-174 54l-65 41m134-86q-15-30-52-49" stroke="#382844" stroke-width="10"/>
    <path d="m0 187 91-78 73-47m1150 711 74-46" stroke="#9b698e" stroke-width="2"/>
  </g>
  <g>
    <use href="#blossom" transform="translate(44 117) rotate(17) scale(1.17)"/>
    <use href="#blossom" transform="translate(100 82) rotate(38) scale(.86)"/>
    <use href="#blossom" transform="translate(141 41) rotate(11) scale(1.12)"/>
    <use href="#blossom" transform="translate(183 76) scale(.7)"/>
    <use href="#blossom" transform="translate(215 9) rotate(13) scale(1.11)"/>
    <use href="#blossom" transform="translate(1376 737) scale(1.24)"/>
    <use href="#blossom" transform="translate(1328 685) rotate(18) scale(.72)"/>
    <use href="#blossom" transform="translate(1307 764) rotate(43)"/>
    <use href="#blossom" transform="translate(1255 795) scale(.8)"/>
  </g>
  <g fill="#f8dced" stroke="#ad72a7">
    <use href="#sakura-petal" transform="translate(299 155) rotate(122) scale(.53)"/>
    <use href="#sakura-petal" transform="translate(1109 235) rotate(35) scale(.55)"/>
    <use href="#sakura-petal" transform="translate(214 591) rotate(66) scale(.52)"/>
    <use href="#sakura-petal" transform="translate(1005 698) rotate(95) scale(.56)"/>
  </g>
  <path d="M1221 226l5-14 5 14 14 5-14 5-5 14-5-14-14-5ZM204 275l4-10 4 10 10 4-10 4-4 10-4-10-10-4Z" fill="#fff"/>
</svg>`;
