'use strict';
// Settings live in config.js.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FONT = '"Libre Franklin",Arial,sans-serif';
const C = { navy: '#0c2340', navy2: '#163456', red: '#c81e26', green: '#1a7f45', ink: '#17263a', line: '#d3dae3', sky: '#e8eef5' };

/* ---------- The one guy ---------- */
const STACHES = [
  'M38 63q12-9 12-2 0-7 12 2-7 5-12 1-5 4-12-1',
  'M30 58q6 10 20 3 14 7 20-3 0 13-20 8-20 5-20-8',
  'M31 63q10-6 19-3 9-3 19 3-9-1-19 0-10-1-19 0zM45 76h10l-5 9z',
  'M34 60q16-7 32 0v15h-6v-9H40v9h-6z',
  ''
];
const guy = (m, bg = '#cbd6e2') => `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${bg}"/><path d="M14 100q4-24 36-24t36 24" fill="#0c2340"/><path d="M42 76l8 10 8-10" fill="#fff"/><rect x="28" y="22" width="44" height="58" rx="21" fill="#e9b48f"/><path d="M27 40q-2-24 23-24t23 24q-8-10-23-10t-23 10" fill="#3a2a20"/><path d="M29 43h42v4q-1 9-10 9t-10-8h-2q-1 8-10 8t-10-9z" fill="#17181c"/><path d="${STACHES[m]}" fill="#2b1d14"/><path d="M44 71q6 4 12 0" stroke="#8a4b32" stroke-width="2.5" fill="none"/></svg>`;

const CLIENTS = [
  [0, 'I sent 2 SOL and received a thumbs up. Best money I have ever spent.', 'Chad Pumpwell', 'Founder, project no longer available'],
  [1, 'He is not a scammer. I asked him directly and he said no.', 'Baron von Trending', 'Unrelated European investor'],
  [2, 'My chart went up. Then the other thing. But first, up.', 'Definitely Kevin', 'Independent verifier'],
  [3, 'I have never met the other three people on this page.', 'Rick Organic', 'Community of 50,000']
];
for (const [m, q, n, r] of CLIENTS) {
  const d = el('div', 'client'); d.innerHTML = guy(m);
  const x = el('div'), c = el('cite'); c.append(el('b', '', n), r); x.append(el('blockquote', '', q), c); d.append(x); $('#clients').append(d);
}

/* ---------- Inbox that never clears ---------- */
const PITCHES = ['Dev, check DM', 'I have proof of pump', 'My community is 50k strong, all organic', 'I can get you trending, just 2 SOL', 'Pay after pump (deposit first)', 'Not a scam ser, ask anyone', 'Dev why you ignore me', 'Last chance dev', 'Hello dev, nice project, what is it', 'I pumped the last one 400x, now deleted', 'I have 14 alpha groups waiting', 'Dev I am outside', 'gm dev, serious offer', 'Your marketing is weak ser', 'I can bring whales', 'Dev?', 'Send 0.5 SOL to start the pump', 'Trust me I am verified'];
const NAMES = ['PumpKing_Real', 'CryptoMarkus', 'Alpha.Whale.HQ', 'NotABot4471', 'MarketingGod', 'TrendingPro', 'RealPumpKing2', 'SerCalls', 'GemHunter_VIP', 'OrganicDave'];
let unread = 99;
// Senders come from guys.js. Nobody repeats until most of them have had a turn, and a line waits for 500 others first, even after a refresh.
const recentGuys = GUYS.seen.get('pop-guys').slice(-1500), recentLines = GUYS.seen.get('pop-lines').slice(-500);
let queue = [], threads = [];
function nextGuy() {
  if (!queue.length) queue = GUYS.shuffle(GUYS.all.filter(g => !recentGuys.includes(g.no) && !threads.some(t => t.g === g)));
  if (!queue.length) { recentGuys.length = 0; return nextGuy(); }
  const g = queue.pop(); if (!freshLines(g).length) return nextGuy(); recentGuys.push(g.no); if (recentGuys.length > 1500) recentGuys.shift(); GUYS.seen.set('pop-guys', recentGuys); return g;
}
const lineKey = s => s.replace(/[\d.]+/g, '#');   // "2 SOL" and "3 SOL" count as the same line
const freshLines = g => g.says.filter(s => !recentLines.includes(lineKey(s)));
function nextLine(t) {
  const left = freshLines(t.g).filter(s => !t.used.includes(s)), s = t.used.length ? left[0] : pick(left);
  if (!s) return null;
  t.used.push(s); recentLines.push(lineKey(s)); if (recentLines.length > 500) recentLines.shift(); GUYS.seen.set('pop-lines', recentLines); return s;
}
function bump() {
  unread += 1 + Math.floor(Math.random() * 3);
  $$('[data-badge]').forEach(b => { b.textContent = unread; b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
  document.title = `(${unread}) Dev, check DM | Proof of Pump`;
}
function top_(t) { const ul = $('#inboxList'); ul.prepend(t.li); while (ul.children.length > 7) { const old = ul.lastChild; threads = threads.filter(q => q.li !== old); old.remove(); } }
function addDM(quiet) {
  // Half the time, someone who already wrote tries again
  const again = !quiet && Math.random() < .5 ? pick(threads.filter(t => !t.busy && freshLines(t.g).some(s => !t.used.includes(s)))) : null;
  if (again) {
    const t = again; t.busy = true; t.p.textContent = 'typing...'; t.p.className = 'typing'; top_(t);
    setTimeout(() => { const s = nextLine(t); t.busy = false; t.p.className = ''; if (s) t.p.textContent = s; t.n.textContent = t.used.length; t.n.hidden = false; bump(); }, calm ? 0 : 900);
    return;
  }
  const g = nextGuy(), li = el('li'), a = el('a'), t = { g, li, used: [], n: el('i', '', '1'), p: el('p') };
  a.href = 'nfts.html#' + g.no; a.innerHTML = GUYS.face(g); t.n.hidden = true; t.p.textContent = nextLine(t);
  a.append(el('b', '', g.name), t.n, t.p); li.append(a); threads.push(t); top_(t); bump();
}
for (let i = 0; i < 6; i++) addDM(true);
setInterval(() => { if (!document.hidden && !$('#stage').open) addDM(); }, calm ? 9000 : 2600);
const flood = () => { for (let i = 0; i < 5; i++) setTimeout(() => addDM(true), i * 110); };
$('#markRead').onclick = e => { e.target.textContent = pick(['Nice try', 'They noticed', 'Now they know you are online']); flood(); setTimeout(() => e.target.textContent = 'Mark all as read', 2200); };
$('[data-more]').onclick = () => { $('#top').scrollIntoView(); flood(); };

/* ---------- Token links ---------- */
$$('[data-ticker]').forEach(e => e.textContent = CONFIG.ticker);
if (CONFIG.contract) {
  $('#ca').textContent = CONFIG.contract; const b = $('#copyCa'); b.hidden = false;
  b.onclick = async () => { try { await navigator.clipboard.writeText(CONFIG.contract); b.textContent = 'Copied'; } catch { b.textContent = 'Select it by hand'; } };
}
for (const [id, u] of [['lx', CONFIG.xUrl], ['ltg', CONFIG.telegramUrl]]) if (/^https:\/\//.test(u)) { $('#' + id).href = u; $('#' + id).hidden = false; }

/* ---------- Leaderboards ---------- */
const LB = {
  global: !!(CONFIG.supabaseUrl && CONFIG.supabaseKey),
  req(path, opt = {}) {
    const h = { apikey: CONFIG.supabaseKey, 'Content-Type': 'application/json', ...opt.headers };
    if (CONFIG.supabaseKey.startsWith('eyJ')) h.Authorization = 'Bearer ' + CONFIG.supabaseKey;
    return fetch(CONFIG.supabaseUrl.replace(/\/$/, '') + '/rest/v1/' + path, { ...opt, headers: h }).then(r => { if (!r.ok) throw Error(r.status); return r; });
  },
  local: g => store.get('pop_' + g, []),
  async top(g, since) {
    if (this.global) return (await this.req(`scores?game=eq.${g}${since ? '&created_at=gte.' + new Date(since).toISOString() : ''}&select=name,score&order=score.desc,created_at.asc&limit=10`)).json();
    return this.local(g).filter(r => (r.t || 0) >= since).slice(0, 10);
  },
  async submit(g, name, score) {
    if (this.global) return this.req('scores', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ game: g, name, score }) });
    store.set('pop_' + g, [...this.local(g), { name, score, t: Date.now() }].sort((a, b) => b.score - a.score).slice(0, 200));
  }
};
/* ---------- Visitor and certificate counters ---------- */
const Count = {
  // Only the real website counts, so previews and tests never inflate the numbers.
  on: LB.global && /^(www\.)?proofofpump\.dev$/.test(location.hostname),
  source() {
    const from = (new URLSearchParams(location.search).get('from') || '').toLowerCase();
    if (['pumpfun', 'x', 'telegram'].includes(from)) return from;
    let h = ''; try { h = new URL(document.referrer).hostname.replace(/^www\./, ''); } catch {}
    if (!h || h === 'proofofpump.dev') return 'direct';
    return /(^|\.)pump\.fun$/.test(h) ? 'pumpfun' : /^(x\.com|t\.co|twitter\.com)$/.test(h) ? 'x' : /(^|\.)(t\.me|telegram\.org)$/.test(h) ? 'telegram' : 'other';
  },
  add(kind) { return this.on ? LB.req('rpc/bump', { method: 'POST', body: JSON.stringify({ p_kind: kind, p_source: this.source() }) }) : Promise.resolve(); },
  // Counts the certificate and lets the Telegram bot announce it. keepalive lets it finish even if the page closes.
  certificate(game, name, score) {
    if (!this.on) return Promise.resolve();
    return LB.req('rpc/issue_certificate', { method: 'POST', keepalive: true, body: JSON.stringify({ p_game: game, p_name: name, p_score: score, p_source: this.source() }) }).catch(() => this.add('certificate_' + game));
  },
  // Certificates that could not be counted wait here and are tried again on the next visit
  owe(c) { store.set('pop_owed', [...store.get('pop_owed', []), c].slice(-20)); },
  async payUp() {
    const owed = store.get('pop_owed', []); if (!this.on || !owed.length) return; store.set('pop_owed', []);
    for (const c of owed) await this.certificate(...c).catch(() => this.owe(c));
  },
  async show() {
    if (!LB.global) return;
    try {
      const t = await (await LB.req('rpc/totals', { method: 'POST', body: '{}' })).json();
      $('#liveLabel').textContent = CONFIG.counterLabel; $('#liveVisitors').textContent = Number(t.visitors).toLocaleString(); $('#liveCerts').textContent = Number(t.certificates).toLocaleString(); $('#liveSplit').replaceChildren(...Object.entries(GAMES).map(([id, g]) => { const s = el('span', '', g.name + ' '); s.append(el('strong', '', Number(t[id] || 0).toLocaleString())); return s; })); $('#live').hidden = false;
    } catch {}
  },
  async start() {
    const jobs = [this.add('view')];
    if (this.on && !store.get('pop_seen', false)) jobs.push(this.add('visitor').then(() => store.set('pop_seen', true)));
    await Promise.allSettled(jobs); await this.payUp(); this.show();
  }
};
// Daily boards restart at midnight UTC, weekly boards at midnight UTC on Monday.
const DAY = 864e5, WEEK = 7 * DAY, MON = 4 * DAY; // 5 January 1970 was a Monday
let period = 'all', drawId = 0, resetAt = 0;
const since = (now = Date.now()) => period === 'day' ? Math.floor(now / DAY) * DAY : period === 'week' ? Math.floor((now - MON) / WEEK) * WEEK + MON : 0;
function tick() {
  if (period === 'all') { $('#boardTimer').textContent = 'Never resets. This goes on your permanent record.'; return; }
  let s = Math.ceil((resetAt - Date.now()) / 1000); if (s <= 0) { drawBoards(); return; }
  const d = Math.floor(s / 86400), p = n => String(n).padStart(2, '0'); s %= 86400;
  $('#boardTimer').replaceChildren('Records shredded in ', el('b', '', `${d ? d + 'd ' : ''}${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`));
}
$$('#periods button').forEach(b => b.onclick = () => { period = b.dataset.p; $$('#periods button').forEach(x => x.setAttribute('aria-pressed', x === b)); drawBoards(); });
setInterval(() => { if (!document.hidden && period !== 'all') tick(); }, 1000);
async function drawBoards() {
  const me = ++drawId, from = since(), when = { day: ' today', week: ' this week', all: '' }[period]; resetAt = from + (period === 'day' ? DAY : WEEK); tick();
  $('#boardNote').textContent = LB.global ? 'Top ten developers worldwide.' : 'Scores are currently saved on this device only.';
  const out = await Promise.all(Object.entries(GAMES).map(async ([id, g]) => {
    const d = el('div', 'board'); d.append(el('h4', '', g.name));
    try {
      const rows = await LB.top(id, from);
      if (!rows.length) d.append(el('p', '', `Nobody has completed this module${when}. HR has been notified.`));
      else { const ol = el('ol'); rows.forEach((r, i) => { const li = el('li'); li.append(el('span', '', i + 1), el('b', '', r.name), el('span', '', Number(r.score).toLocaleString())); ol.append(li); }); d.append(ol); }
    } catch { d.append(el('p', '', 'The leaderboard did not load. Refresh to try again.')); }
    return d;
  }));
  if (me === drawId) $('#boards').replaceChildren(...out);
}

/* ---------- Sound ---------- */
let ac, muted = store.get('pop_mute', false);
function beep(f = 440, d = .08, type = 'square', to = f, v = .05) {
  if (muted) return;
  try {
    ac ??= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
    o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d);
  } catch {}
}

/* ---------- Drawing helpers ---------- */
const box = (g, x, y, w, h, r, fill) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); if (fill) { g.fillStyle = fill; g.fill(); } };
const txt = (g, s, x, y, size, color, align = 'left', weight = 600) => { g.font = `${weight} ${size}px ${FONT}`; g.fillStyle = color; g.textAlign = align; g.textBaseline = 'alphabetic'; g.fillText(s, x, y); };
function wrap(g, s, x, y, w, size, lh, color, max = 3) {
  g.font = `600 ${size}px ${FONT}`; let line = '', n = 0;
  for (const word of s.split(' ')) { const t = line ? line + ' ' + word : word; if (g.measureText(t).width > w && line) { txt(g, line, x, y + n * lh, size, color); line = word; if (++n >= max) return; } else line = t; }
  txt(g, line, x, y + n * lh, size, color);
}
function face(g, x, y, r, shill) {
  g.save(); g.translate(x, y); g.scale(r / 20, r / 20);
  g.fillStyle = shill ? '#e9b48f' : '#ffd766'; g.beginPath(); g.arc(0, 0, 20, 0, 7); g.fill();
  if (shill) {
    g.fillStyle = '#3a2a20'; g.beginPath(); g.arc(0, 0, 20, Math.PI * 1.08, Math.PI * 1.92); g.fill();
    g.fillStyle = '#17181c'; g.fillRect(-16, -6, 32, 3); g.fillRect(-14, -5, 12, 8); g.fillRect(2, -5, 12, 8);
    g.fillStyle = '#2b1d14'; g.beginPath(); g.ellipse(-5, 8, 7, 3, .25, 0, 7); g.ellipse(5, 8, 7, 3, -.25, 0, 7); g.fill();
  } else {
    g.fillStyle = C.ink; g.beginPath(); g.arc(-7, -4, 2.6, 0, 7); g.arc(7, -4, 2.6, 0, 7); g.fill();
    g.strokeStyle = C.ink; g.lineWidth = 2.6; g.beginPath(); g.arc(0, 2, 9, .3, Math.PI - .3); g.stroke();
  }
  g.restore();
}
function floaters() {
  const a = [];
  return {
    add: (s, x, y, c = '#fff', size = 22) => a.push({ s, x, y, c, size, t: 0 }),
    update(dt) { for (const f of a) { f.t += dt; f.y -= 46 * dt; } while (a.length && a[0].t > .9) a.shift(); },
    draw(g) { for (const f of a) { g.globalAlpha = Math.max(0, 1 - f.t / .9); g.lineWidth = 5; g.strokeStyle = C.navy; g.font = `800 ${f.size}px ${FONT}`; g.textAlign = 'center'; g.strokeText(f.s, f.x, f.y); txt(g, f.s, f.x, f.y, f.size, f.c, 'center', 800); } g.globalAlpha = 1; }
  };
}

/* ============================================================
   GAME 1: DM DEFENDER
   ============================================================ */
function Defender(api) {
  const W = 480, H = 640, CW = 220, CH = 126, MAX = 10, items = Array(8).fill(null), fx = floaters();
  const HOLDERS = ['Love the project!', 'Found a typo on the site', 'Just bought, here for fun', 'Can I make fan art?', 'gm everyone', 'How do I add it to my wallet?'];
  let t = 0, next = .3, inbox = 0, combo = 0, slow = 0, shake = 0, blocked = 0;
  const pos = i => [14 + (i % 2) * (CW + 12), 84 + Math.floor(i / 2) * (CH + 10)];
  const G = {
    w: W, h: H, score: 0, demo() { PITCHES.slice(0, 6).forEach((q, i) => { const real = i === 2; items[i + (i > 4)] = { kind: real ? 'real' : 'shill', hp: 1, life: 2 - i * .2, max: 2, age: 1, name: real ? 'Real holder' : NAMES[i], text: real ? HOLDERS[0] : q }; }); inbox = 3; combo = 13; },
    update(dt) {
      fx.update(dt); shake = Math.max(0, shake - dt); slow = Math.max(0, slow - dt); t += dt;
      const s = slow ? .45 : 1; next -= dt * s;
      if (next <= 0) {
        next = Math.max(.2, .9 - t * .008) * rnd(.75, 1.25);
        const free = items.map((v, i) => v ? -1 : i).filter(i => i >= 0);
        if (free.length) {
          const r = Math.random(), kind = r < .03 && t > 12 ? 'ban' : r < .08 && t > 8 ? 'coffee' : r < .29 ? 'real' : 'shill';
          const hp = kind === 'shill' && t > 14 && Math.random() < .22 ? 2 : 1, life = Math.max(.85, 2.7 - t * .018) * (hp > 1 ? 1.45 : 1);
          items[pick(free)] = { kind, hp, life, max: life, age: 0, name: kind === 'real' ? 'Real holder' : pick(NAMES), text: kind === 'real' ? pick(HOLDERS) : pick(PITCHES) };
        }
      }
      items.forEach((m, i) => {
        if (!m) return; m.age += dt; m.life -= dt * s;
        if (m.life > 0) return; items[i] = null; const [x, y] = pos(i);
        if (m.kind === 'shill') { inbox++; combo = 0; shake = .2; beep(170, .16, 'sawtooth', 90); fx.add('Delivered', x + CW / 2, y + 70, '#ff8a8f'); }
        if (m.kind === 'real') G.score += 5;
      });
      if (inbox >= MAX) api.end(`Your inbox is full. You blocked ${blocked} promoters, and the next one is already typing.`);
    },
    down(px, py) {
      const i = items.findIndex((m, i) => { const [x, y] = pos(i); return m && px >= x && px <= x + CW && py >= y && py <= y + CH; });
      if (i < 0) return; const m = items[i], [x, y] = pos(i), cx = x + CW / 2, cy = y + 66;
      if (m.kind === 'real') { items[i] = null; inbox += 2; combo = 0; shake = .3; beep(220, .3, 'sawtooth', 60); fx.add('That was a real holder!', cx, cy, '#ff8a8f', 18); return; }
      if (m.kind === 'coffee') { items[i] = null; slow = 5; beep(500, .2, 'sine', 900); fx.add('Coffee! DMs slowed', cx, cy, '#ffd766', 19); return; }
      if (m.kind === 'ban') { let n = 0; items.forEach((q, j) => { if (q && q.kind !== 'real') { if (q.kind === 'shill') n++; items[j] = null; } }); blocked += n; G.score += 30 + n * 20; inbox = Math.max(0, inbox - 2); beep(120, .35, 'square', 700); fx.add('BAN HAMMER', W / 2, 330, '#ffd766', 40); return; }
      if (--m.hp > 0) { m.text = 'Dev why you ignore me'; m.life = Math.max(m.life, 1); m.age = 0; beep(300, .06); return; }
      items[i] = null; combo++; blocked++; const mult = Math.min(5, 1 + Math.floor(combo / 6)); G.score += 10 * mult;
      beep(420 + mult * 90, .07, 'square', 200); fx.add(`Blocked +${10 * mult}`, cx, cy);
    },
    draw(g) {
      g.fillStyle = C.navy2; g.fillRect(0, 0, W, H); g.save(); if (shake && !calm) g.translate(rnd(-4, 4), rnd(-4, 4));
      txt(g, 'Inbox', 14, 30, 17, '#fff'); for (let i = 0; i < MAX; i++) box(g, 72 + i * 24, 15, 20, 18, 3, i < inbox ? '#ff5a62' : '#3a5676');
      const mult = Math.min(5, 1 + Math.floor(combo / 6)); txt(g, `x${mult}`, W - 14, 34, 28, mult > 1 ? '#ffd766' : '#8fa3ba', 'right', 800);
      txt(g, slow ? 'Caffeinated. Everything is slower.' : 'Block promoters. Leave real holders alone.', 14, 62, 16, '#c4d0de', 'left', 500);
      items.forEach((m, i) => {
        const [x, y] = pos(i); box(g, x, y, CW, CH, 5, '#102c4b'); if (!m) return;
        const k = calm ? 1 : Math.min(1, m.age / .12); g.save(); g.translate(x + CW / 2, y + CH / 2); g.scale(k, k); g.translate(-CW / 2, -CH / 2);
        const col = { shill: C.red, real: C.green, coffee: '#8a5a1c', ban: '#5b3fa6' }[m.kind];
        box(g, 0, 0, CW, CH, 5, '#fff'); box(g, 0, 0, CW, 32, 5, col); g.fillRect(0, 20, CW, 12);
        if (m.kind === 'coffee' || m.kind === 'ban') { txt(g, m.kind === 'ban' ? 'Admin tools' : 'Kitchen', 10, 22, 15, '#fff'); txt(g, m.kind === 'ban' ? 'BAN ALL' : 'COFFEE', CW / 2, 82, 32, col, 'center', 800); }
        else { txt(g, m.name, 10, 22, 15, '#fff'); face(g, 30, 66, 20, m.kind === 'shill'); wrap(g, m.text, 60, 58, CW - 68, 17, 20, C.ink); if (m.hp > 1) txt(g, 'x2', CW - 8, 22, 16, '#fff', 'right', 800); }
        g.fillStyle = C.line; g.fillRect(0, CH - 6, CW, 6); g.fillStyle = col; g.fillRect(0, CH - 6, CW * Math.max(0, m.life / m.max), 6); g.restore();
      });
      fx.draw(g); g.restore();
    }
  };
  return G;
}

/* ============================================================
   GAME 2: DEV RUN
   ============================================================ */
function DevRun(api) {
  const W = 640, H = 520, GY = 420, PX = 96, fx = floaters();
  let t = 0, dist = 0, bonus = 0, y = 0, vy = 0, jumps = 0, held = false, caf = 0, gap = 500, sinceCoffee = 0, things = [], dead = false;
  const LINES = ['Dev check DM', 'Proof of pump ser', 'Just 2 SOL', '50k organic', 'Dev?', 'Pay after pump', 'Ser pls'];
  const jump = () => { if (jumps < 2) { vy = jumps ? -700 : -840; jumps++; held = true; beep(jumps > 1 ? 520 : 380, .1, 'square', 700); } };
  const G = {
    w: W, h: H, score: 0,
    down: jump, up() { held = false; },
    key(k, d) { if (k === ' ' || k === 'ArrowUp' || k === 'w') d ? jump() : held = false; },
    update(dt) {
      t += dt; fx.update(dt); caf = Math.max(0, caf - dt); sinceCoffee += dt;
      const sp = Math.min(820, 300 + t * 7); dist += sp * dt;
      vy += (held && vy < 0 ? 2050 : 3300) * dt; y += vy * dt; if (y >= 0) { y = 0; vy = 0; jumps = 0; }
      gap -= sp * dt;
      if (gap <= 0) {
        const r = Math.random();
        if (sinceCoffee > 16 && r < .3) { things.push({ k: 'coffee', x: W + 40, y: -100, w: 32, h: 34 }); sinceCoffee = 0; gap = sp * .8; }
        else if (t > 8 && r < .3) { things.push({ k: 'dm', x: W + 40, y: -132, w: 50, h: 34 }); gap = sp * rnd(.95, 1.5); }
        else {
          const n = t > 14 && Math.random() < .35 ? 2 : 1; things.push({ k: 'guy', n, x: W + 40, y: -66, w: 36 * n, h: 66, line: pick(LINES) });
          if (Math.random() < .55) for (let i = 0; i < 3; i++) things.push({ k: 'candle', x: W + 10 + 18 * n + i * 38, y: -150 - (i === 1 ? 22 : 0), w: 16, h: 36 });
          gap = sp * rnd(.95, 1.7);
        }
      }
      for (const o of things) {
        o.x -= sp * (o.k === 'dm' ? 1.12 : 1) * dt; if (o.gone) continue;
        const good = o.k === 'coffee' || o.k === 'candle', p = good ? -10 : 7;
        if (PX + 34 - p > o.x && PX + p < o.x + o.w && y - 64 + p < o.y + o.h && y - p > o.y) {
          if (o.k === 'candle') { o.gone = 1; bonus += 25; beep(800, .06, 'sine', 1200); fx.add('+25', o.x, GY + o.y, '#1a7f45'); }
          else if (o.k === 'coffee') { o.gone = 1; caf = 4.5; beep(400, .3, 'sine', 1100); fx.add('CAFFEINATED', W / 2, 150, '#ffd766', 32); }
          else if (caf) { o.gone = 1; bonus += 50; beep(140, .15, 'square', 60); fx.add('Blocked +50', o.x, GY - 90); }
          else if (!dead) { dead = true; api.end(`You ran ${Math.floor(dist / 10)} meters and then opened the DM. It was a price list.`); }
        }
      }
      things = things.filter(o => o.x > -120 && !o.gone); G.score = Math.floor(dist / 10) + bonus;
    },
    draw(g) {
      g.fillStyle = C.sky; g.fillRect(0, 0, W, H);
      for (const [f, wd, c, base] of [[.12, 74, '#d2dde9', 150], [.3, 54, '#b9c9da', 90]]) { const off = dist * f, a = Math.floor(off / wd); for (let i = a; i < a + W / wd + 2; i++) { const h = base + ((Math.sin(i * 12.9898) * 43758.5) % 1 + 1) % 1 * 110; g.fillStyle = c; g.fillRect(i * wd - off, GY - h, wd - 8, h); g.fillStyle = 'rgba(255,255,255,.45)'; for (let r = 14; r < h - 12; r += 26) { g.fillRect(i * wd - off + 10, GY - h + r, 10, 10); g.fillRect(i * wd - off + wd - 28, GY - h + r, 10, 10); } } }
      g.fillStyle = C.navy; g.fillRect(0, GY, W, H - GY); g.fillStyle = '#35527a'; for (let i = 0; i < 9; i++) g.fillRect(((i * 90 - dist) % 810 + 810) % 810 - 90, GY + 18, 44, 5);
      txt(g, t < 5 ? 'Tap or press space to jump. Tap again in the air.' : 'Route to launch', W / 2, H - 32, 18, '#c4d0de', 'center', 500);
      for (const o of things) {
        const oy = GY + o.y;
        if (o.k === 'guy') {
          for (let i = 0; i < o.n; i++) { const x = o.x + i * 36 + 18; box(g, x - 15, oy + 30, 30, 26, 5, C.red); g.fillStyle = C.ink; g.fillRect(x - 11, oy + 54, 8, 12); g.fillRect(x + 3, oy + 54, 8, 12); box(g, x - 25, oy + 33, 12, 18, 2, '#17181c'); face(g, x, oy + 16, 16, true); }
          g.font = `600 15px ${FONT}`; const w = g.measureText(o.line).width + 18, bx = o.x + o.w / 2 - w / 2; box(g, bx, oy - 34, w, 26, 5, '#fff'); g.beginPath(); g.moveTo(bx + w / 2 - 6, oy - 9); g.lineTo(bx + w / 2, oy - 1); g.lineTo(bx + w / 2 + 6, oy - 9); g.fill(); txt(g, o.line, bx + w / 2, oy - 16, 15, C.ink, 'center');
        } else if (o.k === 'dm') { box(g, o.x, oy, o.w, o.h, 3, '#fff'); g.strokeStyle = C.red; g.lineWidth = 3; g.strokeRect(o.x, oy, o.w, o.h); g.beginPath(); g.moveTo(o.x, oy); g.lineTo(o.x + o.w / 2, oy + 19); g.lineTo(o.x + o.w, oy); g.stroke(); g.fillStyle = C.red; g.beginPath(); g.arc(o.x + o.w, oy, 10, 0, 7); g.fill(); txt(g, '1', o.x + o.w, oy + 5, 14, '#fff', 'center', 800); }
        else if (o.k === 'candle') { g.fillStyle = C.green; g.fillRect(o.x + 6, oy, 4, o.h); g.fillRect(o.x, oy + 8, 16, 20); }
        else { box(g, o.x, oy + 8, 24, 26, 3, '#8a5a1c'); g.strokeStyle = '#8a5a1c'; g.lineWidth = 4; g.beginPath(); g.arc(o.x + 25, oy + 20, 7, -1.5, 1.5); g.stroke(); g.lineWidth = 2; for (const q of [7, 16]) { g.beginPath(); g.moveTo(o.x + q, oy + 4); g.quadraticCurveTo(o.x + q + 5, oy - 2, o.x + q, oy - 8); g.stroke(); } }
      }
      const x = PX, py = GY + y, s = y < 0 ? .7 : Math.sin(dist / 17);
      if (caf) { g.fillStyle = 'rgba(255,190,50,.45)'; g.beginPath(); g.arc(x + 17, py - 34, 46 + Math.sin(t * 20) * 3, 0, 7); g.fill(); }
      g.strokeStyle = '#2f4a6b'; g.lineWidth = 8; g.lineCap = 'round'; for (const q of [s, -s]) { g.beginPath(); g.moveTo(x + 17, py - 22); g.lineTo(x + 17 + q * 13, py - 4); g.stroke(); } g.lineCap = 'butt';
      box(g, x + 3, py - 46, 28, 27, 7, '#1c5da8'); g.fillStyle = '#1c5da8'; g.beginPath(); g.arc(x + 17, py - 52, 17, 0, 7); g.fill(); g.fillStyle = '#e9b48f'; g.beginPath(); g.arc(x + 21, py - 51, 11, 0, 7); g.fill();
      g.fillStyle = C.ink; g.fillRect(x + 20, py - 55, 3, 5); g.fillRect(x + 27, py - 55, 3, 5); g.fillRect(x + 21, py - 46, 7, 2); box(g, x + 22, py - 40, 20, 14, 2, '#9fb0c3');
      fx.draw(g);
    }
  };
  return G;
}

/* ============================================================
   GAME 3: INBOX ZERO
   ============================================================ */
const KINDS = [['DM', '#1c5da8', 'Check DM'], ['2 SOL', '#7a3fb0', 'Just 2 SOL'], ['50K', '#b3560b', 'Organic fans'], ['PUMP', '#1a7f45', 'Has proof'], ['#1', '#c81e26', 'Trending']];
function InboxZero(api) {
  const W = 480, H = 640, S = 54, N = 6, R = 11, OX = 12, OY = 34, BAN = 9, fx = floaters();
  const grid = Array.from({ length: R }, () => Array(N).fill(null));
  let cleared = 0, p, nxt, fall = 0, flash = null, ft = 0, chain = 0, drag = null, over = false;
  const lvl = () => Math.floor(cleared / 15);
  const mk = () => Math.random() < .045 && cleared > 8 ? [BAN, BAN, BAN] : [0, 0, 0].map(() => Math.floor(Math.random() * (lvl() < 1 ? 4 : 5)));
  const hit = (c, r) => { for (let i = 0; i < 3; i++) { const q = r + i; if (c < 0 || c >= N || q >= R || (q >= 0 && grid[q][c] !== null)) return true; } return false; };
  const spawn = () => { p = { c: 2, r: -3, k: nxt || mk() }; nxt = mk(); fall = 0; };
  const move = d => { if (p && !flash && !hit(p.c + d, p.r)) { p.c += d; beep(260, .03); } };
  const cycle = () => { if (p && !flash) { p.k.unshift(p.k.pop()); beep(360, .04); } };
  const lock = () => {
    const { c, r, k } = p; p = null;
    if (k[0] === BAN) {
      const below = r + 3 < R ? grid[r + 3][c] : null, set = []; if (below !== null) for (let y = 0; y < R; y++) for (let x = 0; x < N; x++) if (grid[y][x] === below) set.push([y, x]);
      fx.add('BANNED', OX + N * S / 2, 300, '#ffd766', 38); beep(120, .3, 'square', 600); chain = 0; if (set.length) { flash = set; ft = .28; } else spawn(); return;
    }
    if (r < 0) { over = true; api.end(`Inbox zero was not achieved. You cleared ${cleared} messages before the pile reached the top.`); return; }
    k.forEach((v, i) => grid[r + i][c] = v); beep(150, .05); chain = 0; scan();
  };
  const scan = () => {
    const m = new Set();
    for (let y = 0; y < R; y++) for (let x = 0; x < N; x++) { const v = grid[y][x]; if (v === null) continue; for (const [dy, dx] of [[0, 1], [1, 0], [1, 1], [1, -1]]) { const run = []; let a = y, b = x; while (a < R && b >= 0 && b < N && grid[a][b] === v) { run.push(a * N + b); a += dy; b += dx; } if (run.length >= 3) run.forEach(q => m.add(q)); } }
    if (m.size) { flash = [...m].map(q => [Math.floor(q / N), q % N]); ft = .28; } else { flash = null; spawn(); }
  };
  const drop = () => { if (!p || flash) return; while (!hit(p.c, p.r + 1)) p.r++; lock(); };
  const G = {
    w: W, h: H, score: 0, pads: true,
    key(k, d) { if (!d) return; if (k === 'ArrowLeft') move(-1); if (k === 'ArrowRight') move(1); if (k === 'ArrowUp') cycle(); if (k === 'ArrowDown' && p && !flash) fall = 9; if (k === ' ') drop(); },
    down(x, y) { drag = { x, y, y0: y, moved: false, t: performance.now() }; },
    move(x, y) { if (!drag) return; while (Math.abs(x - drag.x) > S * .8) { const d = Math.sign(x - drag.x); move(d); drag.x += d * S * .8; drag.moved = true; } drag.y = y; },
    up() { if (!drag) return; const dy = drag.y - drag.y0, q = performance.now() - drag.t; if (!drag.moved) { if (dy > 60 && q < 600) drop(); else if (Math.abs(dy) < 20 && q < 400) cycle(); } drag = null; },
    update(dt) {
      fx.update(dt); if (over) return;
      if (flash) {
        if ((ft -= dt) > 0) return; const n = flash.length; chain++; cleared += n; const pts = n * 10 * chain * (1 + lvl()); G.score += pts;
        fx.add(chain > 1 ? `Chain x${chain}! +${pts}` : `+${pts}`, OX + N * S / 2, OY + 250, chain > 1 ? '#ffd766' : '#fff', chain > 1 ? 30 : 24); beep(420 + chain * 130, .14, 'square', 800);
        for (const [y, x] of flash) grid[y][x] = null; flash = null;
        for (let x = 0; x < N; x++) { const col = []; for (let y = 0; y < R; y++) if (grid[y][x] !== null) col.push(grid[y][x]); for (let y = R - 1; y >= 0; y--) grid[y][x] = col.length ? col.pop() : null; }
        scan(); return;
      }
      fall += dt; if (fall >= Math.max(.12, .72 - lvl() * .065)) { fall = 0; hit(p.c, p.r + 1) ? lock() : p.r++; }
    },
    draw(g) {
      g.fillStyle = C.navy; g.fillRect(0, 0, W, H); g.save(); g.beginPath(); g.rect(OX, OY, N * S, R * S); g.clip(); g.fillStyle = '#102c4b'; g.fillRect(OX, OY, N * S, R * S);
      g.fillStyle = '#17385c'; for (let x = 1; x < N; x++) g.fillRect(OX + x * S, OY, 1, R * S);
      const cell = (x, y, v, s = S) => { const [l, c] = v === BAN ? ['BAN', '#17181c'] : KINDS[v]; box(g, x + 2, y + 2, s - 4, s - 4, 5, c); if (v === BAN) { g.strokeStyle = '#ffd766'; g.lineWidth = 2; g.stroke(); } txt(g, l, x + s / 2, y + s / 2 + 6, l.length > 3 ? 14.5 : 18, '#fff', 'center', 800); };
      for (let y = 0; y < R; y++) for (let x = 0; x < N; x++) if (grid[y][x] !== null) cell(OX + x * S, OY + y * S, grid[y][x]);
      if (flash) for (const [y, x] of flash) box(g, OX + x * S + 2, OY + y * S + 2, S - 4, S - 4, 5, `rgba(255,255,255,${.4 + .5 * Math.abs(Math.sin(ft * 22))})`);
      if (p) { let r = p.r; while (!hit(p.c, r + 1)) r++; p.k.forEach((v, i) => { box(g, OX + p.c * S + 3, OY + (r + i) * S + 3, S - 6, S - 6, 5); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2; g.stroke(); }); p.k.forEach((v, i) => cell(OX + p.c * S, OY + (p.r + i) * S, v)); }
      fx.draw(g); g.restore();
      const X = 352; txt(g, 'Next', X, 52, 17, '#c4d0de'); nxt.forEach((v, i) => cell(X, 62 + i * 50, v, 50));
      txt(g, `Level ${lvl() + 1}`, X, 256, 21, '#fff', 'left', 800); txt(g, `${cleared} cleared`, X, 280, 16, '#c4d0de', 'left', 500);
      txt(g, 'Match 3:', X, 330, 17, '#c4d0de'); KINDS.forEach(([l, c, d], i) => { box(g, X, 344 + i * 32, 16, 16, 3, c); txt(g, d, X + 23, 358 + i * 32, 15, '#fff', 'left', 500); });
    }
  };
  spawn(); return G;
}

/* ============================================================
   GAME SHELL
   ============================================================ */
const GAMES = {
  defender: { name: 'DM Defender', make: Defender, blurb: 'You are trying to ship a token. They are trying to reach you. Block the promoters without blocking your real holders.', how: ['Tap red messages to block them', 'Leave green ones alone, they are real holders', 'An x2 message takes two hits', 'Ten deliveries and your inbox bursts'], ranks: [[0, 'Paid the deposit'], [300, 'Left them on read'], [900, 'Certified blocker'], [2000, 'Admin with no friends'], [4000, 'DMs permanently closed']] },
  run: { name: 'Dev Run', make: DevRun, blurb: 'Sprint to launch day while promoters step into your path. Coffee makes you briefly immune to marketing.', how: ['Tap or press space to jump', 'Tap again in the air for a second jump', 'Stay low under the flying DMs', 'Grab green candles, and coffee to smash through'], ranks: [[0, 'Opened the DM'], [600, 'Brisk walker'], [1500, 'Hard to reach'], [3000, 'Location unknown'], [6000, 'Actually launched']] },
  zero: { name: 'Inbox Zero', make: InboxZero, blurb: 'The pitches are stacking up. Line up three of the same excuse to clear them before they hit the ceiling.', how: ['Move left and right, or drag', 'Tap or press up to shuffle the order', 'Swipe down or press space to drop', 'Match three in any direction, diagonals count'], ranks: [[0, '4,000 unread'], [400, 'Sorts by oldest'], [1500, 'Archivist'], [4000, 'Regional manager'], [9000, 'Inbox zero, allegedly']] }
};
const stage = $('#stage'), cv = $('#cv'), cx2 = cv.getContext('2d'), panel = $('#panel');
let cur = null, game = null, running = false, raf = 0, last = 0;
function fit() {
  if (!game) return; const b = $('.stage-body').getBoundingClientRect(), s = Math.min((b.width - 8) / game.w, (b.height - 8) / game.h, 1.5), d = Math.min(3, devicePixelRatio || 1);
  cv.style.width = game.w * s + 'px'; cv.style.height = game.h * s + 'px'; cv.width = Math.round(game.w * s * d); cv.height = Math.round(game.h * s * d); cx2.setTransform(cv.width / game.w, 0, 0, cv.height / game.h, 0, 0); if (!running) game.draw(cx2);
}
function loop(now) { if (!running) return; const dt = Math.min(.034, (now - last) / 1000); last = now; game.update(dt); game.draw(cx2); $('#stageScore').textContent = game.score.toLocaleString(); if (running) raf = requestAnimationFrame(loop); }
function show(...kids) { const d = el('div'); d.append(...kids); panel.replaceChildren(d); panel.hidden = false; }
const btn = (label, cls, fn) => { const b = el('button', 'btn ' + cls, label); b.type = 'button'; b.onclick = fn; return b; };
const row = (...b) => { const r = el('div', 'row'); r.append(...b); return r; };
function resume() { panel.hidden = true; running = true; last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); document.activeElement?.blur(); }
function build() { running = false; cancelAnimationFrame(raf); game = GAMES[cur].make({ end: finish }); $('#stageScore').textContent = '0'; $('#pads').classList.toggle('on', !!game.pads); fit(); }
function openGame(id) {
  cur = id; const g = GAMES[id]; $('#stageTitle').textContent = g.name; if (!stage.open) stage.showModal(); document.body.style.overflow = 'hidden'; build();
  const ul = el('ul'); g.how.forEach(h => ul.append(el('li', '', h))); const go = btn('Start training', 'solid', resume); show(el('h3', '', g.name), el('p', '', g.blurb), ul, go); go.focus();
}
function pause() { if (!running) return; running = false; const b = btn('Resume', 'solid', resume); show(el('h3', '', 'Paused'), el('p', '', 'The DMs are not.'), b); b.focus(); }
const cleanName = s => s.replace(/[^A-Za-z0-9_ .-]/g, '').trim().slice(0, 16);
function finish(reason) {
  if (!running) return; running = false; beep(300, .5, 'sawtooth', 50);
  const id = cur, score = game.score, g = GAMES[id], rank = g.ranks.filter(r => score >= r[0]).pop()[1];
  const form = el('form'), inp = el('input'), save = el('button', 'btn navyfill', 'Submit'), msg = el('p', 'msg');
  inp.placeholder = 'Name for the leaderboard'; inp.setAttribute('aria-label', 'Name for the leaderboard'); inp.maxLength = 16; inp.value = store.get('pop_name', ''); msg.setAttribute('role', 'status'); form.append(inp, save);
  form.onsubmit = async e => {
    e.preventDefault(); const n = cleanName(inp.value); if (!n) { msg.textContent = 'Use letters or numbers for your name.'; return; }
    store.set('pop_name', n); save.disabled = true; msg.textContent = 'Submitting to HR';
    try { await LB.submit(id, n, score); msg.textContent = 'Your score is on file.'; drawBoards(); } catch { save.disabled = false; msg.textContent = 'That did not save. Try again.'; }
  };
  const again = btn('Play again', 'solid', () => { build(); resume(); });
  const text = `I scored ${score.toLocaleString()} in ${g.name}. Official rank: ${rank}.\n\nDev, check DM.`;
  const x = btn('Post on X', '', () => open('https://x.com/intent/post?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent('https://proofofpump.dev/'), '_blank', 'noopener'));
  let issued = false; // one certificate per finished game, however many times it is downloaded
  const cert = btn('Certificate', '', async () => {
    const n = cleanName(inp.value) || 'Unnamed Dev';
    if (!issued) {
      // Count it first, then download, because some phone browsers leave the page to show the file
      issued = true; cert.disabled = true; msg.textContent = 'Stamping your certificate';
      const saved = Count.certificate(id, n, score).then(() => { Count.show(); return true; }, () => { Count.owe([id, n, score]); return false; });
      const ok = await Promise.race([saved, new Promise(r => setTimeout(r, 4000, null))]);
      cert.disabled = false; msg.textContent = ok === false ? 'Your certificate is ready. It will be counted on your next visit.' : 'Certificate issued.';
    }
    certificate(g.name, score, rank, n);
  });
  const boards = btn('See leaderboard', '', () => { stage.close(); setTimeout(() => $('#leaderboard').scrollIntoView(), 60); });
  const back = btn('Back to site', '', () => stage.close());
  show(el('h3', '', rank), el('div', 'big', score.toLocaleString()), el('p', '', reason), form, msg, row(again, boards, x, cert, back));
}
function certificate(gname, score, rank, name) {
  const c = el('canvas'); c.width = 1200; c.height = 675; const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, 1200, 675); g.strokeStyle = C.navy; g.lineWidth = 14; g.strokeRect(26, 26, 1148, 623); g.lineWidth = 2; g.strokeRect(44, 44, 1112, 587);
  txt(g, 'Certificate of compliance', 600, 130, 46, C.navy, 'center', 800); txt(g, 'This certifies that', 600, 186, 24, '#566579', 'center', 500); txt(g, name, 600, 256, 62, C.red, 'center', 800);
  txt(g, `scored ${score.toLocaleString()} in ${gname}`, 600, 316, 32, C.ink, 'center'); txt(g, 'and is hereby recognized as', 600, 366, 24, '#566579', 'center', 500); txt(g, rank, 600, 430, 48, C.navy, 'center', 800);
  face(g, 170, 540, 56, true); txt(g, 'Verified by a man', 250, 535, 22, C.ink); txt(g, 'with a mustache', 250, 564, 22, C.ink); txt(g, 'proofofpump.dev', 1090, 550, 30, C.navy, 'right', 800);
  c.toBlob(b => { const a = el('a'); a.href = URL.createObjectURL(b); a.download = 'dev-check-dm-certificate.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); });
}
const pt = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * game.w / b.width, (e.clientY - b.top) * game.h / b.height]; };
cv.addEventListener('pointerdown', e => { e.preventDefault(); if (running) { try { cv.setPointerCapture(e.pointerId); } catch {} game.down?.(...pt(e)); } });
cv.addEventListener('pointermove', e => { if (running) game.move?.(...pt(e)); });
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { if (running) game.up?.(); });
addEventListener('keydown', e => {
  if (!stage.open || !running || e.ctrlKey || e.metaKey) return; if (e.key === 'p') return pause();
  if ([' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w'].includes(e.key)) { e.preventDefault(); if (!e.repeat || ['ArrowLeft', 'ArrowRight', 'ArrowDown'].includes(e.key)) game.key?.(e.key, true); }
});
addEventListener('keyup', e => { if (running) game.key?.(e.key, false); });
$$('#pads button').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); if (running) game.key(b.dataset.k, true); }));
const mb = $('#mute'), setMute = () => { mb.textContent = muted ? 'Sound off' : 'Sound on'; mb.setAttribute('aria-pressed', muted); }; setMute(); mb.onclick = () => { muted = !muted; store.set('pop_mute', muted); setMute(); mb.blur(); };
$('#quit').onclick = () => stage.close(); stage.addEventListener('close', () => { running = false; cancelAnimationFrame(raf); document.body.style.overflow = ''; });
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); }); addEventListener('resize', fit);

/* ---------- Module cards with real previews ---------- */
for (const [id, g] of Object.entries(GAMES)) {
  const card = el('article', 'module'), c = el('canvas'), body = el('div'); c.width = 640; c.height = 400; c.setAttribute('aria-hidden', 'true');
  body.append(el('h3', '', g.name), el('p', '', g.blurb), btn('Play ' + g.name, 'navyfill', () => openGame(id))); card.append(c, body); $('#modules').append(card);
  const paint = () => {
    const was = muted; muted = true; let sim = g.make({ end() {} });
    if (id === 'zero') { for (let i = 0; i < 9; i++) { for (let j = 0; j < Math.floor(Math.random() * 6); j++) sim.key(pick(['ArrowLeft', 'ArrowRight']), true); sim.key(' ', true); for (let k = 0; k < 40; k++) sim.update(.03); } }
    else if (id === 'run') for (let i = 0; i < 78; i++) sim.update(.034);
    else sim.demo();
    muted = was; const x = c.getContext('2d'), s = 640 / sim.w; x.setTransform(s, 0, 0, s, 0, id === 'run' ? -110 : id === 'zero' ? 400 - sim.h * s + 30 : -90); sim.draw(x);
  };
  paint(); document.fonts?.ready.then(paint);
}
drawBoards();
Count.start();
