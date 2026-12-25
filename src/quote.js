// Adds up the estimate as the visitor chooses, and sends the same words to WhatsApp, Signal, email, print or the brief.
(() => {
  const d = document, $ = s => d.querySelector(s), f = $('#q'); if (!f) return; const D = JSON.parse($('#qdata').textContent), ar = d.documentElement.lang === 'ar', num = n => n.toLocaleString(ar ? 'ar-EG' : 'en'), rng = ([a, b]) => D.w.range.replace('{a}', num(a)).replace('{b}', num(b));
  const ask = new URLSearchParams(location.search).get('k'); if (D.kinds.some(k => k.id === ask)) f.querySelector(`[name=k][value=${ask}]`).checked = true;
  const day = new Date(), until = new Date(day.getTime() + D.days * 864e5), date = x => x.toLocaleDateString(ar ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); let text = '';
  const draw = () => {
    const k = D.kinds.find(x => x.id === f.k.value), z = +f.z.value, s = k.steps[z]; $('#q-size').textContent = k.size; [...f.z].forEach((r, i) => { r.nextElementSibling.textContent = D.w.up.replace('{n}', num(k.steps[i][0])); });
    f.querySelectorAll('[data-x]').forEach(l => { const e = D.extras.find(x => x.id === l.dataset.x), off = !!e?.not?.includes(k.id); l.hidden = off; if (off) l.firstElementChild.checked = false; });
    const on = D.extras.filter(e => f.querySelector(`[value=${e.id}]`).checked), rows = [[k.name, [k.price[0] + s[1], k.price[1] + s[2]], `${k.size}: ${D.w.up.replace('{n}', num(s[0]))}. ${k.base}`], ...on.map(e => [e.name, e.price])], sum = rows.reduce((a, r) => [a[0] + r[1][0], a[1] + r[1][1]], [0, 0]), more = on.reduce((n, e) => n + e.weeks, 0) + z, time = D.w.weeks.replace('{a}', num(k.weeks[0] + more)).replace('{b}', num(k.weeks[1] + more));
    if (f.care.checked) rows.push([`${D.care.name} (${D.w.month})`, D.care.price]);
    const tb = $('#paper tbody'); tb.textContent = ''; rows.forEach(([n, p, more]) => { const tr = d.createElement('tr'), a = d.createElement('td'), b = d.createElement('td'); a.textContent = n; if (more) { const m = d.createElement('small'); m.textContent = more; a.append(m); } b.textContent = rng(p); tr.append(a, b); tb.append(tr); });
    const who = f.n.value.trim(), egp = ar ? `${rng(sum)} جنيه` : `EGP ${rng(sum)}`; $('.pq-sum b').textContent = egp; $('.pq-time').textContent = `${D.w.time}: ${time}`; $('.pq-meta').textContent = [who && `${D.w.for}: ${who}`, date(day), `${D.w.until.toLowerCase()} ${date(until)}`].filter(Boolean).join(ar ? '، ' : ', ');
    text = [D.w.title + (who ? ` (${who})` : ''), ...rows.map(r => `- ${r[0]}: ${rng(r[1])}`), `${D.w.total}: ${egp}`, `${D.w.time}: ${time}`, `${D.w.until} ${date(until)}`, D.w.note].join('\n');
    $('#q-wa').href = `https://wa.me/${D.wa}?text=${encodeURIComponent(text)}`; $('#q-em').href = `mailto:${D.email}?subject=${encodeURIComponent(D.w.title)}&body=${encodeURIComponent(text)}`; $('#q-said').textContent = '';
  };
  f.addEventListener('input', draw); f.addEventListener('submit', e => e.preventDefault()); draw();
  $('#q-sg').addEventListener('click', () => { navigator.clipboard?.writeText(text).then(() => { $('#q-said').textContent = D.w.copied; }, () => {}); });   // Signal links cannot carry a message, so it is copied
  $('#q-pr').addEventListener('click', () => print());
  $('#q-br').addEventListener('click', () => sessionStorage.setItem('ys-note', JSON.stringify({ need: [f.k.value, ...(f.care.checked ? ['care'] : [])], company: f.n.value.trim(), text })));
})();
