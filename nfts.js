/* The staff page. The guys themselves live in guys.js. */
(() => {
  const $ = s => document.querySelector(s);
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  document.querySelectorAll('[data-ticker]').forEach(e => e.textContent = CONFIG.ticker);

  /* Who owns whom. Filled in once the mint is live. */
  let owners = null, me = '';
  const short = a => a.slice(0, 4) + '...' + a.slice(-4);
  function label(p) { const o = owners && owners[p.dataset.no]; p.hidden = !owners; p.className = 'own ' + (!o ? 'free' : o === me ? 'mine' : 'taken'); p.replaceChildren(); if (!o) p.textContent = 'Available'; else if (o === me) p.textContent = 'Yours'; else { const a = el('a', '', short(o)); a.href = 'https://solscan.io/account/' + o; a.target = '_blank'; a.rel = 'noopener'; p.append('Hired by ', a); } }
  const relabel = () => document.querySelectorAll('.own').forEach(label);

  /* One card with its two buttons. Clicking the card flips it, and hovering makes him say something else. */
  function staff(g) {
    const c = GUYS.card(g), w = el('article', 'staff'), row = el('div', 'staff-row'), say = el('button', '', 'Say something else'), turn = el('button', '', 'See badge');
    const flip = () => { const on = c.flip(); turn.textContent = on ? 'See his face' : 'See badge'; say.disabled = on; };
    c.box.onclick = flip; turn.onclick = flip; say.onclick = c.talk;
    c.box.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !c.isFlipped()) c.talk(); });
    w.setAttribute('aria-label', g.name); row.append(say, turn);
    const own = el('p', 'own'); own.dataset.no = g.no; label(own);
    w.append(c.box, el('h3', '', g.name), el('p', '', `No. ${g.no}, ${g.c.l}`), own, row); w.talk = () => { if (!c.isFlipped()) c.talk(); };
    return w;
  }

  /* The big one at the top */
  let star;
  const feature = g => { star = staff(g); $('#feature').replaceChildren(star); };
  const byHash = () => GUYS.all[Number(location.hash.slice(1)) - 1];
  const deck = () => GUYS.shuffle(GUYS.all);
  let spare = deck();
  feature(byHash() || spare.pop());
  addEventListener('hashchange', () => { const g = byHash(); if (g) { feature(g); scrollTo(0, 0); } });
  $('#another').onclick = () => { if (!spare.length) spare = deck(); feature(spare.pop()); };
  setInterval(() => { if (!document.hidden && !star.matches(':hover')) star.talk(); }, 4500);

  /* The directory */
  const kind = $('#kind'), num = $('#num'), who = $('#who');
  for (const c of [...GUYS.CAST].sort((a, b) => a.l < b.l ? -1 : 1)) { const o = el('option', '', c.l); o.value = c.k; kind.append(o); }
  let list = [], at = 0;
  const more = () => { for (const g of list.slice(at, at + 12)) $('#grid').append(staff(g)); at += 12; $('#more').hidden = at >= list.length; };
  const load = () => {
    const k = kind.value; const s = who.value; list = GUYS.shuffle(GUYS.all.filter(g => (!k || g.c.k === k) && (!s || (s === 'mine' ? !!me && owners?.[g.no] === me : s === 'taken' ? !!owners?.[g.no] : !owners?.[g.no])))); at = 0; $('#grid').textContent = '';
    $('#found').textContent = who.value === 'mine' && !me ? 'Connect your wallet at the top to see your guys.' : list.length ? `${list.length.toLocaleString('en-US')} different ${list.length === 1 ? 'person' : 'people'}, allegedly.` : 'Nobody here yet.'; more();
  };
  kind.onchange = who.onchange = () => { num.value = ''; load(); }; $('#mixup').onclick = () => { num.value = ''; load(); }; $('#more').onclick = more;
  $('#tools').onsubmit = e => {
    e.preventDefault(); const g = GUYS.all[Number(num.value) - 1];
    if (!num.value.trim()) return load();
    if (!g) { $('#found').textContent = 'Nobody has that number. Pick one from 1 to 2222.'; return; }
    kind.value = who.value = ''; list = [g]; at = 0; $('#grid').textContent = ''; $('#found').textContent = 'Found him. He says it was not him.'; more();
  };
  load();

  /* ---------- The mint ---------- */
  let M = MINT;
  try { if (sessionStorage.getItem('dave-practice')) M = { ...JSON.parse(localStorage.getItem('dave-setup-devnet')), network: 'devnet' }; } catch { /* no practice run */ }
  who.closest('label').hidden = !M.machine;
  if (!M.machine) {
    // Before launch the Mint button is on show, and tells people it is not open yet
    $('#unminted').hidden = true; $('#mintBox').hidden = false;
    $('#mPrice').textContent = 'Mint coming soon'; $('#mCount').textContent = `0 of ${GUYS.total.toLocaleString('en-US')} minted`; $('#mBar').style.width = '0';
    $('#mFine').textContent = 'These are real NFTs, coming to Solana. Anyone selling you one today is Dave.';
    $('#mGo').textContent = 'Mint'; $('#mOut').hidden = true;
    $('#mGo').onclick = () => { $('#mMsg').textContent = 'The mint is not live yet. It opens soon, right here on this page. We will not DM you about it.'; };
    return;
  }
  const dev = M.network === 'devnet', RPC = CONFIG.supabaseUrl.replace(/\/$/, '') + '/functions/v1/pop-rpc' + (dev ? '?net=devnet' : '');
  const box = $('#mintBox'), go = $('#mGo'), out = $('#mOut'), msg = $('#mMsg'); let L, umi, sale, conn, busy = false;
  $('#unminted').hidden = true; box.hidden = false; go.disabled = true; msg.textContent = 'Opening the hiring office...';
  if (dev) { const b = el('p', 'practice', 'Practice run on Solana’s test network. Nothing here is real. '), x = el('button', '', 'Leave practice'); x.onclick = () => { sessionStorage.removeItem('dave-practice'); location.reload(); }; b.append(x); document.body.prepend(b); }
  const say = (t, bad) => { msg.textContent = t; msg.classList.toggle('bad', !!bad); };
  const sol = n => +n.toFixed(4) + ' SOL';
  function draw() {
    const left = sale.left, hired = GUYS.total - left;
    $('#mPrice').textContent = sol(sale.price); $('#mCount').textContent = `${hired.toLocaleString('en-US')} of ${GUYS.total.toLocaleString('en-US')} hired`; $('#mBar').style.width = hired / GUYS.total * 100 + '%';
    $('#mFine').textContent = `You pay ${sol(sale.price)} plus about 0.004 SOL in network fees. The guy is random and all sales are final.`;
    go.disabled = busy || (conn && (!sale.open || !left)); out.hidden = !conn || busy;
    go.textContent = busy ? 'Working...' : !left ? 'Everyone is hired' : !sale.open ? (conn ? 'Hiring is closed' : 'Connect wallet') : conn ? 'Mint a random guy' : 'Connect wallet to mint';
  }
  async function refresh() { sale = await L.sale(umi, M.machine); draw(); }
  async function people() {
    try { const r = await fetch(RPC + (dev ? '&' : '?') + 'owners=' + M.collection); if (!r.ok) throw 0; owners = { ...await r.json(), ...fresh }; relabel(); } catch { /* the cards still work without it */ }
  }
  const fresh = {};   // just hired, in case the owner list is a few seconds behind
  function pickWallet() {
    const list = L.wallets(), d = $('#wallets'), box = $('#wList'); box.textContent = '';
    for (const w of list) { const b = el('button', 'w-item'), i = el('img'); i.src = w.icon; i.alt = ''; b.append(i, el('span', '', w.name)); b.onclick = async () => { d.close(); say('Check your wallet.'); try { conn = await L.connect(w, RPC, M.network); me = conn.address; relabel(); say(`Connected as ${short(me)}.`); } catch (e) { say(/reject|denied|cancel/i.test(e.message) ? 'Not connected.' : e.message, true); } draw(); }; box.append(b); }
    if (!list.length) box.append(el('p', '', 'No Solana wallet found here. On a phone, open this page inside your wallet app:'));
    if (!list.length || matchMedia('(pointer: coarse)').matches) { const here = encodeURIComponent('https://proofofpump.dev/nfts.html'), ref = encodeURIComponent('https://proofofpump.dev'), p = el('p', 'w-apps'); for (const [n, u] of [['Phantom', `https://phantom.app/ul/browse/${here}?ref=${ref}`], ['Solflare', `https://solflare.com/ul/v1/browse/${here}?ref=${ref}`]]) { const a = el('a', 'btn', n); a.href = u; p.append(a); } box.append(p); }
    d.showModal();
  }
  $('#wX').onclick = () => $('#wallets').close();
  out.onclick = () => { conn = null; me = ''; relabel(); say('Disconnected.'); draw(); };
  go.onclick = async () => {
    if (!conn) return pickWallet();
    busy = true; draw(); say(`Approve ${sol(sale.price)} in your wallet. Then give Solana a few seconds.`);
    try {
      const r = await L.mint(conn, M.machine, sale), g = GUYS.all[r.no - 1]; fresh[r.no] = me; owners = { ...owners, ...fresh }; feature(g); relabel();
      msg.classList.remove('bad'); msg.replaceChildren(`You hired ${g.name}, No. ${g.no}. He says he is not Dave. `);
      const a = el('a', '', 'See it on Solscan'); a.href = 'https://solscan.io/token/' + r.asset + (dev ? '?cluster=devnet' : ''); a.target = '_blank'; a.rel = 'noopener';
      const x = el('a', '', 'Share on X'); x.href = 'https://x.com/intent/tweet?text=' + encodeURIComponent(`I hired ${g.name}. He says his name is not Dave.`) + '&url=' + encodeURIComponent('https://proofofpump.dev/nfts.html#' + g.no); x.target = '_blank'; x.rel = 'noopener'; msg.append(a, ' ', x);
      $('#feature').scrollIntoView({ block: 'center', behavior: 'smooth' });
    } catch (e) { say(e.message, true); }
    busy = false; try { await refresh(); } catch { draw(); }
  };
  const s = document.createElement('script'); s.src = 'nft-mint.js?v=13';
  s.onerror = () => say('The hiring office did not load. Refresh to try again.', true);
  s.onload = async () => { L = window.DAVE; umi = L.reader(RPC); try { await refresh(); say(''); } catch { say('Solana did not answer. Refresh to try again.', true); return; } people(); setInterval(() => { if (!document.hidden && !busy) { refresh().catch(() => {}); people(); } }, 30000); };
  document.body.append(s);
})();
