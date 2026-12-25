(() => {
  const d = document, $ = s => d.querySelector(s), root = d.documentElement;
  root.classList.add('js');
  const btn = $('.menu-btn'), nav = $('#nav');
  const menu = open => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.textContent = open ? btn.dataset.close : btn.dataset.open; };
  btn.addEventListener('click', () => menu(!nav.classList.contains('open')));
  d.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); btn.focus(); } });

  const H = d.querySelectorAll('[data-hard]'); H.forEach(b => b.addEventListener('click', () => { H.forEach(x => x.setAttribute('aria-pressed', x === b)); $('.ha p').textContent = b.dataset.a; const y = $('.yes'); y.classList.remove('hit'); void y.offsetWidth; y.classList.add('hit'); }));

  const sc = () => d.body.classList.toggle('sc', scrollY > 160); addEventListener('scroll', sc, { passive: true }); sc();
  const demo = $('[data-demo]');
  demo?.addEventListener('click', e => {
    const l = e.target.dataset.l; if (!l) return;
    demo.querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
    demo.querySelectorAll('[data-card]').forEach(c => { c.hidden = c.dataset.card !== l; });
  });

  const form = $('#brief'); if (!form) return;
  const ar = form.dataset.lang === 'ar', T = ar ? {
    need: 'المطلوب', problem: 'المشكلة', success: 'علامة النجاح', langs: 'اللغات', when: 'الموعد', budget: 'الميزانية', name: 'الاسم', company: 'الشركة', contact: 'للتواصل', code: 'رمز مرجعي لفريقنا',
    empty: 'ابدأ بالإجابة وسيظهر الملخّص هنا.', eneed: 'اختر خدمة واحدة على الأقل، أو «لست متأكدًا بعد».', eproblem: 'اكتب جملة على الأقل عما لا يعمل.', ename: 'اكتب اسمك.', econtact: 'اكتب بريدًا إلكترونيًا أو رقم هاتف صحيحًا.',
    fix: 'أكمل الحقول المحددة ثم انسخ الملخّص.', done: 'نُسخ الملخّص.', fail: 'تعذّر النسخ تلقائيًا. حدّدنا النص، انسخه من لوحة المفاتيح.', em: 'أرسله بالبريد', sub: 'ملخّص مشروع'
  } : {
    need: 'Needs', problem: 'Problem', success: 'Sign of success', langs: 'Languages', when: 'Timing', budget: 'Budget', name: 'Name', company: 'Company', contact: 'Reply to', code: 'Reference code for our team',
    empty: 'Start answering and your brief appears here.', eneed: 'Choose at least one service, or “Not sure yet”.', eproblem: 'Write at least a sentence about what is not working.', ename: 'Enter your name.', econtact: 'Enter a valid email address or phone number.',
    fix: 'Complete the marked fields, then copy the brief.', done: 'Brief copied.', fail: 'Your browser blocked copying. The text is selected, so copy it from the keyboard.', em: 'Send by email', sub: 'Project brief'
  };
  const out = $('#out'), said = $('#said'), send = $('#send'), v = id => $('#' + id).value.trim();
  const picked = () => [...form.querySelectorAll('[name=need]:checked')];
  const sel = id => $('#' + id).selectedOptions[0].textContent;
  const encode = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  let tried = false;
  const text = () => {
    const need = picked(); if (!need.length && !v('problem') && !v('name')) return '';
    const rows = [[T.need, need.map(n => n.dataset.label).join(ar ? '، ' : ', ')], [T.problem, v('problem')], [T.success, v('success')], [T.langs, sel('langs')], [T.when, sel('when')], [T.budget, v('budget')], [T.name, v('name')], [T.company, v('company')], [T.contact, v('contact')]];
    return rows.filter(r => r[1]).map(r => `${r[0]}: ${r[1]}`).join('\n');
  };
  const full = () => `${text()}\n\n${T.code}: YS1.${encode({ need: picked().map(n => n.value), problem: v('problem'), success: v('success'), langs: v('langs'), when: v('when'), budget: v('budget'), name: v('name'), company: v('company'), contact: v('contact'), lang: form.dataset.lang })}`;
  const okContact = c => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c) || (/^[+()\d\s٠-٩-]+$/.test(c) && c.replace(/[^\d٠-٩]/g, '').length >= 8);
  const check = () => {
    const bad = { need: !picked().length, problem: v('problem').length < 10, name: !v('name'), contact: !okContact(v('contact')) };
    for (const k in bad) { const e = $(`#${k}-e`); e.hidden = !bad[k]; e.textContent = bad[k] ? T['e' + k] : ''; if (k !== 'need') $('#' + k).setAttribute('aria-invalid', bad[k]); }
    return Object.keys(bad).find(k => bad[k]);
  };
  const bub = $('#b-bub'), nod = () => { const n = [picked().length, v('problem').length > 9, v('name'), okContact(v('contact'))].filter(Boolean).length; bub.textContent = ['Start anywhere. I’ll tidy it up.', 'Good. Keep going.', 'Now it makes sense.', 'One more and it’s ready.', 'That’s a brief. Copy it and send it.'][n]; };
  const draw = () => { nod(); out.textContent = text() || T.empty; said.textContent = ''; send.hidden = true; if (tried) check(); };
  try { const n = JSON.parse(sessionStorage.getItem('ys-note')); if (n) { (n.need || []).forEach(k => { const c = form.querySelector(`[name=need][value="${CSS.escape(k)}"]`); if (c) c.checked = true; }); $('#problem').value = String(n.text || '').slice(0, 1500); $('#company').value = String(n.company || '').slice(0, 80); sessionStorage.removeItem('ys-note'); } } catch { /* nothing carried over */ }
  form.addEventListener('input', draw); form.addEventListener('submit', e => e.preventDefault()); draw();
  $('#copy').addEventListener('click', async () => {
    tried = true; const bad = check();
    if (bad) { said.textContent = T.fix; (bad === 'need' ? form.querySelector('[name=need]') : $('#' + bad)).focus(); return; }
    const body = full();
    try { await navigator.clipboard.writeText(body); said.textContent = T.done; }
    catch { out.textContent = body; getSelection().selectAllChildren(out); said.textContent = T.fail; }
    const box = send.querySelector('.acts'); box.textContent = '';
    const add = (label, href) => { const a = d.createElement('a'); a.className = 'btn'; a.href = href; a.textContent = label; box.append(a); };
    if (form.dataset.email) add(T.em, `mailto:${form.dataset.email}?subject=${encodeURIComponent(T.sub + ' ' + v('name'))}&body=${encodeURIComponent(body)}`);
    send.hidden = false;
  });
})();

// Email links. Many computers have no mail program, so a small note offers Gmail or the address itself; nobody is left with a button that does nothing.
(() => {
  const d = document; let box;
  d.addEventListener('click', e => {
    const a = e.target.closest?.('a[href^="mailto:"]'); if (!a) return; setTimeout(() => {
      if (e.defaultPrevented) return; const u = new URL(a.href), q = u.search, to = decodeURIComponent(u.pathname), P = new URLSearchParams(q.replace(/\+/g, '%2B')), g = new URLSearchParams({ view: 'cm', fs: '1', to, su: P.get('subject') || '', body: P.get('body') || '' });
      if (!box) { box = d.createElement('div'); box.className = 'mailn'; box.setAttribute('role', 'status'); d.body.append(box); }
      const el = (t, x) => { const n = d.createElement(t); n.textContent = x; return n; }, m = el('a', 'Open Gmail'), c = el('button', 'Copy the address'), x = el('button', 'Close'); m.href = 'https://mail.google.com/mail/?' + g; m.target = '_blank'; m.rel = 'noopener'; c.type = x.type = 'button';
      c.onclick = () => navigator.clipboard?.writeText(to).then(() => { c.textContent = 'Copied'; }, () => { c.textContent = to; }); x.onclick = () => { box.hidden = true; }; const p = el('p', 'Your email program should be open now. If it is not:'), r = el('div', ''); r.append(m, c, x); box.replaceChildren(p, r); box.hidden = false;
    }, 0);
  });
})();
