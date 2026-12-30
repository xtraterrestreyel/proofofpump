/* The owner's page for the Not Dave mint. Every change is approved in your own wallet. */
(() => {
  const L = window.DAVE, $ = s => document.querySelector(s), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  let net = 'devnet', conn, st = {}, busy = false, sale, typed = false;
  const key = () => 'dave-setup-' + net, save = () => localStorage.setItem(key(), JSON.stringify(st));
  const rpc = () => CONFIG.supabaseUrl.replace(/\/$/, '') + '/functions/v1/pop-rpc' + (net === 'devnet' ? '?net=devnet' : '');
  const say = (t, bad) => { $('#log').textContent = t; $('#log').classList.toggle('bad', !!bad); };
  const price = () => { const p = Number($('#price').value); if (!(p > 0 && p <= 100)) throw new Error('Type a price above 0, like 0.05.'); return p; };
  const kept = () => { const k = [...new Set($('#kept').value.split(/[\s,]+/).filter(Boolean).map(Number))]; if (k.some(n => !Number.isInteger(n) || n < 1 || n > L.TOTAL)) throw new Error('The numbers you keep must be from 1 to 2222.'); return k.sort((a, b) => a - b); };
  const numbers = () => { const k = new Set(st.kept); return Array.from({ length: L.TOTAL }, (_, i) => i + 1).filter(n => !k.has(n)); };

  function network(n) {
    net = n; conn = null; st = {}; sale = null; $('#work').hidden = true; document.querySelectorAll('[data-net]').forEach(b => b.setAttribute('aria-pressed', b.dataset.net === n));
    $('#netNote').textContent = n === 'devnet' ? 'Do this first. Switch your wallet to Solana devnet (in Phantom: Settings, Developer Settings, Testnet Mode), then get free test SOL at faucet.solana.com. You need about 1.' : 'This spends real SOL: about 0.12 to set up. Turn your wallet’s test mode off first.';
    $('#con').textContent = 'Connect wallet'; $('#pick').textContent = ''; say('');
  }
  document.querySelectorAll('[data-net]').forEach(b => b.onclick = () => { if (!busy) network(b.dataset.net); });
  $('#con').onclick = () => {
    const ws = L.wallets(); $('#pick').textContent = ''; if (!ws.length) return say('No Solana wallet found in this browser.', true);
    for (const w of ws) { const b = el('button', 'btn', w.name); b.onclick = async () => { try { conn = await L.connect(w, rpc(), net); $('#pick').textContent = ''; $('#con').textContent = conn.address.slice(0, 4) + '...' + conn.address.slice(-4); try { st = JSON.parse(localStorage.getItem(key())) || {}; } catch { st = {}; } if (st.owner && st.owner !== conn.address) { say(`This was set up with ${st.owner.slice(0, 4)}...${st.owner.slice(-4)}. Connect that wallet instead.`, true); return; } $('#work').hidden = false; say(''); await draw(); } catch (e) { say(e.message, true); } }; $('#pick').append(b); }
  };

  async function draw() {
    if (st.kept) { $('#kept').value = st.kept.join(', '); $('#kept').disabled = true; } else $('#kept').disabled = false;
    if (st.machineOk) { sale = await L.sale(conn.umi, st.machine); if (!typed) $('#price').value = sale.price; }
    const loaded = sale ? sale.loaded : 0, all = st.kept ? L.TOTAL - st.kept.length : L.TOTAL, keptDone = st.kept ? st.kept.filter(n => st.keptOk?.[n]).length : 0;
    const rows = [['Create the collection, with a 5% royalty to this wallet', st.collectionOk], ['Create the mint, closed to start', st.machineOk], [`Load the numbers (${loaded.toLocaleString()} of ${all.toLocaleString()})`, sale && loaded === sale.items], ['Hand you the ones you keep', st.kept && sale && keptDone === st.kept.length]];
    $('#steps').replaceChildren(...rows.map(([t, ok]) => { const li = el('li', ok ? 'ok' : ''); li.append(el('span', '', t), el('b', '', ok ? 'Done' : 'To do')); return li; }));
    const done = rows.every(r => r[1]); $('#run').hidden = done; $('#run').disabled = busy; $('#run').textContent = busy ? 'Working...' : st.collection ? 'Continue setup' : 'Set it up'; $('#after').hidden = !done;
    for (const b of ['#open', '#close', '#save', '#con']) $(b).disabled = busy;
    if (!done) return;
    $('#open').hidden = sale.open; $('#close').hidden = !sale.open;
    $('#state').textContent = `The mint is ${sale.open ? 'OPEN' : 'closed'} at ${sale.price} SOL. ${sale.minted.toLocaleString()} minted, ${sale.left.toLocaleString()} left. Payments go to ${sale.payTo}.`;
    const live = $('#live'); live.textContent = '';
    if (net === 'devnet') { live.append(el('h2', '', '3. Try it like a buyer'), el('p', '', 'This opens the real NFT page in practice mode, only in this browser.')); const b = el('button', 'btn solid', 'Open the practice mint'); b.onclick = () => { sessionStorage.setItem('dave-practice', '1'); location.href = 'nfts.html'; }; live.append(b); }
    else {
      const text = `/* The Not Dave mint. setup.html fills this in for you. Leave it empty and the mint stays hidden. */\nconst MINT = { collection: '${st.collection}', machine: '${st.machine}', network: 'mainnet' };\n`;
      live.append(el('h2', '', '3. Put it on the site'), el('p', '', 'Download mint.js, put it in your proofofpump folder in place of the old one, and push.')); const a = el('a', 'btn solid', 'Download mint.js'); a.download = 'mint.js'; a.href = URL.createObjectURL(new Blob([text], { type: 'text/javascript' })); live.append(a, el('pre', '', text));
    }
  }
  const work = async f => { if (busy) return; busy = true; try { await draw(); await f(); busy = false; await draw(); } catch (e) { busy = false; say(e.message, true); try { await draw(); } catch { /* shown above */ } } };

  $('#run').onclick = () => work(async () => {
    const p = price(), k = st.kept || kept(), u = conn.umi;
    if (net === 'mainnet') for (const f of [1, 388, L.TOTAL]) { say('Checking that the pictures are online...'); const [a, b] = await Promise.all([fetch(`nft/${f}.json`, { cache: 'no-store' }), fetch(`nft/${f}.webp`, { cache: 'no-store' })]); if (!a.ok || !b.ok) throw new Error('The NFT files are not on the site yet. Push both nft zips first.'); }
    st.owner = conn.address; st.kept = k; save();
    if (!st.collectionOk) { if (!st.collection || !await L.exists(u, st.collection)) { say('Approve 1: the collection.'); await L.makeCollection(conn, a => { st.collection = a; save(); }); } st.collectionOk = true; save(); await draw(); }
    if (!st.machineOk) { if (!st.machine || !await L.exists(u, st.machine)) { say('Approve 2: the mint.'); await L.makeMachine(conn, st.collection, p, L.TOTAL - k.length, a => { st.machine = a; save(); }); } st.machineOk = true; save(); await draw(); }
    say('Approve 3 to 5: loading all the numbers, in three batches. Each takes about half a minute.'); await L.loadNumbers(conn, st.machine, numbers(), (d, o) => say(`Loading the numbers: ${d} of ${o}`)); await draw();
    st.keptOk ||= {}; st.keptAt ||= {};
    for (const n of k) if (!st.keptOk[n]) { if (!st.keptAt[n] || !await L.exists(u, st.keptAt[n])) { say(`Approve: No. ${n}, for you.`); await L.keep(conn, st.collection, n, a => { st.keptAt[n] = a; save(); }); } st.keptOk[n] = 1; save(); }
    say('All set up. It stays closed until you open it.');
  });
  $('#price').oninput = () => { typed = true; };
  const change = (open, note) => work(async () => { const p = price(); if (net === 'mainnet' && open && !confirm(`Open the mint to everyone at ${p} SOL?`)) return; say('Approve it in your wallet.'); await L.setSale(conn, st.machine, p, open); typed = false; say(note(p)); });
  $('#open').onclick = () => change(true, p => `The mint is open at ${p} SOL.`); $('#close').onclick = () => work(async () => { say('Approve it in your wallet.'); await L.setSale(conn, st.machine, sale.price, false); say('The mint is closed.'); });
  $('#save').onclick = () => work(async () => { const p = price(); say('Approve it in your wallet.'); await L.setSale(conn, st.machine, p, sale.open); typed = false; say(`The price is now ${p} SOL.`); });
  network('devnet');
})();
