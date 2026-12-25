// Pure rules: reading briefs, money, invoices. No screen code, so src/test.mjs can check it directly.
(root => {
  const NEED = { stores: ['Online store', 'متجر إلكتروني'], websites: ['Company website', 'موقع شركة'], booking: ['Booking and courses', 'حجز ودورات'], care: ['Care and search', 'متابعة وتحسين بحث'], automation: ['Automation and reporting', 'أتمتة وتقارير'], ai: ['AI tool', 'أداة ذكاء اصطناعي'], systems: ['Business system', 'نظام أعمال'], unsure: ['To be defined', 'يُحدَّد لاحقًا'] };
  const WHEN = { flexible: ['Flexible', 'مرن'], '1m': ['Within a month', 'خلال شهر'], '3m': ['Within three months', 'خلال ثلاثة أشهر'], later: ['Later than three months', 'بعد ثلاثة أشهر'] };
  const digits = s => String(s ?? '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g, '.').replace(/[٬,\s]/g, '');
  const num = s => { const n = Number(digits(s)); return Number.isFinite(n) && n >= 0 ? n : 0; };
  const cents = s => Math.round(num(s) * 100);                         // all money is whole hundredths
  function readBrief(text) {
    const m = String(text).match(/YS1\.([A-Za-z0-9_-]+)/); if (!m) return null;
    try {
      const b = atob(m[1].replace(/-/g, '+').replace(/_/g, '/')); const o = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(b, c => c.charCodeAt(0))));
      const s = (k, n) => typeof o[k] === 'string' ? o[k].slice(0, n) : '';
      if (!o || typeof o !== 'object' || !s('name', 80)) return null;
      return { need: (Array.isArray(o.need) ? o.need : []).filter(n => Object.hasOwn(NEED, n)), problem: s('problem', 1500), success: s('success', 800), langs: s('langs', 10), when: Object.hasOwn(WHEN, o.when) ? o.when : 'flexible', budget: s('budget', 80), name: s('name', 80), company: s('company', 80), contact: s('contact', 120), lang: o.lang === 'ar' ? 'ar' : 'en' };
    } catch { return null; }
  }
  function project(b = {}, settings = {}) {
    const lang = b.lang || 'ar', l = lang === 'ar' ? 1 : 0;
    return { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), created: today(), stage: 'lead', lang, client: { name: b.name || '', company: b.company || '', contact: b.contact || '' },
      title: (b.need || []).map(n => NEED[n][l]).join(l ? ' و' : ' and ') || '', problem: b.problem || '', success: b.success || '', budget: b.budget || '', when: b.when || 'flexible', langs: b.langs || 'both',
      items: (b.need || []).filter(n => n !== 'unsure').map(n => ({ d: NEED[n][l], qty: '1', price: '' })), excluded: '', weeks: '', valid: '14', support: '30', currency: settings.currency || 'EGP', tax: settings.tax ?? '0',
      plan: [{ d: l ? 'عند بدء العمل' : 'To start work', pct: '40' }, { d: l ? 'عند اعتماد المعاينة' : 'When the preview is approved', pct: '30' }, { d: l ? 'عند التسليم' : 'At handover', pct: '30' }], changes: [], invoices: [] };
  }
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const addDays = (iso, n) => { const [y, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + Number(n))).toISOString().slice(0, 10); };
  const line = i => Math.round(cents(i.price) * num(i.qty || 1));
  function totals(p) { const net = p.items.reduce((s, i) => s + line(i), 0), tax = Math.round(net * num(p.tax) / 100); return { net, tax, total: net + tax }; }
  // Splits an amount by percentages so the parts always add up to it exactly.
  function split(amount, plan) { let left = amount; return plan.map((m, i) => { const v = i === plan.length - 1 ? left : Math.round(amount * num(m.pct) / 100); left -= v; return v; }); }
  const planOk = p => p.plan.length > 0 && Math.abs(p.plan.reduce((s, m) => s + num(m.pct), 0) - 100) < 1e-9;
  function payments(p) {
    const t = totals(p), nets = split(t.net, p.plan), tax = split(t.tax, p.plan);
    return [...p.plan.map((m, i) => ({ key: 'm' + i, d: m.d, net: nets[i], tax: tax[i] })), ...p.changes.map((c, i) => { const net = cents(c.price); return { key: 'c' + i, d: c.d, net, tax: Math.round(net * num(p.tax) / 100) }; })]
      .map(x => ({ ...x, total: x.net + x.tax, invoice: p.invoices.find(v => v.key === x.key) }));
  }
  function problems(p) {
    const e = [];
    if (!p.client.name.trim()) e.push('اكتب اسم العميل.'); if (!p.title.trim()) e.push('اكتب عنوان المشروع.'); if (!p.problem.trim()) e.push('اكتب المشكلة التي يحلها المشروع.');
    if (!p.items.length || p.items.some(i => !i.d.trim() || !line(i))) e.push('اكتب وصفًا وسعرًا لكل بند.'); if (!(num(p.weeks) > 0)) e.push('اكتب مدة التنفيذ بالأسابيع.');
    if (!planOk(p)) e.push('مجموع نسب الدفعات لازم يساوي 100٪.'); return e;
  }
  function issue(p, key, settings) { // the invoice keeps its own copy of the numbers, so later edits cannot change it
    const x = payments(p).find(v => v.key === key); if (!x || x.invoice || !x.total) return null;
    const year = today().slice(0, 4); settings.seq = settings.seqYear === year ? (settings.seq || 0) + 1 : 1; settings.seqYear = year;
    const inv = { key, no: `YS-${year}-${String(settings.seq).padStart(3, '0')}`, date: today(), due: addDays(today(), num(settings.dueDays) || 7), d: x.d, net: x.net, tax: x.tax, rate: p.tax, total: x.total, currency: p.currency, paid: '' };
    p.invoices.push(inv); return inv;
  }
  const money = (c, cur, lang) => new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US', { style: 'currency', currency: cur, minimumFractionDigits: c % 100 ? 2 : 0, maximumFractionDigits: 2 }).format(c / 100);
  root.Core = { NEED, WHEN, num, cents, readBrief, project, totals, split, planOk, payments, problems, issue, money, line, today, addDays };
})(globalThis);
