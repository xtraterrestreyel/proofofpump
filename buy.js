'use strict';
// The buy page. Settings live in config.js.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const MINT = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(CONFIG.contract) ? CONFIG.contract : '';
$$('[data-ticker]').forEach(e => e.textContent = CONFIG.ticker);
if (MINT) {
  $('#ca').textContent = MINT; const b = $('#copyCa'); b.hidden = false;
  b.onclick = async () => { try { await navigator.clipboard.writeText(MINT); b.textContent = 'Copied'; } catch { b.textContent = 'Select it by hand'; } };
}

/* ---------- Numbers ---------- */
const money = n => n == null || isNaN(n) ? 'Pending' : n >= 1e9 ? `$${(n / 1e9).toFixed(2)}B` : n >= 1e6 ? `$${(n / 1e6).toFixed(2)}M` : n >= 1e3 ? `$${(n / 1e3).toFixed(1)}K` : `$${n.toFixed(2)}`;
const price = n => !(n > 0) ? 'Pending' : n >= 1 ? '$' + n.toFixed(2) : '$' + n.toFixed(Math.min(14, 3 - Math.floor(Math.log10(n))));
function stats(p) {
  const h24 = p?.priceChange?.h24, rows = MINT ? [
    [price(Number(p?.priceUsd)), 'Price, which is not our fault'],
    [money(p?.marketCap ?? p?.fdv), 'Market cap, before anyone sells'],
    [money(p?.volume?.h24), 'Volume today, all of it organic'],
    [h24 == null ? 'Pending' : `${h24 > 0 ? '+' : ''}${h24}%`, 'Change today, viewed the right way up']
  ] : [['$0.00', 'Price, and it has never been lower'], ['$0', 'Market cap, fully diluted by nobody'], ['0', 'Holders, all of them diamond hands'], ['0%', 'Change today. Extremely stable']];
  $('#stats').replaceChildren(...rows.map(([a, b]) => { const d = el('div'); d.append(el('dt', '', a), el('dd', '', b)); return d; }));
}
function ruling(p) {
  const c = p?.priceChange?.h24, t = p?.txns?.h24, buys = t?.buys ?? 0, sells = t?.sells ?? 0;
  const [v, r] = !MINT ? ['Not applicable.', 'There is no token yet, so nothing can go wrong.'] : c == null ? ['Under review.', 'The numbers have not arrived. We have sent them a DM.']
    : c >= 20 ? ['Yes.', `Up ${c}% today. We take full credit.`] : c > 0 ? ['Technically.', `Up ${c}% today. A screenshot has been taken in case it changes.`]
    : c === 0 ? ['It is resting.', 'No movement today. Our promoter calls this accumulation.'] : c > -20 ? ['Not in the traditional sense.', `Down ${Math.abs(c)}% today. Please use the promoter view.`] : ['We were never involved.', `Down ${Math.abs(c)}% today. This department no longer exists.`];
  $('#verdict').textContent = v; $('#reason').textContent = r;
  const show = buys + sells > 0; $('#bar').hidden = $('#barKey').hidden = !show;
  if (show) { $('#barBuy').style.width = 100 * buys / (buys + sells) + '%'; $('#nBuy').textContent = `${buys.toLocaleString()} buys today`; $('#nSell').textContent = `${sells.toLocaleString()} sells, all accidental`; }
}

/* ---------- Chart ---------- */
let pair = '', view = 'both';
const box = $('#chartBox');
function flatline() {
  box.classList.add('empty');
  box.innerHTML = '<svg viewBox="0 0 640 220" role="img" aria-label="A completely flat price line"><path d="M0 55h640M0 110h640M0 165h640" stroke="#d3dae3"/><path d="M0 110h560" stroke="#c81e26" stroke-width="4" fill="none"/><circle cx="560" cy="110" r="8" fill="#c81e26"/></svg>';
  box.append(el('h3', '', 'The most stable chart in crypto'), el('p', '', 'It will move once the token launches. We make no promises about the direction.'));
  $('#chartNote').textContent = 'The live chart and transactions appear here at launch.';
}
function drawChart() {
  const q = new URLSearchParams({ embed: 1, loadChartSettings: 0, info: 0, tabs: 1, theme: 'light', chartTheme: 'light', chartStyle: 1, chartType: 'usd', interval: 5, chartLeftToolbar: innerWidth > 700 ? 1 : 0, chartDefaultOnMobile: 1, trades: view === 'chart' ? 0 : 1 });
  if (view === 'txns') q.set('chart', 0);
  const f = el('iframe'); f.src = `https://dexscreener.com/solana/${pair || MINT}?${q}`; f.title = 'Live chart and transactions from DEX Screener'; f.allow = 'clipboard-write; fullscreen'; f.allowFullscreen = true;
  box.classList.remove('empty'); box.replaceChildren(f);
  $('#chartNote').textContent = 'Drawing tools, indicators, top traders and holders are all in there. Drag the divider to resize.';
}
$$('#views button').forEach(b => b.onclick = () => { view = b.dataset.v; $$('#views button').forEach(x => x.setAttribute('aria-pressed', x === b)); if (MINT) drawChart(); });
$('#flip').onclick = e => { const on = box.classList.toggle('flipped'); e.currentTarget.setAttribute('aria-pressed', on); e.currentTarget.textContent = on ? 'View as an adult' : 'View as a promoter'; };

/* ---------- Trading desk ---------- */
function desk() {
  const d = $('#swap'); d.className = 'desk';
  if (!MINT) { d.append(el('h3', '', 'Closed until launch'), el('p', '', 'The trading desk opens when the token does. Until then, anyone selling you $' + CONFIG.ticker + ' is selling you a story.')); const a = el('a', 'btn navyfill', 'Get certified while you wait'); a.href = 'index.html#training'; d.append(a); return; }
  d.className = 'desk-live'; d.append(el('p', 'fine', 'Opening the trading desk'));
  window.__POP_SWAP__ = { mint: MINT, cookdApi: CONFIG.cookdApi, rpc: CONFIG.supabaseUrl ? CONFIG.supabaseUrl.replace(/\/$/, '') + '/functions/v1/pop-rpc' : '' };
  const s = el('script'); s.src = 'cookd-swap.js?v=11'; s.onerror = () => pumpLink(d); document.body.append(s);
}
function pumpLink(d) {
  d.className = 'desk'; d.replaceChildren(el('h3', '', 'Acquire $' + CONFIG.ticker), el('p', '', 'The trading desk did not load. You can still trade on pump.fun with your own wallet.'));
  const a = el('a', 'btn solid', 'Buy $' + CONFIG.ticker); a.href = /^https:\/\//.test(CONFIG.buyUrl) ? CONFIG.buyUrl : 'https://pump.fun/coin/' + MINT; a.target = '_blank'; a.rel = 'noopener'; d.append(a);
}

/* ---------- Suitability assessment ---------- */
const QUIZ = [
  ['How did you hear about us?', ['A DM', 'A second DM', 'I am outside your house']],
  ['What is your investment strategy?', ['Buy high', 'Panic', 'Someone in Telegram decides']],
  ['How much can you afford to lose?', ['Only what I will not miss', 'What I spent on lunch', 'Define lose']]
];
const quiz = $('#quiz');
QUIZ.forEach(([q, opts], i) => {
  const f = el('fieldset'); f.append(el('legend', '', q));
  opts.forEach(o => { const l = el('label'), r = el('input'); r.type = 'radio'; r.name = 'q' + i; r.value = o; r.required = true; l.append(r, o); f.append(l); });
  quiz.append(f);
});
const out = el('div', 'quiz-out'); out.setAttribute('role', 'status'); const go = el('button', 'btn solid', 'Submit for review'); quiz.append(go, out);
quiz.onsubmit = e => {
  e.preventDefault(); out.replaceChildren(el('h3', '', 'Result: unsuitable. Approved anyway.'), el('p', '', 'Your answers have been forwarded to nobody. The serious part: this is a joke token, most tokens like it go to zero, and you should only spend what you would happily waste on a joke.')); go.textContent = 'Appeal this decision';
};

/* ---------- Start ---------- */
async function refresh() {
  try {
    const list = await (await fetch('https://api.dexscreener.com/tokens/v1/solana/' + MINT)).json();
    const p = list.filter(x => x.baseToken?.address === MINT).sort((a, b) => (b.liquidity?.usd ?? 0) - (a.liquidity?.usd ?? 0))[0];
    if (p) { stats(p); ruling(p); if (p.pairAddress !== pair) { pair = p.pairAddress; drawChart(); } return; }
  } catch { /* keep whatever is on screen */ }
  if (!box.firstChild) drawChart();
}
stats(); ruling(); desk();
if (MINT) { refresh(); setInterval(() => { if (!document.hidden) refresh(); }, 30000); } else flatline();
