// The working part of MyFinance on its project page. Everything stays in this tab: no request is made and nothing is stored.
(() => {
  const d = document, R = d.getElementById('mf'); if (!R) return;
  const $ = (s, e = R) => e.querySelector(s), all = (s, e = R) => [...e.querySelectorAll(s)], egp = n => 'EGP ' + Math.round(n).toLocaleString('en'), el = (t, c, x) => { const e = d.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const DAY = 18, DAYS = 31, WEEK = [15, 21];
  const G = [['save', 'Savings', 15], ['food', 'Groceries', 20, /market|grocer|super|bakery|fruit/i], ['move', 'Getting around', 14, /taxi|fuel|petrol|metro|bus\b|ride|station/i], ['cash', 'Cash', 12, /\batm\b/i], ['out', 'Eating out', 10, /cafe|coffee|grill|restaurant|pizza|koshary|burger/i], ['phone', 'Phone and internet', 5, /phone|internet|mobile|recharge/i], ['care', 'Health', 5, /pharmac|clinic|doctor|gym/i], ['shop', 'Shopping', 10, /shop|store|mall|online|books?\b/i], ['other', 'Everything else', 4], ['free', 'Left free', 5]];
  const SPEND = G.filter(g => !['save', 'free'].includes(g[0])), name = id => G.find(g => g[0] === id)[1];
  const FIRST = ['EGP 18,000.00 was added to your account from Cedar Trading on 01/03', 'EGP 1,200.00 cash withdrawn at ATM Dokki on 02/03', 'You paid EGP 1,460.50 at Fresh Market on 03/03', '481920 is your login code. Do not share it', 'You paid EGP 350.00 at Phone Recharge on 04/03', 'You paid EGP 620.00 at Fuel Station on 06/03', 'You paid EGP 890.00 at Nile Book Shop on 08/03', 'EGP 240.00 was refunded by Nile Book Shop on 09/03', 'You paid EGP 310.00 at Corner Cafe on 10/03', 'You paid EGP 975.00 at Fresh Market on 12/03', 'Payment of EGP 4,300.00 at Gadget Store was declined on 13/03', 'You paid EGP 265.00 at City Pharmacy on 14/03', 'You paid EGP 140.00 at Taxi on 15/03', 'You paid EGP 480.00 at Sham Grill on 16/03', 'You paid EGP 730.25 at Fresh Market on 17/03'];
  const MORE = ['You paid EGP 95.00 at Taxi on 18/03', 'You paid EGP 1,150.00 at Online Store on 18/03', 'You paid EGP 60.00 at Corner Cafe on 18/03', 'You paid EGP 210.00 at Lamp and Wire on 18/03'];
  let rows = [], hand = [], pct, income, more = 0, dirty = true;
  const group = p => { for (const g of G) if (g[3]?.test(p)) return g[0]; return 'other'; }, num = s => { const n = parseFloat(String(s).replace(/[, ]/g, '')); return Number.isFinite(n) && n > 0 && n < 1e8 ? n : 0; };
  // One message in, one line out: what it was, how much, where and when.
  const read = line => {
    const m = line.match(/(?:EGP|LE|L\.E\.)\s*([\d,]+(?:\.\d+)?)/i) || line.match(/([\d,]+(?:\.\d+)?)\s*(?:EGP|LE|pounds)/i), on = line.match(/\bon\s+(\d{1,2})[/-](\d{1,2})/i), day = Math.min(DAYS, Math.max(1, on ? +on[1] : DAY));
    if (/\bcode\b|\botp\b/i.test(line)) return { kind: 'skip', why: 'Login code, left out', line };
    if (/declin|refused|failed/i.test(line)) return { kind: 'skip', why: 'Refused payment, left out', line };
    const n = m && num(m[1]); if (!n) return { kind: 'skip', why: 'No amount found', line };
    const at = line.match(/\b(?:at|to)\s+(.+?)(?=\s+on\s+\d|\s+was\b|[.,]?\s*$)/i), by = line.match(/\b(?:from|by)\s+(.+?)(?=\s+on\s+\d|[.,]?\s*$)/i);
    if (/refund|returned/i.test(line)) return { kind: 'back', n, place: (by || at)?.[1].trim() || 'A shop', day };
    if (/added|received|deposit|salary|credited/i.test(line)) return { kind: 'in', n, place: by?.[1].trim() || 'Money in', day };
    const place = at?.[1].trim() || 'Unknown place'; return { kind: 'out', n, place, day, g: group(place + (/withdraw/i.test(line) ? ' atm' : '')) };
  };
  // A refund comes off the payment it belongs to: the same place, a week apart at most.
  const net = () => { const out = rows.filter(r => r.kind === 'out').map(r => ({ ...r })); rows.filter(r => r.kind === 'back').forEach(b => { const o = out.filter(x => x.place.toLowerCase() === b.place.toLowerCase() && x.n >= b.n && Math.abs(x.day - b.day) <= 7).sort((a, c) => Math.abs(a.day - b.day) - Math.abs(c.day - b.day))[0]; if (o) o.n -= b.n; }); return [...out, ...hand].filter(x => x.n > 0.005); };
  const spent = (g, week) => net().filter(x => (!g || x.g === g) && (!week || (x.day >= WEEK[0] && x.day <= WEEK[1]))).reduce((s, x) => s + x.n, 0), cap = g => income * pct[g] / 100, sum = f => SPEND.reduce((s, g) => s + f(g[0]), 0), weekCap = () => sum(cap) / DAYS * 7;
  const found = () => { const ul = $('.mf-list'); ul.textContent = ''; rows.forEach((r, i) => { const li = el('li', r.kind), l = el('span', 'w'); l.append(el('b', '', r.place || r.why), el('small', '', r.kind === 'skip' ? r.line : r.kind === 'out' ? `${name(r.g)}, ${r.day} March` : `${r.kind === 'in' ? 'Money in' : 'Refund'}, ${r.day} March`)); li.append(l, el('span', 'v', r.kind === 'skip' ? '' : (r.kind === 'out' ? '- ' : '+ ') + egp(r.n))); li.style.animationDelay = Math.min(i, 14) * 45 + 'ms'; ul.append(li); }); };
  const month = () => {
    const box = $('.mf-n'), came = rows.filter(r => r.kind === 'in').reduce((s, r) => s + r.n, 0), left = weekCap() - spent('', 1); box.textContent = '';
    [[left < 0 ? 'Over this week' : 'Left this week', egp(Math.abs(left)), 'top'], ['Came in', egp(came)], ['Spent', egp(spent())], ['A day, on average', egp(spent() / DAY)]].forEach(([a, b, c]) => { const p = el('p', c || ''); p.append(el('span', '', a), el('b', '', b)); box.append(p); });
    const bars = $('.mf-bars'), by = SPEND.map(g => [g[1], spent(g[0])]).filter(x => x[1]).sort((a, b) => b[1] - a[1]); bars.textContent = ''; if (!by.length) bars.append(el('li', 'none', 'Nothing spent yet. Read some messages first.'));
    by.forEach(([n, v]) => { const li = el('li'), t = el('i'); t.style.setProperty('--w', v / by[0][1]); li.append(el('span', '', n), el('b', '', egp(v)), t); bars.append(li); });
  };
  const plan = () => {
    const env = $('.mf-env'), had = d.activeElement?.dataset?.step; env.textContent = '';
    G.forEach(([id, n]) => {
      const keep = ['save', 'free'].includes(id), v = spent(id), c = cap(id), over = !keep && v > c + .5, li = el('li', over ? 'over' : keep ? 'keep' : ''), t = el('i'), s = el('span', 'st'); t.style.setProperty('--w', keep ? 1 : Math.min(1, c ? v / c : v ? 1 : 0));
      if (id === 'free') s.append(el('b', '', pct[id] + '%')); else for (const k of [-1, 1]) { const b = el('button', '', k < 0 ? '−' : '+'); b.type = 'button'; b.dataset.step = id + ':' + k; b.setAttribute('aria-label', `${k < 0 ? 'Less' : 'More'} for ${n}`); b.disabled = k < 0 ? pct[id] < 1 : pct.free < 1; if (k > 0) s.append(el('b', '', pct[id] + '%')); s.append(b); }
      li.append(el('span', 'nm', n), s, t, el('small', '', keep ? `${egp(c)}, ${id === 'save' ? 'put away first' : 'not promised to anything'}` : over ? `${egp(v)} of ${egp(c)}. Over by ${egp(v - c)}` : `${egp(v)} of ${egp(c)}. About ${egp(c / DAYS * 7)} a week`)); env.append(li);
    }); if (had) $(`[data-step="${had}"]`)?.focus();
  };
  const all3 = () => { month(); plan(); };
  const go = () => { rows = $('#mf-t').value.split('\n').map(s => s.trim()).filter(Boolean).slice(0, 60).map(read); dirty = false; const n = k => rows.filter(r => r.kind === k).length, many = (v, a, b) => `${v} ${v === 1 ? a : b}`, s = n('skip'); $('#mfp-read .mf-say').textContent = rows.length ? `${many(rows.length, 'message', 'messages')} read: ${many(n('out'), 'payment', 'payments')}, ${n('in')} money in, ${many(n('back'), 'refund', 'refunds')}${s ? `, ${s} left out` : ''}.` : 'Write a message first.'; found(); all3(); };
  const tab = (id, focus) => { if (dirty && id !== 'read') go(); all('[role=tab]').forEach(b => { const on = b.id === 'mft-' + id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); }); all('[role=tabpanel]').forEach(p => { p.hidden = p.id !== 'mfp-' + id; }); d.querySelectorAll('[data-how]').forEach(x => x.classList.toggle('on', x.dataset.how === id)); };
  const reset = () => { rows = []; hand = []; more = 0; dirty = true; income = 18000; pct = Object.fromEntries(G.map(g => [g[0], g[2]])); $('#mf-t').value = FIRST.join('\n'); $('#mf-i').value = '18,000'; $('#mf-a').value = ''; all('.mf-say,.mf-chat,.mf-list').forEach(x => { x.textContent = ''; }); all3(); tab('read'); };
  const chat = (q, a) => { const c = $('.mf-chat'); c.textContent = ''; c.append(el('p', 'you', q), el('p', 'it', a)); };
  // ---------- hands ----------
  SPEND.forEach(([id, n]) => { const b = el('button', '', n); b.type = 'button'; b.dataset.g = id; $('#mfp-add .mf-gs').append(b); const o = el('option', '', n); o.value = id; $('.mf-buy select').append(o); }); $('.mf-buy select').value = 'out';
  const tabs = all('[role=tab]'); tabs.forEach((b, i) => { b.addEventListener('click', () => tab(b.id.slice(4))); b.addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { e.preventDefault(); tab(tabs[(i + k + tabs.length) % tabs.length].id.slice(4), 1); } }); });
  d.querySelectorAll('.mf-how [data-tab]').forEach(b => b.addEventListener('click', () => { tab(b.dataset.tab); if (innerWidth < 961) R.scrollIntoView({ block: 'start', behavior: 'smooth' }); }));
  $('[data-reset]').addEventListener('click', reset); $('[data-read]').addEventListener('click', go); $('#mf-t').addEventListener('input', () => { dirty = true; });
  $('[data-more]').addEventListener('click', () => { const t = $('#mf-t'); t.value = t.value.replace(/\s*$/, '') + (t.value.trim() ? '\n' : '') + MORE[more++ % MORE.length]; go(); t.scrollTop = t.scrollHeight; const l = $('.mf-list'); l.scrollTop = l.scrollHeight; });
  $('#mf-i').addEventListener('input', e => { income = num(e.target.value); all3(); });
  $('.mf-env').addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (!b) return; const [id, k] = b.dataset.step.split(':'); pct[id] += +k; pct.free -= +k; all3(); });
  $('#mfp-add .mf-gs').addEventListener('click', e => { const b = e.target.closest('[data-g]'), i = $('#mf-a'), say = $('#mfp-add .mf-say'); if (!b) return; const n = num(i.value), g = b.dataset.g; if (!n) { say.textContent = 'Type the amount first.'; i.focus(); return; } hand.push({ kind: 'out', n, place: 'Added by hand', day: DAY, g }); i.value = ''; all3(); const l = cap(g) - spent(g); say.textContent = `${egp(n)} added to ${name(g)}. ${l >= 0 ? `${egp(l)} left there this month.` : `That is ${egp(-l)} over.`}`; });
  $('.mf-buy').addEventListener('submit', e => {
    e.preventDefault(); const f = e.target, n = num(f.n.value), g = f.g.value, has = Math.max(0, cap(g) - spent(g)), free = cap('free'); if (!n) { chat('Can I spend it?', 'Type an amount first.'); return; }
    chat(`Can I spend ${egp(n)} on ${name(g).toLowerCase()}?`, n <= has ? `Yes. ${name(g)} has ${egp(has)} left this month, so ${egp(has - n)} would stay.` : n <= has + free ? `Yes, but ${name(g).toLowerCase()} has only ${egp(has)}. Take the other ${egp(n - has)} from what you left free, not from savings.` : `Not this month. ${name(g)} has ${egp(has)} and ${egp(free)} is free. You would be ${egp(n - has - free)} short without touching savings.`);
  });
  $('#mfp-ask').addEventListener('click', e => {
    const b = e.target.closest('[data-q]'); if (!b) return; const q = b.dataset.q, left = weekCap() - spent('', 1), top = SPEND.map(g => [g[1], spent(g[0])]).sort((a, c) => c[1] - a[1])[0], pace = spent() / DAY * DAYS, whole = sum(cap), days = WEEK[1] - DAY + 1;
    chat(b.textContent, q === 'left' ? left >= 0 ? `${egp(left)}, with ${days} days to go. That is about ${egp(left / days)} a day.` : `Nothing. You are ${egp(-left)} over, with ${days} days to go.` : q === 'top' ? top[1] ? `${top[0]}: ${egp(top[1])} so far, ${Math.round(top[1] / spent() * 100)}% of everything you spent.` : 'Nothing yet. Read some messages first.' : pace <= whole ? `Yes. At this pace you spend ${egp(pace)} by the 31st, and your envelopes hold ${egp(whole)}.` : `Not at this pace. You would spend ${egp(pace)} by the 31st, and your envelopes hold ${egp(whole)}.`);
  });
  $('[data-csv]').addEventListener('click', () => { const c = s => { s = String(s); if (/^[=+\-@]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; }, t = [['Day', 'Place', 'Group', 'EGP'], ...net().sort((a, b) => a.day - b.day).map(x => [x.day + ' March', x.place, name(x.g), x.n.toFixed(2)])].map(r => r.map(c).join(',')).join('\r\n'), a = d.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + t], { type: 'text/csv' })); a.download = 'myfinance-march.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); });
  // ---------- one like it ----------
  const W = d.querySelector('.mf-w'); let want = 'Payments and expenses';
  W.addEventListener('click', e => { const b = e.target.closest('[data-w]'); if (b) { want = b.dataset.w; W.querySelectorAll('[data-w]').forEach(x => x.setAttribute('aria-pressed', x === b)); } if (e.target.closest('[data-mine]')) try { sessionStorage.setItem('ys-note', JSON.stringify({ need: ['systems'], text: `I tried MyFinance on your website and want one like it for my work.\nIt should read: ${want.toLowerCase()}.` })); } catch { /* storage is off */ } });
  reset();
})();
