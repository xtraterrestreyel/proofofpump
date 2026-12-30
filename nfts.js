/* The staff page. The guys themselves live in guys.js. */
(() => {
  const $ = s => document.querySelector(s);
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  document.querySelectorAll('[data-ticker]').forEach(e => e.textContent = CONFIG.ticker);

  /* One card with its two buttons. Clicking the card flips it, and hovering makes him say something else. */
  function staff(g) {
    const c = GUYS.card(g), w = el('article', 'staff'), row = el('div', 'staff-row'), say = el('button', '', 'Say something else'), turn = el('button', '', 'See badge');
    const flip = () => { const on = c.flip(); turn.textContent = on ? 'See his face' : 'See badge'; say.disabled = on; };
    c.box.onclick = flip; turn.onclick = flip; say.onclick = c.talk;
    c.box.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !c.isFlipped()) c.talk(); });
    w.setAttribute('aria-label', g.name); row.append(say, turn);
    w.append(c.box, el('h3', '', g.name), el('p', '', `No. ${g.no}, ${g.c.l}`), row); w.talk = () => { if (!c.isFlipped()) c.talk(); };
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
  const kind = $('#kind'), num = $('#num');
  for (const c of [...GUYS.CAST].sort((a, b) => a.l < b.l ? -1 : 1)) { const o = el('option', '', c.l); o.value = c.k; kind.append(o); }
  let list = [], at = 0;
  const more = () => { for (const g of list.slice(at, at + 12)) $('#grid').append(staff(g)); at += 12; $('#more').hidden = at >= list.length; };
  const load = () => {
    const k = kind.value; list = GUYS.shuffle(GUYS.all.filter(g => !k || g.c.k === k)); at = 0; $('#grid').textContent = '';
    $('#found').textContent = `${list.length.toLocaleString('en-US')} different ${list.length === 1 ? 'person' : 'people'}, allegedly.`; more();
  };
  kind.onchange = () => { num.value = ''; load(); }; $('#mixup').onclick = () => { num.value = ''; load(); }; $('#more').onclick = more;
  $('#tools').onsubmit = e => {
    e.preventDefault(); const g = GUYS.all[Number(num.value) - 1];
    if (!num.value.trim()) return load();
    if (!g) { $('#found').textContent = 'Nobody has that number. Pick one from 1 to 2222.'; return; }
    kind.value = ''; list = [g]; at = 0; $('#grid').textContent = ''; $('#found').textContent = 'Found him. He says it was not him.'; more();
  };
  load();
})();
