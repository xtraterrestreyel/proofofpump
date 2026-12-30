/* ============================================================
   NOT DAVE: 2,222 completely different people. All of them are Dave.
   Everything about guy number N comes from his number, so he is
   always the same guy with the same outfit, name and messages.
   ============================================================ */
const GUYS = (() => {
  const TOTAL = 2222;
  const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
  const L = (d, c, w = 1.5, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const O = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
  const star = (x, y, s, f) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-3.200l.950 2 2.2.3-1.6 1.5.4 2.2-1.950-1.050-1.950 1.050.4-2.2-1.6-1.5 2.2-.3z" fill="${f}"/>`;
  const SHO = 'M10 134Q8 76 50 76t40 58z', SKIN = '#e9b48f';
  const HAIR = P('M27 40q-2-24 23-24t23 24q-8-10-23-10t-23 10', '#3a2a20');

  /* ---------- Mustaches, eyewear, backgrounds: anyone can have any of these ---------- */
  const STACHE = {
    'The Classic': c => P('M38 63q12-9 12-2 0-7 12 2-7 5-12 1-5 4-12-1', c),
    'The Handlebar': c => P('M30 58q6 10 20 3 14 7 20-3 0 13-20 8-20 5-20-8', c),
    'The Pencil': c => P('M33 64q9-6 17-2.5 8-3.5 17 2.5-9-1.5-17 0-8-1.5-17 0z', c),
    'The Horseshoe': c => P('M34 60q16-7 32 0v15h-6v-9H40v9h-6z', c),
    'The Walrus': c => P('M33 60q17-7 34 0 3 7-2 11-8-4-15-1-7-3-15 1-5-4-2-11', c) + L('M40 62v6M45 61v7M55 61v7M60 62v6', '#000', .7, 'opacity=".25"'),
    'Goatee Package': c => P('M33 63.500q9-6 17-2.5 8-3.5 17 2.5-9-1-17 0-8-1-17 0z', c) + P('M44 75h12l-6 8z', c),
    'Falling Off': c => `<g transform="rotate(17 38 62)">${P('M38 63q12-9 12-2 0-7 12 2-7 5-12 1-5 4-12-1', c)}</g>` + L('M62 59l4-2M63 62l4.5-.5', '#fff', 1.2, 'opacity=".8"'),
    'The Chevron': c => P('M35 67q2-10 15-10t15 10q-7-2.5-15-2.500t-15 2.500z', c),
    'The Curl': c => P('M50 61q-6-3-12 1-5 3-8 0 1 6 8 5 8-1 12-3 4 2 12 3 7 1 8-5-3 3-8 0-6-4-12-1z', c) + L('M30.5 62q-4-2-2.5-6 2-2.5 3.5 0M69.5 62q4-2 2.5-6-2-2.5-3.5 0', c, 1.7),
    'The Long Droop': c => P('M50 60q-9-4-15 2-3 5-2 21 3 1 4-1-1-12 2-15 4-3 11-3t11 3q3 3 2 15 1 2 4 1 1-16-2-21-6-6-15-2z', c),
    'The Full Beard': c => P('M28.5 53q-2 34 21.5 35 23.5-1 21.5-35-2 8-6 8-7-6-15.5-1-8.5-5-15.5 1-4 0-6-8zM41 68.500q9-3 18 0-1 6-9 6t-9-6z', c, 'fill-rule="evenodd"'),
    'Upside Down': c => `<g transform="translate(0 124) scale(1 -1)">${P('M30 58q6 10 20 3 14 7 20-3 0 13-20 8-20 5-20-8', c)}</g>`,
    'Half Off': c => P('M50 60q-14-7-20-2 0 13 20 8z', c) + L('M52 61h13', '#c98f69', 1.4, 'stroke-dasharray="1.5 2"'),
    'Tag Still On': c => P('M38 63q12-9 12-2 0-7 12 2-7 5-12 1-5 4-12-1', c) + L('M61 63l6 4', '#17181c', .7) + P('M66 65.500l9 2.5-2 7-9-2.500z', '#fff', 'stroke="#17181c" stroke-width=".6"') + '<text x="69.5" y="72" text-anchor="middle" transform="rotate(15 69.5 70)" font-family="Arial" font-weight="800" font-size="4" fill="#c81e26" stroke="none">$2</text>',
    'A Caterpillar': () => [34, 39.5, 45, 50.5, 56, 61.5].map((x, i) => O(x, 62.5 - (i % 2) * 1.8, 3.6, i % 2 ? '#5da53c' : '#79c24f') + L(`M${x - 1} ${65.5 - (i % 2) * 1.8}v2.2`, '#3c6d26', .9)).join('') + O(66.5, 61.5, 4, '#5da53c') + O(68, 60.5, .9, '#17181c') + L('M65.5 58l-1-3.500M68 58l1.5-3', '#3c6d26', .9),
    'Drawn On': c => L('M37 64q6-6 12-1.500M63 64q-6-6-12-1.500M37 64q-3-1-3-4M63 64q3-1 3-4', '#1d4fa0', 1.9)
  };
  // fill and a thin darker edge, so light colors still show on his skin
  const DYE = { 'Dark Brown': ['#2b1d14', '#1a110b'], 'Black': ['#121316', '#000'], 'Ginger': ['#cf6420', '#8a3d0e'], 'Blond': ['#e0b03c', '#94690f'], 'Gray': ['#a4aab3', '#646b76'], 'White': ['#f4f5f7', '#8e96a1'], 'Hot Pink': ['#e8489a', '#96205c'], 'Money Green': ['#35a35c', '#17603a'] };
  const OWN = { 'Drawn On': 1, 'A Caterpillar': 1 };
  // how often each newer style turns up. The gags are the rare ones.
  const ADDED = { 'The Chevron': 5, 'The Curl': 5, 'The Long Droop': 5, 'The Full Beard': 5, 'Upside Down': 2, 'Half Off': 1, 'Tag Still On': 1, 'A Caterpillar': 1 };
  const NEW = Object.entries(ADDED).flatMap(([k, n]) => Array(n).fill(k)), FIRST = Object.fromEntries(Object.entries(STACHE).filter(([k]) => !ADDED[k]));
  const shades = (c, g = '#fff') => P('M29 43h42v4q-1 9-10 9t-10-8h-2q-1 8-10 8t-10-9z', c) + P('M34 45h5l-4 7zM56 45h5l-4 7z', g, 'opacity=".25"');
  const EYES = {
    'Standard Issue': () => shades('#17181c'),
    'Gold Aviators': () => P('M29 44h18v5q-1 9-9 9t-9-9zM53 44h18v5q-1 9-9 9t-9-9z', '#5a4312', 'stroke="#e0ac35" stroke-width="1.8"') + L('M46 45h8M46 48q4-2 8 0', '#e0ac35', 1.5) + P('M33 46h5l-4 7zM57 46h5l-4 7z', '#fff', 'opacity=".3"'),
    '3D Glasses': () => P('M28 42h44v14H53l-3-5-3 5H28z', '#fff', 'stroke="#c9d1da" stroke-width=".6"') + P('M31 45h14v8H31z', '#d8323a') + P('M55 45h14v8H55z', '#2b72c4'),
    'Round Ones': () => O(39, 49, 8, '#17181c') + O(61, 49, 8, '#17181c') + L('M47 48q3-2 6 0M29 47l2 1M71 47l-2 1', '#17181c', 1.8) + P('M35 45h4l-3 6zM57 45h4l-3 6z', '#fff', 'opacity=".25"'),
    'Hearts': () => P('M39 58q-13-8-9-14 5-4 9 1 4-5 9-1 4 6-9 14zM61 58q-13-8-9-14 5-4 9 1 4-5 9-1 4 6-9 14z', '#d8323a') + L('M47 47h6', '#d8323a', 2),
    'Cracked': () => shades('#17181c') + L('M58 44l3 4-2 2 4 5M61 48l5-2', '#dfe6ee', .8),
    'Green Candles': () => shades('#17181c', '#17181c') + P('M33 49h2v4h-2zM37 47h2v5h-2zM41 45h2v5h-2zM56 50h2v3h-2zM60 47h2v5h-2zM64 45h2v5h-2z', '#4bd684')
  };
  const candles = [[6, 70, 14], [20, 58, 18], [34, 62, 12], [66, 44, 20], [80, 30, 22], [94, 14, 26]];
  const BG = {
    'Beige': '#ead9bb', 'Blush': '#e8cdd6', 'Lavender': '#cfd2ec', 'Baby Blue': '#c7e0ef', 'Mint': '#c9e5d3', 'Butter': '#f0dd9c', 'Office Gray': '#cbd6e2', 'Peach': '#f3c9ae',
    'Deep Navy': '#1a2f52', 'Alarm Red': '#c81e26',
    'Going Up': ['#d5ecdd', () => candles.map(([x, y, h]) => P(`M${x - 4} ${y}h8v${h}h-8zM${x - .5} ${y - 5}h1v${h + 10}h-1z`, '#8fcfa8')).join('')],
    'Full Inbox': ['#d3deea', () => [[8, 40], [30, 30], [72, 30], [93, 40], [4, 66], [96, 66], [12, 90], [90, 90]].map(([x, y]) => P(`M${x - 7} ${y - 5}h14v10h-14z`, '#fff') + L(`M${x - 7} ${y - 5}l7 5 7-5`, '#9fb2c6', .9) + O(x + 7, y - 5, 2.2, '#c81e26')).join('')]
  };

  /* ---------- Costumes. T = how high the hat reaches, so he always fits under the bubble ---------- */
  const beard = (c, l) => P('M29 60q-1 42 21 48 22-6 21-48-8 9-21 5-13 4-21-5', c) + L('M40 76q2 14 6 22M60 76q-2 14-6 22M50 78v24', l, 1.3) + L('M29 61q-2-5-1-11M71 61q2-5 1-11', '#17181c', .9);
  const suit = (c, t = '#c81e26') => P(SHO, c) + P('M40 77l10 14 10-14', '#fff') + P('M48 85h4l2.5 26-4.5 6-4.5-6z', t) + L('M40 77l4 22 6 14M60 77l-4 22-6 14', '#000', .8, 'opacity=".35"');
  const HAT = {
    none: { T: 16, hair: 1, back: '', f: () => '' },
    cowboy: { n: 'cowboy hat', T: 2, hair: 1, f: c => P('M4 26q10 6 25 4 21-4 42 0 15 2 25-4-4 14-23 13-23-5-46 0-19 1-23-13', c) + P('M29 32q1-30 11-30 5 0 10 5 5-5 10-5 10 0 11 30-21-5-42 0', c) + P('M29 32q1-30 11-30 5 0 10 5 5-5 10-5 10 0 11 30-21-5-42 0', '#fff', 'opacity=".12"') + P('M29 32q21-5 42 0v-5q-21-5-42 0z', '#2f1c10') + star(50, 27, 1.3, '#e8b93c') },
    bun: { n: 'gray bun', T: 1, back: O(50, 11, 10.5, '#c9ccd2'), f: () => P('M24 47q-6-35 26-35t26 35q-4 3-6-2-1-13-9-13-6 4-11 0-5 4-11 0-8 0-9 13-2 5-6 2', '#d9dbe0') + L('M33 23q6-6 12-3M55 20q7-2 12 4', '#b7bac2', 1.4) + O(28, 58, 2.3, '#fff', 'stroke="#c9bfc6" stroke-width=".5"') + O(72, 58, 2.3, '#fff', 'stroke="#c9bfc6" stroke-width=".5"') },
    wizard: { n: 'wizard hat', T: -8, f: c => P('M28 31q9-16 19-37 3-3 6 0 9 22 19 37-22-7-44 0', c) + P('M16 33q34-13 68 0-2 7-7 6-27-9-54 0-5 1-7-6', c) + P('M16 33q34-13 68 0-2 7-7 6-27-9-54 0-5 1-7-6', '#000', 'opacity=".25"') + star(50, 13, 2, '#e8b93c') + star(42, 24, .9, '#e8b93c') + star(59, 23, .9, '#e8b93c') },
    bonnet: { n: 'baby bonnet', T: 9, f: c => P('M50 9c-29 0-33 26-30 46 2 9 8 14 12 14-5-10-5-20-3-30 5-9 37-9 42 0 2 10 2 20-3 30 4 0 10-5 12-14 3-20-1-46-30-46', c) + L('M29 38c5-9 37-9 42 0', '#fff', 3) + L('M29 38q-2 10 1 23M71 38q2 10-1 23', '#fff', 3) },
    helmet: { n: 'space helmet', T: 6, hair: 1, back: O(50, 48, 42, '#dfe6ee') + O(50, 48, 36, '#2b4468'), f: () => O(50, 48, 39, 'none', 'stroke="#e6ecf2" stroke-width="6"') + O(50, 48, 42, 'none', 'stroke="#b4c1cf" stroke-width=".8"') + L('M21 36q5-14 17-19', '#fff', 4, 'opacity=".6"') },
    pirate: { n: 'pirate hat', T: 9, hair: 1, f: () => P('M10 36q4-16 22-19 18-15 36 0 18 3 22 19-20-12-40-12T10 36', '#1d1f26') + L('M10 36q4-16 22-19 18-15 36 0 18 3 22 19', '#e8b93c', 2) + P('M44.5 17q0-5 5.5-5t5.5 5q0 3-2 4v3h-7v-3q-2-1-2-4', '#fff') + O(47.5, 17, 1.3, '#1d1f26') + O(52.5, 17, 1.3, '#1d1f26') },
    scrub: { n: 'surgical cap', T: 13, f: c => P('M25 39q-2-26 25-26t25 26q-25-9-50 0', c) + L('M25 39q25-9 50 0', '#000', 2.5, 'opacity=".22"') },
    crown: { n: 'crown', T: 2, hair: 1, f: () => P('M26 32l-4-23 14 9 14-15 14 15 14-9-4 23q-24-7-48 0', '#e8b93c') + P('M26 32q24-7 48 0l1-5q-25-7-50 0z', '#c4922a') + O(22, 8, 2.6, '#c81e26') + O(50, 4, 2.8, '#c81e26') + O(78, 8, 2.6, '#c81e26') + O(50, 19, 3.2, '#2b62b0') + O(36, 22, 2, '#1a7f45') + O(64, 22, 2, '#1a7f45') },
    fedora: { n: 'fedora', T: 7, hair: 1, f: c => P('M28 32q0-24 12-25 5 1 10 5 5-4 10-5 12 1 12 25-22-5-44 0', c) + P('M12 34q38-13 76 0-1 6-8 4-30-8-60 0-7 2-8-4', c) + P('M28 32q22-5 44 0v-6q-22-5-44 0z', '#17181c') },
    clown: { n: 'rainbow wig', T: 10, back: O(24, 30, 13, '#3fa56a') + O(76, 30, 13, '#2b72c4') + O(20, 46, 11, '#e8b93c') + O(80, 46, 11, '#c81e26') + O(38, 21, 12, '#e8762c') + O(62, 21, 12, '#8d4fb3') + O(50, 20, 10, '#d8323a'), f: () => O(33, 26, 7.5, '#e8762c') + O(44, 22, 8, '#d8323a') + O(56, 22, 8, '#8d4fb3') + O(67, 26, 7.5, '#2b72c4') },
    robot: { n: 'cardboard box', T: 6, f: c => P('M22 16h56v70H22zM30 38v42h40V38q0-8-8-8H38q-8 0-8 8z', c, 'fill-rule="evenodd"') + P('M22 16h56v5H22z', '#fff', 'opacity=".25"') + L('M50 16v-7', '#6d7a88', 2) + O(50, 8.5, 2.7, '#c81e26') + O(18.5, 50, 4, '#9aa7b4') + O(81.5, 50, 4, '#9aa7b4') + '<text x="50" y="27.5" text-anchor="middle" font-family="monospace" font-weight="700" font-size="6.5" fill="#3b2a18">ROBOT</text>' },
    vampire: { n: 'widow’s peak', T: 13, f: () => P('M26 45q-6-32 24-32t24 32q-4-3-5-12-8-7-19 5-11-12-19-5-1 9-5 12', '#15161b') + L('M34 20q7-5 14-3', '#4a4e5c', 1.6) },
    viking: { n: 'horned helmet', T: 2, f: () => P('M27 27q-15 0-18-22 7 11 21 11zM73 27q15 0 18-22-7 11-21 11z', '#f1e6cf') + P('M25 37q-1-25 25-25t25 25q-25-8-50 0', '#8d99a6') + P('M25 37q25-8 50 0v-5q-25-8-50 0z', '#6c5130') + P('M47.5 12.200h5V29h-5z', '#6c5130') + [30, 40, 60, 70].map(x => O(x, 31.5, 1.2, '#e8b93c')).join('') },
    knight: { n: 'knight helmet', T: 0, back: P('M50 14Q44-4 70 3 90 8 86 34 78 18 58 16z', '#f0c531'), f: () => P('M24 80q-6-68 26-68t26 68l-8 5q4-26 1-43-19-6-38 0-3 17 1 43z', '#aab6c2') + P('M27 41q-3-19 23-24 26 5 23 24-23-9-46 0', '#8593a1') + L('M35 32q15-5 30 0M34 36q16-5 32 0', '#3b4754', 1.3) + O(26, 44, 2, '#5f6c79') + O(74, 44, 2, '#5f6c79') },
    hard: { n: 'hard hat', T: 9, hair: 1, f: c => P('M26 35q-1-26 24-26t24 26z', c) + P('M20 34q30-8 60 0 2 5-2 5-28-7-56 0-4 0-2-5', c) + P('M20 34q30-8 60 0 2 5-2 5-28-7-56 0-4 0-2-5', '#000', 'opacity=".14"') + P('M46 9h8v21h-8z', '#fff', 'opacity=".45"') },
    band: { n: 'sweatband', T: 16, hair: 1, f: c => P('M27 33q23-7 46 0v7q-23-7-46 0z', c) + P('M27 35.500q23-7 46 0v1.800q-23-7-46 0z', '#fff', 'opacity=".75"') },
    snorkel: { n: 'snorkel', T: 8, hair: 1, f: c => L('M56 75q22 8 23-14V12', '#2a3440', 6) + L('M56 75q22 8 23-14V12', c, 3.6) + P('M76 8h6v8h-6z', '#c81e26') + L('M27 41q4-3 9-3M73 41q-4-3-9-3', '#2a3440', 3) },
    santa: { n: 'santa hat', T: 3, f: c => P('M26 34Q28 5 52 4q26 0 33 27-10-9-16-8l4 11z', c) + P('M22 32q28-10 56 0 4 8-2 8-26-8-52 0-6 0-2-8', '#fff') + O(85, 33, 5.5, '#fff') },
    bucket: { n: 'bucket hat', T: 11, hair: 1, f: c => P('M30 32l4-19q16-5 32 0l4 19q-20-5-40 0', c) + P('M30 31q20-5 40 0 6 4 11 11-31-9-62 0 5-7 11-11', c) + P('M30 31q20-5 40 0 6 4 11 11-31-9-62 0 5-7 11-11', '#000', 'opacity=".16"') + L('M38 24q-3 5 1 6M52 21q-3 5 1 6M63 23q-3 5 1 6', '#e8edf2', 1.2) + O(38, 23, 1.7, '#c81e26') + O(52, 20, 1.7, '#e8b93c') + O(63, 22, 1.7, '#2b72c4') },
    straw: { n: 'straw hat', T: 9, hair: 1, f: () => P('M30 32q0-23 20-23t20 23z', '#e6c068') + P('M8 34q42-15 84 0 0 6-6 5-36-9-72 0-6 1-6-5', '#d9ad4e') + P('M30 32q20-6 40 0v-5q-20-6-40 0z', '#c81e26') + L('M36 20l4-5M44 17l3-5M56 17l-3-5M64 20l-4-5M18 34l6-2M82 34l-6-2', '#b98b32', 1) },
    postal: { n: 'mail cap', T: 9, hair: 1, f: c => P('M26 33q-6-20 24-24 30 4 24 24-24-7-48 0', c) + P('M27 33q23-7 46 0v-5q-23-7-46 0z', '#0b1c33') + P('M29 34q21-8 42 0-2 6-7 6-14-5-28 0-5 0-7-6', '#17181c') + P('M43.5 14h13v9h-13z', '#fff') + L('M43.5 14l6.5 5 6.5-5', '#c81e26', 1.2) },
    judge: { n: 'judge wig', T: 9, f: () => P('M22 88q-6-79 28-79t28 79q-8 3-10-3 4-22 1-44-19-10-38 0-3 22 1 44-2 6-10 3', '#eceef1') + [26, 38, 50, 62, 74].map(y => L(`M23 ${y}q3 4 6 0M71 ${y}q3 4 6 0`, '#bfc6ce', 1.4)).join('') + L('M34 20q5 4 10 0M56 20q5 4 10 0M45 15q5 4 10 0', '#bfc6ce', 1.4) },
    toque: { n: 'chef hat', T: -2, f: () => P('M30 33q-14-6-8-20 6-9 15-7 13-14 26 0 9-2 15 7 6 14-8 20z', '#fff') + P('M29 26q21-6 42 0v11q-21-6-42 0z', '#e9eef3') + L('M42 25l-2-9M50 24V12M58 25l2-9', '#ccd5de', 1.2) },
    tourist: { n: 'gift shop cap', T: 9, f: c => P('M27 35q-2-26 23-26t23 26q-23-7-46 0', '#fff') + P('M27 35q23-8 46 0 8 2 11 7-34-9-68 0 3-5 11-7', c) + '<text x="50" y="20" text-anchor="middle" font-family="Arial" font-weight="800" font-size="7" fill="#c81e26">I ♥</text><text x="50" y="28" text-anchor="middle" font-family="Arial" font-weight="800" font-size="7" fill="#0c2340">HERE</text>' },
    foil: { n: 'tinfoil hat', T: 0, f: () => P('M24 38L33 22 40 12 48 0l5 13 9 8 14 17-12-5-14 3-14-3z', '#c5ced8') + P('M33 22l7 14 0-24zM53 13l-3 22 12-14zM62 21l2 12 12 5z', '#9aa7b4') + P('M48 0l-8 12 10 6 3-5z', '#edf2f6') },
    cone: { n: 'traffic cone', T: 0, hair: 1, f: () => P('M35 33L46 2q4-3 8 0l11 31z', '#e8762c') + P('M41.5 15h17l2.5 7H39zM37.5 26h25l2 6h-29z', '#fff') + P('M20 32h60q3 0 3 4v4H17v-4q0-4 3-4', '#c95f1c') },
    beanie: { n: 'propeller hat', T: 1, hair: 1, f: () => P('M27 34q0-23 23-23v23z', '#c81e26') + P('M50 11q23 0 23 23H50z', '#2b72c4') + P('M38 14q-5 8-4 20h16V11q-7 0-12 3', '#e8b93c') + P('M50 11v23h16q1-12-4-20-5-3-12-3', '#3fa56a') + P('M25 32q25-6 50 0v5q-25-6-50 0z', '#0c2340') + L('M50 11V5', '#17181c', 2) + '<ellipse cx="39" cy="4.5" rx="11" ry="3" fill="#c81e26"/><ellipse cx="61" cy="4.5" rx="11" ry="3" fill="#2b72c4"/>' + O(50, 4.5, 2, '#e8b93c') },
    shade: { n: 'lampshade', T: 4, f: () => P('M35 4h30l14 34H21z', '#f3dfae') + P('M35 4h30l2 5H33z', '#d9b768') + L('M42 9l-8 28M50 9v28M58 9l8 28', '#d9b768', 1) + P('M22 35h56l1.5 4h-59z', '#c81e26') + [24, 32, 40, 48, 56, 64, 72].map(x => L(`M${x + 2} 39v3.5`, '#c81e26', 1.6)).join('') },
    chicken: { n: 'chicken head', T: 2, f: c => P('M40 14q-4-12 4-11 2-5 7 0 7-4 7 3 6 1 2 9z', '#c81e26') + P('M50 11c-27 0-31 25-28 45 2 12 9 20 15 24-7-12-8-26-6-40 6-9 32-9 38 0 2 14 1 28-6 40 6-4 13-12 15-24 3-20-1-45-28-45', c) + P('M40 30l10-5 10 5-10 9z', '#e8762c') + L('M40 30h20', '#b9551a', 1) + O(33, 24, 2.6, '#17181c') + O(67, 24, 2.6, '#17181c') },
    sheet: { n: 'bed sheet', T: 10, f: () => '' }
  };

  /* ---------- The cast ---------- */
  // k key, l label, hat, col = colors [body, hat], w = how common, b = body art, f = face art, wc = whisker color
  const CAST = [
    { k: 'suit', l: 'The Professional', hat: 'none', w: 3, col: [['#0c2340'], ['#3a3f4a'], ['#5a2430'], ['#1f4a3a']], b: c => suit(c[0]), jobs: ['Senior Partner', 'Head of Synergy', 'VP of Following Up'], first: ['Chad', 'Brad', 'Todd', 'Preston', 'Greg', 'Trent', 'Blake', 'Doug'] },
    { k: 'cowboy', l: 'The Cowboy', hat: 'cowboy', w: 3, col: [['#8a5a34', '#8a5028'], ['#46566b', '#4a3a30'], ['#6d3b2a', '#c9a26a'], ['#2f3a33', '#26282e']], b: c => P(SHO, c[0]) + P('M38 77l12 42 12-42', '#e9e1cf') + P('M31 75q19 9 38 0l-7 11-12 15-12-15z', '#c81e26') + [[41, 83], [50, 85], [59, 83], [46, 91], [54, 91]].map(([x, y]) => O(x, y, 1.2, '#fff')).join(''), jobs: ['Regional Outreach', 'Cattle and Calls', 'Frontier Marketing'], first: ['Dusty', 'Buck', 'Colt', 'Hank', 'Wyatt', 'Clint', 'Tex', 'Earl'] },
    { k: 'grandma', l: 'The Grandma', hat: 'bun', w: 3, col: [['#8d6aa0'], ['#5f8f8a'], ['#b5656f'], ['#6b7fae']], b: c => P(SHO, c[0]) + P('M38 78q12 16 24 0v50H38z', '#f3e9ee') + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => O(34 + i * 4, 80 + [0, 3, 5.5, 7, 7.5, 7, 5.5, 3, 0][i], 2.1, '#fff', 'stroke="#c9bfc6" stroke-width=".5"')).join(''), jobs: ['Senior Shill', 'Head of Guilt', 'Cookies and Calls'], first: ['Ethel', 'Gladys', 'Mildred', 'Doris', 'Agnes', 'Edna', 'Beatrice', 'Norma'] },
    { k: 'wizard', l: 'The Wizard', hat: 'wizard', w: 2, dye: ['White', 'Gray'], col: [['#4b3a8c', '#4b3a8c'], ['#23557a', '#23557a'], ['#2f6b4d', '#2f6b4d'], ['#7a2747', '#7a2747']], b: c => P(SHO, c[0]) + star(20, 104, 2, '#e8b93c') + star(80, 103, 2, '#e8b93c') + star(27, 92, 1.1, '#e8b93c') + star(74, 91, 1.1, '#e8b93c'), f: (c, d) => beard(d === 'Gray' ? '#b9bec6' : '#f1f2f4', d === 'Gray' ? '#8d949e' : '#cfd3da'), jobs: ['Head of Forecasting', 'Technical Analyst', 'Magic and Metrics'], first: ['Kevin the Wise', 'Merv', 'Alaric', 'Phil the Gray', 'Ozwald', 'Barnaby', 'Thaddeus', 'Larry the Vast'] },
    { k: 'baby', l: 'The Baby', hat: 'bonnet', w: 2, col: [['#8fc3e8', '#8fc3e8'], ['#f0a9bd', '#f0a9bd'], ['#f0d27a', '#f0d27a'], ['#9fd3ad', '#9fd3ad']], b: c => P(SHO, '#f3f6f9') + P('M33 78q17 13 34 0 7 26-17 28-24-2-17-28', c[0]) + '<text x="50" y="100" text-anchor="middle" font-family="Arial" font-weight="800" font-size="7" fill="#0c2340">2 SOL</text>', f: () => '<ellipse cx="50" cy="73" rx="8.5" ry="5" fill="#f2c94c"/>' + O(50, 73, 3, '#fff') + O(50, 80, 4.5, 'none', 'stroke="#c81e26" stroke-width="1.8"'), jobs: ['Junior Associate', 'Entry Level, Literally', 'Nap Coordinator'], first: ['Baby Steve', 'Lil Timmy', 'Baby Craig', 'Tiny Mike', 'Baby Doug', 'Lil Gary', 'Baby Frank', 'Wee Kyle'] },
    { k: 'astro', l: 'The Astronaut', hat: 'helmet', w: 2, col: [['#e9eef3'], ['#e87b2f'], ['#c9d6e6'], ['#3c4657']], b: c => P(SHO, c[0]) + P('M19 88q31 14 62 0l2 9q-33 13-66 0z', '#b8c4d1') + '<rect x="37" y="100" width="26" height="15" rx="2" fill="#0c2340"/>' + O(43, 106, 2, '#c81e26') + O(50, 106, 2, '#e8b93c') + O(57, 106, 2, '#3fa56a'), jobs: ['Moon Logistics', 'Launch Director', 'Orbital Sales'], first: ['Commander Rick', 'Buzz', 'Captain Neil', 'Major Tim', 'Cosmo', 'Orbit Joe', 'Commander Lou', 'Gus'] },
    { k: 'pirate', l: 'The Pirate', hat: 'pirate', w: 2, col: [['#7d1f26'], ['#24405e'], ['#3c5a3c'], ['#4a3357']], b: c => P(SHO, c[0]) + P('M37 78l13 46 13-46', '#f3efe4') + L('M40 88h20M42 95h16M44 102h12', '#0c2340', 2.5) + P('M10 110l80-8v7l-80 9z', '#5b3a20'), f: () => L('M28 35L73 61', '#111', 1.8) + '<ellipse cx="61" cy="49" rx="9.5" ry="8.5" fill="#111" stroke="#3a3f4a" stroke-width=".8"/>', jobs: ['Acquisitions', 'Treasury, Buried', 'Head of Plunder'], first: ['Captain Greg', 'One-Eye Walt', 'Salty Pete', 'Captain Linda', 'Barnacle Bob', 'Black Tooth Ted', 'Captain Neville', 'Soggy Jim'] },
    { k: 'surgeon', l: 'The Surgeon', hat: 'scrub', w: 2, col: [['#3f9c96', '#3f9c96'], ['#3d74b5', '#3d74b5'], ['#6e9a4c', '#6e9a4c'], ['#8a5da6', '#8a5da6']], b: c => P(SHO, c[0]) + P('M39 77l11 15 11-15', SKIN) + L('M35 79q-5 24 10 27M65 79q5 16-2 24', '#2a3440', 2.2) + O(62.5, 107, 4.5, '#aab6c2', 'stroke="#2a3440" stroke-width="1.5"'), f: () => P('M33 72q17-3 34 0l-3 12q-14 6-28 0z', '#e6f3f7') + L('M35 76h30M36 80h28', '#bcd6de', 1) + L('M33 73q-5-6-5-15M67 73q5-6 5-15', '#e6f3f7', 1.2), jobs: ['Chart Surgery', 'Liquidity Transplants', 'Intensive Shill Unit'], first: ['Dr. Mike', 'Dr. Allegedly', 'Dr. Stan', 'Dr. Phil Good', 'Dr. Norm', 'Dr. Pending', 'Dr. Wes', 'Dr. Internet'] },
    { k: 'king', l: 'The King', hat: 'crown', w: 1, col: [['#8f1c2c'], ['#3b2c70'], ['#1f4f7a'], ['#25613f']], b: c => P(SHO, c[0]) + P('M17 90q33-22 66 0l5 14q-38-19-76 0z', '#fbf8f1') + [[27, 88], [38, 84], [50, 83], [62, 84], [73, 88], [22, 96], [78, 96]].map(([x, y]) => P(`M${x} ${y}l1.6 4.500h-3.200z`, '#222')).join('') + O(50, 104, 5, '#e8b93c'), jobs: ['Chief Executive Promoter', 'Monarch of Marketing', 'Royal Treasurer, Self'], first: ['King Brad IV', 'King Gary', 'King Reginald', 'King Todd II', 'King Leonard', 'King Kyle the Loud', 'King Craig', 'King Bartholomew'] },
    { k: 'ghost', l: 'The Ghost', hat: 'sheet', w: 1, col: [['#f6f8fb'], ['#dcefe2'], ['#e3dff3'], ['#f7e2e6']], jobs: ['Follow-Ups', 'Afterlife Support', 'Unfinished Business'], first: ['Not Dave', 'Boo-regard', 'Casual Ghost', 'Phantom Phil', 'The Late Larry', 'Spooky Glenn', 'Definitely a Ghost', 'Ghost of Greg'] },
    { k: 'detective', l: 'The Detective', hat: 'fedora', w: 2, col: [['#b08d57', '#8f7146'], ['#5b6470', '#4b535e'], ['#6b5a49', '#54463a'], ['#3d4a43', '#323d37']], b: c => P(SHO, c[0]) + P('M40 77l10 14 10-14', '#fff') + P('M48.5 85h3l2 25h-7z', '#17181c') + P('M36 74l14 26-15 14-13-29zM64 74L50 100l15 14 13-29z', c[0]) + L('M36 74l14 26-15 14-13-29M64 74L50 100l15 14 13-29', '#000', .9, 'opacity=".35"'), jobs: ['Private Investigator', 'Missing Replies Unit', 'Lead Generation'], first: ['Sam', 'Jack Clue', 'Inspector Ron', 'Murray', 'Inspector Hal', 'Inspector Neil', 'Frank Lee'] },
    { k: 'clown', l: 'The Clown', hat: 'clown', w: 2, col: [['#e8b93c'], ['#5fb5d8'], ['#e07ba0'], ['#7cc48f']], b: c => P(SHO, c[0]) + [28, 39, 50, 61, 72].map((x, i) => O(x, 84 + [0, 4, 5.5, 4, 0][i], 7.5, i % 2 ? '#fff' : '#c81e26')).join('') + O(50, 104, 4, '#2b72c4') + O(50, 117, 4, '#3fa56a'), f: () => O(50, 58.5, 5.2, '#d8323a') + O(48.3, 56.7, 1.5, '#fff', 'opacity=".6"'), jobs: ['Chief Technical Officer', 'Investor Relations', 'Honk Operations'], first: ['Giggles', 'Bozwell', 'Mr. Honk', 'Pippin', 'Chuckles', 'Uncle Wobble', 'Squeaky Ron', 'Sir Laughs'] },
    { k: 'robot', l: 'The Robot', hat: 'robot', w: 1, col: [['#b98d58', '#c79a63'], ['#a9b4bf', '#c3ccd5'], ['#a8834f', '#b98d58'], ['#8f9ca8', '#aab6c2']], b: c => P('M8 134V92q0-7 7-7h70q7 0 7 7v42z', c[0]) + P('M30 94h40v22H30z', '#17324f') + L('M34 110l8-6 7 4 9-10 8-2', '#4bd684', 1.8) + O(20, 98, 2.6, '#c81e26') + O(20, 107, 2.6, '#3fa56a') + L('M78 96v14M82 96v14', '#000', 1.2, 'opacity=".35"'), jobs: ['Totally Automated Outreach', 'Not A Bot, A Robot', 'Engagement Unit'], first: ['Unit 4471', 'Greg-3000', 'Bot-Tony', 'Model T', 'Shillbot', 'Robo Rob', 'Unit 2', 'Mecha Carl'] },
    { k: 'vampire', l: 'The Vampire', hat: 'vampire', w: 2, col: [['#17181c'], ['#3a1220'], ['#1d2747'], ['#2c2140']], b: c => P('M14 122Q4 84 14 58l22 28h28l22-28q10 26 0 64z', '#8f1c2c') + P(SHO, c[0]) + P('M40 77l10 14 10-14', '#fff') + P('M50 91l-9-5v10zM50 91l9-5v10z', '#c81e26'), f: () => P('M45 73l1.5 5 1.5-4.300zM52 73.700l1.5 4.3 1.5-5z', '#fff'), jobs: ['Night Shift', 'Liquidity Drainage', 'Overnight Outreach'], first: ['Count Kevin', 'Vlad-ish', 'Count Discount', 'Count Me In', 'Nosfer-Todd', 'Lord Dennis', 'Count Backwards', 'Vince'] },
    { k: 'viking', l: 'The Viking', hat: 'viking', w: 2, dye: ['Ginger', 'Ginger', 'Blond', 'Gray', 'Dark Brown'], col: [['#6b5a49'], ['#4d5b52'], ['#59422f'], ['#5a4a5e']], b: c => P(SHO, c[0]) + P('M12 104q0-24 26-28l12 10 12-10q26 4 26 28-14-12-38-12t-38 12', '#cbb89b') + L('M20 92l3 6M30 86l3 6M70 86l-3 6M80 92l-3 6', '#a08a68', 1.6), f: (c, d) => P('M29 62q-2 26 21 40 23-14 21-40-8 8-21 5-13 3-21-5', DYE[d][0]) + L('M42 76q2 10 6 16M58 76q-2 10-6 16', DYE[d][1], 1.3), jobs: ['Raids', 'Aggressive Growth', 'Longship Logistics'], first: ['Olaf', 'Sven', 'Bjorn Yesterday', 'Erik the Read', 'Ragnar', 'Leif Me Alone', 'Gunnar', 'Thorbert'] },
    { k: 'knight', l: 'The Knight', hat: 'knight', w: 2, col: [['#c81e26'], ['#2b5fa8'], ['#3c7d52'], ['#e0ac35']], b: c => P(SHO, '#93a1af') + P('M34 80q16 12 32 0l4 54H30z', c[0]) + P('M46 94h8v8h8v8h-8v12h-8v-12h-8v-8h8z', '#fff') + O(18, 98, 8, '#b4c0cc') + O(82, 98, 8, '#b4c0cc'), jobs: ['Honor and Outreach', 'Quest Department', 'Sworn Promoter'], first: ['Sir Dennis', 'Sir Pumpalot', 'Sir Reginald', 'Sir Vance', 'Sir Kevin', 'Sir Osis', 'Sir Render', 'Sir Cumspect'] },
    { k: 'builder', l: 'The Builder', hat: 'hard', w: 3, col: [['#e8762c', '#f0c531'], ['#c9d83a', '#fff'], ['#e8762c', '#3d74b5'], ['#c9d83a', '#c81e26']], b: c => P(SHO, '#46566b') + P('M22 82q12-6 18-6l10 16 10-16q6 0 18 6l4 52H18z', c[0]) + P('M24 102h52v7H24zM29 80h7v54h-7zM64 80h7v54h-7z', '#eef2c9'), jobs: ['Foundation Specialist', 'Always Building', 'Community Construction'], first: ['Bob-ish', 'Big Tony', 'Lou', 'Sal', 'Mick', 'Rusty', 'Gus', 'Two Hammers'] },
    { k: 'gym', l: 'The Gym Guy', hat: 'band', w: 3, col: [['#c81e26', '#c81e26'], ['#2b72c4', '#fff'], ['#17181c', '#4bd684'], ['#e8b93c', '#17181c']], b: c => P('M6 134Q2 82 36 78h28q34 4 30 56z', SKIN) + P('M33 78q17 24 34 0l6 5q-2 24 2 51H25q4-27 2-51z', c[0]) + L('M20 96q-4 10-2 20M80 96q4 10 2 20', '#c98f69', 1.6), jobs: ['Head of Pumps', 'Gains Department', 'Volume Trainer'], first: ['Chet', 'Brock', 'Big Kyle', 'Tank', 'Flex', 'Rex', 'Swole Paul', 'Bryce'] },
    { k: 'scuba', l: 'The Diver', hat: 'snorkel', w: 2, col: [['#17181c', '#e8b93c'], ['#24405e', '#e8762c'], ['#1f4f4a', '#4bd684'], ['#3a2c4d', '#e07ba0']], b: c => P(SHO, c[0]) + L('M50 82v52', c[1], 2.5) + P('M14 96q10-12 16-15v53H12zM86 96q-10-12-16-15v53h18z', c[1], 'opacity=".9"'), jobs: ['Whale Relations', 'Deep Liquidity', 'Dip Specialist'], first: ['Marlin', 'Finn', 'Captain Damp', 'Sandy', 'Moist Carl', 'Jacques-ish', 'Coral', 'Bubbles'] },
    { k: 'santa', l: 'The Santa', hat: 'santa', w: 1, dye: ['White'], col: [['#c81e26', '#c81e26'], ['#1f6b45', '#1f6b45'], ['#2b5fa8', '#2b5fa8'], ['#a8762c', '#a8762c']], b: c => P(SHO, c[0]) + P('M44 90h12v44H44z', '#fff') + P('M8 114h84v9H8z', '#17181c') + P('M43 112h14v13H43z', '#e8b93c'), f: () => beard('#fff', '#d5dbe2'), jobs: ['Seasonal Outreach', 'Gifts and Deposits', 'North Pole Sales'], first: ['Mall Santa Ron', 'Saint Rick', 'Santa, Allegedly', 'Kris Cringe', 'Nick from Sales', 'Santa Number 2', 'Father Discount', 'Off-Season Santa'] },
    { k: 'fisher', l: 'The Fisherman', hat: 'bucket', w: 2, col: [['#8a8f5a', '#9aa06a'], ['#4d6a86', '#5d7d9c'], ['#a5744a', '#b98a5e'], ['#5c6b55', '#6e8066']], b: c => P(SHO, '#e4ddca') + P('M20 84q12-7 19-7l6 57H14zM80 84q-12-7-19-7l-6 57h31z', c[0]) + P('M22 104h15v12H22zM63 104h15v12H63z', '#000', 'opacity=".2"') + L('M70 92l8 4M70 97l7 2', '#c81e26', 1.5), jobs: ['Phishing, With an F', 'Lure Marketing', 'Big Catch Division'], first: ['Gil', 'Old Walt', 'Bobber Bill', 'Trout Mike', 'Cap’n Ed', 'Rod', 'Bass Master Ken', 'Lenny'] },
    { k: 'farmer', l: 'The Farmer', hat: 'straw', w: 3, col: [['#3d6fa8'], ['#46566b'], ['#7a5a3a'], ['#3f7a52']], b: c => P(SHO, '#d5564f') + L('M22 90h56M18 102h64M34 78v56M66 78v56', '#fff', 1.5, 'opacity=".5"') + P('M31 96h38v38H31z', c[0]) + P('M30 79l7-2 3 22h-7zM70 79l-7-2-3 22h7z', c[0]) + O(36.5, 99, 2, '#e8b93c') + O(63.5, 99, 2, '#e8b93c'), jobs: ['Airdrop Farming', 'Yield Department', 'Organic Growth'], first: ['Old Jed', 'Farmer Dale', 'Cletus', 'Uncle Roy', 'Merle', 'Otis', 'Farmer Gene', 'Virgil'] },
    { k: 'mail', l: 'The Mailman', hat: 'postal', w: 3, col: [['#5b87b5', '#24405e'], ['#7a8fa5', '#3a3f4a'], ['#5f9484', '#1f4a3a'], ['#a07a5a', '#5a3a28']], b: c => P(SHO, c[0]) + P('M39 77l11 12 11-12 4 7-9 9-6-5-6 5-9-9z', c[0], 'stroke="#fff" stroke-width=".9"') + L('M24 84l50 44', '#6b4528', 6) + P('M56 104h20v13H56z', '#fff') + L('M56 104l10 8 10-8', '#c81e26', 1.3), jobs: ['Direct Messages', 'Special Delivery', 'Return to Sender'], first: ['Pete', 'Postal Paul', 'Norm', 'Route 9 Ray', 'Stan', 'Parcel Marcel', 'Walter', 'Zip Cody'] },
    { k: 'judge', l: 'The Judge', hat: 'judge', w: 1, col: [['#17181c'], ['#7d1f26'], ['#24405e'], ['#3b2c50']], b: c => P(SHO, c[0]) + P('M43 78h14l5 28q-12 6-24 0z', '#fff') + L('M47 82l-2 22M53 82l2 22', '#ccd5de', 1.2) + P('M36 77l-4 57M64 77l4 57', 'none') + L('M36 78l-5 50M64 78l5 50', '#000', 1.2, 'opacity=".4"'), jobs: ['Legal, Kind Of', 'Court of Public DMs', 'Final Verdicts'], first: ['Judge Randy', 'Judge Me Not', 'Judge Harold', 'Your Honor Steve', 'Judge Gavel', 'Judge Milton', 'The Dishonorable Al', 'Judge Judah-ish'] },
    { k: 'local', l: 'The Local', hat: 'tourist', w: 2, col: [['#2f8f9d', '#2f8f9d'], ['#d0574b', '#d0574b'], ['#5b8f4e', '#5b8f4e'], ['#d98a2b', '#d98a2b']], b: c => P(SHO, c[0]) + [[22, 98, '#fff'], [36, 108, '#f8c9d4'], [64, 107, '#fff'], [78, 97, '#f8c9d4'], [27, 88, '#f8c9d4'], [73, 88, '#fff']].map(([x, y, f]) => [0, 72, 144, 216, 288].map(a => O((x + 3 * Math.cos(a / 57.3)).toFixed(1), (y + 3 * Math.sin(a / 57.3)).toFixed(1), 2.2, f)).join('') + O(x, y, 1.6, '#e8b93c')).join('') + P('M40 77l10 14 10-14', SKIN) + L('M34 79L45 98M66 79L55 98', '#17181c', 1.8) + P('M39 97h22v14H39z', '#2a2f38') + O(50, 104, 5, '#8fa3ba') + O(50, 104, 2.6, '#17181c'), jobs: ['Local Expert', 'Regional Native', 'Tours and Deposits'], first: ['Local Larry', 'Gary from Here', 'Native Nate', 'Your Neighbor Ned', 'Hometown Hal', 'Vacation Vern', 'Resident Rick', 'Around Here Al'] },
    { k: 'insider', l: 'The Insider', hat: 'foil', w: 2, col: [['#59663f'], ['#4b535e'], ['#6b5a49'], ['#5a4a5e']], b: c => P(SHO, c[0]) + P('M37 78l13 18 13-18', '#d8d2bf') + P('M20 98h17v13H20zM63 98h17v13H63z', '#000', 'opacity=".2"') + L('M20 102h17M63 102h17', '#fff', .8, 'opacity=".4"'), jobs: ['Head of Truth', 'Leaks Department', 'Bunker Operations'], first: ['Agent Kyle', 'Deep Cover Dale', 'Anonymous Andy', 'The Source', 'Foil Bill', 'Truth Doug', 'Mister X', 'Whistle Glenn'] },
    { k: 'cone', l: 'The Traffic Expert', hat: 'cone', w: 2, col: [['#2a3440', '#e8762c'], ['#24405e', '#c9d83a'], ['#3c5a3c', '#e8762c'], ['#5a2430', '#c9d83a']], b: c => P(SHO, c[0]) + P('M24 82l10-4 32 34-10 6zM76 82l-10-4-32 34 10 6z', c[1]) + P('M27.5 81l3.5-1.5 32 34-4 2z', '#fff', 'opacity=".75"'), jobs: ['Website Traffic', 'Lane Management', 'Congestion Specialist'], first: ['Conrad', 'Merge Marv', 'Lane', 'Detour Dan', 'Yield Yancy', 'Honkin Hank', 'Toll Booth Tom', 'Rush Hour Russ'] },
    { k: 'intern', l: 'The Intern', hat: 'beanie', w: 2, col: [['#e8b93c', '#c81e26'], ['#7cc48f', '#fff'], ['#5fb5d8', '#e8762c'], ['#e07ba0', '#fff']], b: c => P(SHO, c[0]) + P('M18 100h64l2 9H16zM13 116h74v9H12z', c[1]) + P('M37 84h26v14H37z', '#fff', 'stroke="#c9d1da" stroke-width=".5"') + '<text x="50" y="89.5" text-anchor="middle" font-family="Arial" font-weight="800" font-size="4" fill="#c81e26">HELLO</text><text x="50" y="95.5" text-anchor="middle" font-family="Arial" font-weight="800" font-size="4.8" fill="#0c2340">NOT DAVE</text>', jobs: ['Unpaid Intern', 'Coffee and Calls', 'Assistant to the Assistant'], first: ['Timmy', 'New Guy Neil', 'Jeremy', 'Summer Intern Scott', 'Kyle', 'Trainee Trevor', 'Nephew Matt', 'Copy Room Corey'] },
    { k: 'lamp', l: 'The Life of the Party', hat: 'shade', w: 1, col: [['#5a2f6b'], ['#17181c'], ['#1f4f7a'], ['#8f1c2c']], b: c => P(SHO, c[0]) + P('M36 77l14 30 14-30', '#fff') + L('M30 80q20 40 42 4', '#e8b93c', 2.5) + L('M28 86q20 42 46 2', '#d8323a', 2) + L('M32 78q18 30 38 2', '#4bd684', 1.8), jobs: ['Vibes', 'Afterparty Planning', 'Head of Woo'], first: ['Fun Kevin', 'Conga Carl', 'DJ Uninvited', 'Party Pat', 'Confetti Chuck', 'Woo Guy', 'Plus One Paul', 'Lampy'] },
    { k: 'chicken', l: 'The Mascot', hat: 'chicken', w: 1, col: [['#f3c531', '#f3c531'], ['#f4f5f7', '#f4f5f7'], ['#c9743a', '#c9743a'], ['#8fc3e8', '#8fc3e8']], b: c => P(SHO, c[0]) + L('M24 100q5 6 10 0M40 108q5 6 10 0M56 104q5 6 10 0M70 98q4 5 8 0M34 90q4 5 8 0M58 90q4 5 8 0', '#000', 1.6, 'opacity=".28"'), jobs: ['Brand Mascot', 'Free Range Outreach', 'Coop Relations'], first: ['Clucky', 'Nugget', 'Big Bawk', 'Drumstick Dan', 'Egg Greg', 'Rooster Ron', 'Not a Chicken', 'Peck'] }
  ];
  const BY = Object.fromEntries(CAST.map(c => [c.k, c]));
  // Guys who never change, no matter what else does
  const KEEP = { 388: { k: 'clown', name: 'Pippin Trustworthy', sign: 'Pippin', job: 'Honk Operations', col: 2, stache: 'Tag Still On', dye: 'Dark Brown', eyes: 'Standard Issue', bg: 'Alarm Red', hat: 'clown', mix: null, rare: 'Uncommon' } };

  const LAST = ['Pumpwell', 'von Trending', 'Organic', 'Notabot', 'McShill', 'Depositson', 'Volumez', 'Whaleston', 'Legitman', 'Realperson', 'Trustworthy', 'Pumperton', 'Moonsworth', 'Verifiedson', 'Outreachy', 'DeLiquidity', 'Notdave', 'Candlewick', 'Bagsworth', 'McDeposit', 'Whitelistman', 'Pumpernickel', 'Shillington', 'Rugsby', 'Gainsborough', 'Holderness', 'Checkdeem', 'Copewell', 'Marketson', 'von Volume'];
  const ONE = {
    no: 1, c: { k: 'dave', l: 'No Disguise' }, name: 'Dave', job: 'Every department', stache: 'None. Exposed.', eyes: 'Redacted', bg: 'Office Gray', col: ['#0c2340'], hat: 'none', mix: null, rare: 'One of one',
    says: ['You were never supposed to see me.', 'My name is Dave. I mean, it is not.', 'It was all me. The grandma too.', 'Dev, please check DM. It is lonely.', 'I am all 50,000 members.', 'I do not even own a mustache.', 'Delete this. {s} SOL. Please.'.replace('{s}', '2'), 'There are 2,221 others. No there are not.']
  };

  /* ---------- Building one guy from his number ---------- */
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const all = [ONE], looks = new Set(), finals = new Set(), sets = new Set(), names = new Set(['Dave', ...Object.values(KEEP).map(x => x.name)]);
  const deck = CAST.flatMap(c => Array(c.w).fill(c));
  const odds = (r, o) => { const k = Object.keys(o); let t = r() * k.reduce((a, x) => a + (WT[x] || 6), 0); for (const x of k) if ((t -= WT[x] || 6) < 0) return x; return k[0]; };
  const WT = { 'Standard Issue': 22, 'Hearts': 3, 'Green Candles': 2, 'Falling Off': 3, 'Drawn On': 2, 'Alarm Red': 3, 'Going Up': 2, 'Full Inbox': 2 };
  const HATS = Object.keys(HAT).filter(h => !['none', 'sheet', 'robot', 'toque', 'helmet', 'chicken'].includes(h));
  for (let no = 2; no <= TOTAL; no++) {
    const r = rng(no * 7919 + 17), pk = a => a[Math.floor(r() * a.length)], some = (a, n) => { a = [...a]; const o = []; while (n-- && a.length) o.push(a.splice(Math.floor(r() * a.length), 1)[0]); return o; };
    const kept = KEEP[no], c = kept ? BY[kept.k] : no <= CAST.length + 1 ? CAST[no - 2] : pk(deck);
    let g, sig; do {
      const mix = !['ghost', 'robot', 'astro'].includes(c.k) && r() < .05 ? pk(HATS.filter(h => h !== c.hat)) : null;
      g = { no, c, col: pk(c.col), stache: odds(r, FIRST), eyes: odds(r, EYES), bg: odds(r, BG), hat: mix || c.hat, mix };
      sig = [c.k, c.col.indexOf(g.col), g.stache, g.eyes, g.bg, g.hat].join();
    } while (looks.has(sig)); looks.add(sig);
    let nm, sg; do { sg = pk(c.first); nm = sg + ' ' + pk(LAST); } while (names.has(nm)); names.add(nm);
    if (c.k === 'ghost' && no <= CAST.length + 1) nm = sg = 'Not Dave';
    const r2 = rng(no * 104729 + 5), pk2 = a => a[Math.floor(r2() * a.length)];
    if (r2() < .5) { const n = pk2(NEW); if (!(n === 'The Full Beard' && (c.dye || ['baby', 'surgeon', 'chicken'].includes(c.k)))) g.stache = n; }
    const hue = () => c.dye ? pk2(c.dye) : pk2(['Dark Brown', 'Dark Brown', 'Dark Brown', 'Dark Brown', 'Black', 'Black', 'Black', 'Ginger', 'Ginger', 'Ginger', 'Blond', 'Blond', 'Blond', 'Gray', 'Gray', 'Gray', 'White', 'White', r2() < .5 ? 'Hot Pink' : 'Money Green']);
    do { if (g.dye && c.dye) g.bg = pk2(Object.keys(BG)); g.dye = hue(); } while (finals.has(sig = [c.k, c.col.indexOf(g.col), g.stache, g.dye, g.eyes, g.bg, g.hat].join())); finals.add(sig);
    g.name = nm; g.sign = sg; g.job = pk(c.jobs); g.rare = mix(g); if (kept) Object.assign(g, kept, { col: c.col[kept.col] });
    const fill = t => t.replace(/\{(\w)\}/g, (_, k) => k === 's' ? pk([.5, 1, 2, 2, 2, 2, 3, 5]) : pk([3, 9, 14, 27, 41, 112])), T = LINES[c.k];
    do g.says = [pk(T.open), ...some(T.pitch, 4), ...some(T.back, 3), pk(T.deny)]; while (sets.has(sig = [...g.says].sort().join('|'))); sets.add(sig);
    g.says = g.says.map(fill);
    all.push(g);
  }
  function mix(g) { return g.mix ? 'Wrong Hat' : g.c.w === 1 ? 'Rare' : ['Hearts', 'Green Candles', 'Drawn On', 'Falling Off', 'A Caterpillar', 'Tag Still On', 'Half Off', 'Hot Pink', 'Money Green'].some(x => g.eyes === x || g.stache === x || (g.dye === x && !OWN[g.stache])) ? 'Uncommon' : 'Common'; }

  /* ---------- Drawing ---------- */
  function person(g) {
    const tash = () => { const [f, e] = DYE[g.dye] || DYE['Dark Brown']; return `<g stroke="${e}" stroke-width=".7" stroke-linejoin="round">${STACHE[g.stache](f)}</g>`; };
    if (g.c.k === 'ghost') return P('M4 134q4-36 16-62 2-62 30-62t30 62q12 26 16 62z', g.col[0]) + L('M26 82q-5 20-7 44M39 92v36M62 90q3 18 1 38M75 84q5 18 7 42', '#000', 2, 'opacity=".13"') + EYES[g.eyes]() + tash() + L('M29 44q-6-2-9 1M71 44q6-2 9 1', '#17181c', 1.5);
    const h = HAT[g.hat], dave = g.c.k === 'dave';
    return (h.back || '') + (dave ? suit('#0c2340') : g.c.b(g.col)) + `<rect x="28" y="22" width="44" height="58" rx="21" fill="${SKIN}"/>` + (h.hair ? HAIR : '')
      + (dave ? P('M24 41h52v15H24z', '#000') + '<text x="50" y="51.5" text-anchor="middle" font-family="monospace" font-weight="700" font-size="7.5" fill="#fff">REDACTED</text>' : EYES[g.eyes]()) + L('M44 71q6 4 12 0', '#8a4b32', 2.3) + (g.c.f ? g.c.f(g.col, g.dye) : '') + (dave ? '' : tash()) + h.f(g.mix ? '#5b4a7a' : g.col[1] || g.col[0]);
  }
  /* room = how much of the top is left free for the bubble */
  /* Behind him: a soft spotlight, plus a shadow around his outline, so matching colors never swallow him */
  let uid = 0, LOOK = 'B';
  const lit = (art, id, cy) => {
    const [glow, dark, blur, rim] = { 0: [0, 0, 1, 0], A: [.38, 0, 1, 0], B: [.42, .42, 1.6, 0], C: [.42, .35, 1.4, .8] }[LOOK];
    if (!glow) return ['', art];
    return [`<defs><radialGradient id="s${id}" cx=".5" cy="${cy}" r=".62"><stop offset="0" stop-color="#fff" stop-opacity="${glow}"/><stop offset=".55" stop-color="#fff" stop-opacity="${glow * .5}"/><stop offset="1" stop-color="#000" stop-opacity=".1"/></radialGradient>`
      + `<filter id="f${id}" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">${rim ? `<feMorphology in="SourceAlpha" operator="dilate" radius="${rim}" result="o"/><feFlood flood-color="#fff"/><feComposite in2="o" operator="in" result="w"/>` : ''}<feGaussianBlur in="${rim ? 'o' : 'SourceAlpha'}" stdDeviation="${blur}" result="b"/><feFlood flood-color="#0a1524" flood-opacity="${dark}"/><feComposite in2="b" operator="in" result="d"/><feMerge><feMergeNode in="d"/>${rim ? '<feMergeNode in="w"/>' : ''}<feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="100" height="100" fill="url(#s${id})"/>`, dark ? `<g filter="url(#f${id})">${art}</g>` : art];
  };
  function art(g, room = 25.5) {
    const bg = BG[g.bg], T = HAT[g.hat].T, s = Math.min((93 - room) / (80 - T), 1.08), y = room - T * s, flat = typeof bg === 'string';
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${flat ? bg : bg[0]}"/>${flat ? '' : bg[1]()}${lit(`<g transform="translate(${50 - 50 * s} ${y}) scale(${s})">${person(g)}</g>`, ++uid, .56).join('')}</svg>`;
  }
  const face = g => { const bg = BG[g.bg]; return `<svg viewBox="17 8 66 66" aria-hidden="true"><rect x="17" y="8" width="66" height="66" fill="${typeof bg === 'string' ? bg : bg[0]}"/>${lit(`<g transform="translate(7.5 9) scale(.85)">${person(g)}</g>`, ++uid, .42).join('')}</svg>`; };
  const hatName = g => g.mix ? 'Borrowed ' + HAT[g.mix].n : null;

  /* ---------- The card: bubble on the front, badge on the back ---------- */
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const traits = g => [['Employee', `No. ${String(g.no).padStart(4, '0')}`], ['Disguise', g.c.l], g.mix ? ['Hat', hatName(g)] : ['Relation', 'None to the others'], ['Mustache', g.no === 1 || OWN[g.stache] ? g.stache : g.dye + ' ' + g.stache.replace('The ', '')], ['Eyewear', g.eyes], ['Background', g.bg]];
  function card(g) {
    const box = el('div', 'guy-card'), inner = el('div', 'gc-in'), a = el('div', 'gc-front'), b = el('div', 'gc-back');
    let at = Math.floor(Math.random() * g.says.length);
    a.innerHTML = art(g); const bub = el('div', 'gc-bub'), line = el('span'); bub.append(line); a.append(bub);
    const show = () => { line.textContent = g.says[at]; bub.classList.toggle('long', g.says[at].length > 40); };
    const fill = () => {
      if (b.firstChild) return;
      const top = el('div', 'gb-top'); top.append(el('i'), el('b', '', 'Proof of Pump'));
      const mid = el('div', 'gb-mid'), ph = el('div', 'gb-ph'), who = el('div', 'gb-who'); ph.innerHTML = art(g, 10);
      who.append(el('strong', '', g.name), el('span', '', g.job), el('em', '', g.no === 1 ? 'Is this Dave? Yes.' : 'Is this Dave? No.')); mid.append(ph, who);
      const dl = el('dl'); for (const [k, v] of traits(g)) { const d = el('div'); d.append(el('dt', '', k), el('dd', '', v)); dl.append(d); }
      const sg = el('div', 'gb-sign'), nm = el('p'); if (g.no > 1) nm.append(el('s', '', 'Dave'), ' '); nm.append(el('u', '', g.sign || 'Dave')); sg.append(nm, el('small', '', 'Signature'), el('span', 'gb-rare r-' + g.rare.split(' ')[0].toLowerCase(), g.rare));
      b.append(top, mid, dl, sg);
    };
    const talk = () => { if (g.says.length > 1) at = (at + 1) % g.says.length; show(); bub.classList.remove('pop'); void bub.offsetWidth; bub.classList.add('pop'); };
    const flip = v => { fill(); box.classList.toggle('flipped', v); const on = box.classList.contains('flipped'); a.inert = on; b.inert = !on; return on; };
    b.inert = true; show(); inner.append(a, b); box.append(inner);
    return { box, talk, flip, isFlipped: () => box.classList.contains('flipped') };
  }

  /* ---------- Random without repeats, even across refreshes ---------- */
  const seen = { get(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } } };
  function shuffle(a) { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.floor(Math.random() * i--); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  return { all, traits, CAST, STACHE, DYE, look: v => { LOOK = v; }, art, face, card, shuffle, seen, total: TOTAL };
})();
