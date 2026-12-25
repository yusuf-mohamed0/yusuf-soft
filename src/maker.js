// Draws a small working website for the visitor's own business, from a name, a kind, a colour and a style.
// Used on the try page (desktop and phone side by side) and in the window of the last building on the street.
export const TYPES = {
  shop: { n: ['A shop', 'متجر'], h: ['Made slowly, delivered quickly.', 'صُنع بتأنٍّ ويصلك بسرعة.'], p: ['Vases, bowls and lamps for the room you actually live in.', 'فازات وأطباق وإضاءة للبيت الذي تعيش فيه فعلًا.'], cta: ['Shop the collection', 'تسوّق المجموعة'], t: ['New on the shelf', 'جديد على الرف'], act: ['Add to bag', 'أضف إلى السلة'], items: [['Tall vase', 'فازة طويلة', 'EGP 850', '٨٥٠ ج.م'], ['Blue bowl', 'طبق أزرق', 'EGP 620', '٦٢٠ ج.م'], ['Pleated lamp', 'أباجورة', 'EGP 1,900', '١٬٩٠٠ ج.م']] },
  clinic: { n: ['A clinic', 'عيادة'], h: ['See the right doctor this week.', 'قابل الطبيب المناسب هذا الأسبوع.'], p: ['Choose a specialty, see the open times and book without calling.', 'اختر التخصص وشاهد المواعيد المتاحة واحجز دون اتصال.'], cta: ['Book a visit', 'احجز زيارة'], t: ['Our clinics', 'عياداتنا'], act: ['See times', 'المواعيد'], items: [['Dentistry', 'الأسنان', 'Sat to Wed', 'السبت إلى الأربعاء'], ['Skin', 'الجلدية', 'Sun and Tue', 'الأحد والثلاثاء'], ['Children', 'الأطفال', 'Every day', 'كل يوم']] },
  school: { n: ['A school or courses', 'مدرسة أو دورات'], h: ['The next class starts Saturday.', 'الدفعة القادمة تبدأ السبت.'], p: ['Small groups, clear levels and a certificate when you finish.', 'مجموعات صغيرة ومستويات واضحة وشهادة عند الانتهاء.'], cta: ['Choose a course', 'اختر دورة'], t: ['Open courses', 'الدورات المتاحة'], act: ['Save a seat', 'احجز مقعدًا'], items: [['English, level 1', 'إنجليزي، المستوى الأول', '12 seats', '١٢ مقعدًا'], ['Drawing', 'الرسم', '8 seats', '٨ مقاعد'], ['Coding for kids', 'برمجة للأطفال', '10 seats', '١٠ مقاعد']] },
  food: { n: ['A restaurant or café', 'مطعم أو كافيه'], h: ['The table is ready.', 'السفرة جاهزة.'], p: ['Grills, warm bread and salads made when you order.', 'مشويات وخبز ساخن وسلطات تُحضّر عند الطلب.'], cta: ['See the menu', 'شاهد القائمة'], t: ['People keep ordering', 'الأكثر طلبًا'], act: ['Add', 'أضف'], items: [['Grilled fish', 'سمك مشوي', 'EGP 320', '٣٢٠ ج.م'], ['Mezze for two', 'مقبلات لاثنين', 'EGP 210', '٢١٠ ج.م'], ['Mint lemonade', 'ليمون بالنعناع', 'EGP 60', '٦٠ ج.م']] },
  interior: { n: ['A design studio', 'استوديو تصميم'], h: ['Rooms that make sense at seven in the morning.', 'غرف مريحة من السابعة صباحًا.'], p: ['Homes, offices and cafés, from first sketch to last lamp.', 'بيوت ومكاتب وكافيهات من أول رسمة حتى آخر مصباح.'], cta: ['See the projects', 'شاهد المشاريع'], t: ['Recent rooms', 'أحدث الأعمال'], act: ['Look inside', 'ادخل'], items: [['Garden flat', 'شقة بحديقة', 'Home', 'سكني'], ['Quiet office', 'مكتب هادئ', 'Office', 'إداري'], ['Corner café', 'كافيه على الناصية', 'Café', 'كافيه']] },
  company: { n: ['A company or factory', 'شركة أو مصنع'], h: ['Parts that fit the first time.', 'قطع تركب من أول مرة.'], p: ['Send a drawing in the morning and get a price the same day.', 'أرسل الرسم صباحًا واستلم السعر في اليوم نفسه.'], cta: ['Ask for a price', 'اطلب سعرًا'], t: ['What we make', 'ما الذي نصنعه'], act: ['Ask', 'اسأل'], items: [['Machined parts', 'قطع مخروطة', 'From one piece', 'من قطعة واحدة'], ['Sheet metal', 'صاج', 'Up to 6 mm', 'حتى ٦ مم'], ['Maintenance', 'صيانة', 'On site', 'في موقعك']] },
  trip: { n: ['Travel or events', 'سفر أو فعاليات'], h: ['Out before the wind, back by sunset.', 'نخرج قبل الريح ونعود مع الغروب.'], p: ['Day boats, reef stops and lunch on deck.', 'رحلات بحرية يومية ووقفات عند الشعاب وغداء على المركب.'], cta: ['Pick a date', 'اختر موعدًا'], t: ['Next departures', 'الرحلات القادمة'], act: ['Book', 'احجز'], items: [['Reef day', 'يوم الشعاب', '6 places left', 'متبقٍ ٦ أماكن'], ['Sunset sail', 'إبحار الغروب', '4 places left', 'متبقٍ ٤ أماكن'], ['Island lunch', 'غداء على الجزيرة', '9 places left', 'متبقٍ ٩ أماكن']] },
};
export const COLORS = ['#FDBE14', '#C2452D', '#17594A', '#1F4FD8', '#6B2D5C', '#141212', '#E8A0A8'];
export const fresh = () => ({ n: '', t: 'shop', c: COLORS[2], s: 0, l: 0, wa: 1, bk: 0, of: 1 });
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const lum = h => { const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
export const inkOn = h => { const L = lum(h); return 1.05 / (L + .05) > (L + .05) / .0565 ? '#fff' : '#141212'; };
export const pack = s => new URLSearchParams(Object.entries(s).map(([k, v]) => [k, String(v)])).toString();
export const unpack = q => { const p = new URLSearchParams(q), s = fresh(); if (p.has('n')) s.n = p.get('n').slice(0, 40); if (Object.hasOwn(TYPES, p.get('t') ?? '')) s.t = p.get('t'); if (/^#[0-9a-f]{6}$/i.test(p.get('c') ?? '')) s.c = p.get('c'); if (/^[012]$/.test(p.get('s') ?? '')) s.s = +p.get('s'); for (const k of ['l', 'wa', 'bk', 'of']) if (/^[01]$/.test(p.get(k) ?? '')) s[k] = +p.get(k); return s; };

export function render(s, base) {
  const T = TYPES[s.t], l = s.l, x = a => a[l], name = esc(s.n || (l ? 'اسم شركتك' : 'Your name here')), pic = `${base}${s.t}.webp`, shop = s.t === 'shop', buy = shop || s.t === 'food';
  const days = l ? ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء'] : ['Sat', 'Sun', 'Mon', 'Tue', 'Wed'];
  return `<div class="site s${s.s}" lang="${l ? 'ar' : 'en'}" dir="${l ? 'rtl' : 'ltr'}" style="--k:${s.c};--on:${inkOn(s.c)}">
${s.of ? `<p class="m-of">${buy ? (l ? 'توصيل مجاني لأول عشرة طلبات هذا الأسبوع' : 'Free delivery for the first ten orders this week') : (l ? 'أول استشارة مجانية هذا الشهر' : 'Your first consultation is free this month')}</p>` : ''}
<div class="m-top"><b>${name}</b><span class="m-nav">${(l ? ['الرئيسية', x(T.t), 'تواصل'] : ['Home', x(T.t), 'Contact']).map(n => `<span>${n}</span>`).join('')}</span><span class="m-end"><span>${l ? 'English' : 'العربية'}</span>${buy ? `<span class="m-bag">${l ? 'السلة' : 'Bag'} <i data-bag>${l ? '٠' : '0'}</i></span>` : ''}</span></div>
<div class="m-hero"><img src="${pic}" alt="" width="768" height="512"><div class="m-say"><p class="m-h">${x(T.h)}</p><p class="m-p">${x(T.p)}</p><span class="m-btn">${x(T.cta)}</span></div></div>
<div class="m-sec"><p class="m-t">${x(T.t)}</p><div class="m-items">${T.items.map((it, i) => `<div class="m-it"><img src="${shop ? `${base}p${i + 1}.webp` : pic}" alt="" width="512" height="512" style="object-position:${[10, 55, 95][i]}% ${[80, 40, 70][i]}%"><b>${it[l]}</b><span>${it[2 + l]}</span><button type="button" data-add>${x(T.act)}</button></div>`).join('')}</div></div>
${s.bk ? `<div class="m-book"><p class="m-t">${l ? 'اختر يومًا' : 'Pick a day'}</p><div>${days.map((d, i) => `<button type="button" data-day${i === 3 ? ' disabled' : ''}>${d}<small>${i === 3 ? (l ? 'مكتمل' : 'Full') : (l ? 'متاح' : 'Open')}</small></button>`).join('')}</div></div>` : ''}
<div class="m-foot"><b>${name}</b><span>${l ? 'القاهرة' : 'Cairo'}</span></div>
${s.wa ? `<span class="m-wa">${l ? 'راسلنا على واتساب' : 'WhatsApp us'}</span>` : ''}</div>`;
}
// Buttons inside the drawn website really work: the bag counts and days can be picked.
export const alive = el => el.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const site = b.closest('.site');
  if ('add' in b.dataset) { const c = site.querySelector('[data-bag]'); if (c) { c.dataset.n = +(c.dataset.n || 0) + 1; c.textContent = (+c.dataset.n).toLocaleString(site.lang === 'ar' ? 'ar-EG' : 'en'); } b.classList.add('done'); b.textContent = site.lang === 'ar' ? 'تمام' : 'Done'; }
  if ('day' in b.dataset) site.querySelectorAll('[data-day]').forEach(d => d.classList.toggle('on', d === b));
});
// Fits a fixed-width page into its frame.
export const fit = (frame, w) => { const f = () => { const p = frame.firstElementChild; if (p) { p.style.width = w + 'px'; p.style.zoom = frame.clientWidth / w; } }; new ResizeObserver(f).observe(frame); return f; };

// ---------- the try page ----------
const root = typeof document === 'undefined' ? null : document.querySelector('[data-maker]');
if (root) {
  const ar = document.documentElement.lang === 'ar', $ = s => root.querySelector(s), base = root.dataset.base, say = $('#mk-said');
  const desk = $('.mk-desk .fr'), phone = $('.mk-phone .fr'), fd = fit(desk, 1200), fp = fit(phone, 390); alive(desk); alive(phone);
  let s = location.hash.length > 2 ? unpack(location.hash.slice(1)) : { ...fresh(), l: ar ? 1 : 0 };
  const paint = () => { for (const [f, g] of [[desk, fd], [phone, fp]]) { f.innerHTML = render(s, base); g(); } $('.mk-url').textContent = (s.n && /[a-z]/i.test(s.n) ? s.n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') : 'your-name') + '.com'; history.replaceState(null, '', '#' + pack(s)); };
  const sync = () => { $('#mk-n').value = s.n; $('#mk-t').value = s.t; root.querySelectorAll('[data-k]').forEach(b => { const k = b.dataset.k; b.type === 'checkbox' ? b.checked = !!s[k] : b.checked = String(s[k]) === b.value; }); $('#mk-c').value = s.c; };
  sync(); paint();
  root.addEventListener('input', e => { const t = e.target; if (t.id === 'mk-n') s.n = t.value.slice(0, 40); else if (t.id === 'mk-t') s.t = t.value; else if (t.id === 'mk-c') s.c = t.value; else if (t.dataset.k) s[t.dataset.k] = t.type === 'checkbox' ? +t.checked : t.dataset.k === 'c' ? t.value : +t.value; else return; sync(); paint(); say.textContent = ''; });
  $('#mk-mix').addEventListener('click', () => { const r = a => a[Math.floor(Math.random() * a.length)]; let c, k = s.s; do c = r(COLORS); while (c === s.c); do k = r([0, 1, 2]); while (k === s.s); Object.assign(s, { c, s: k }); sync(); paint(); });
  $('#mk-copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(location.href); say.textContent = say.dataset.ok; } catch { say.textContent = say.dataset.no; } });
  $('#mk-send').addEventListener('click', () => sessionStorage.setItem('ys-note', JSON.stringify({ need: [s.t === 'shop' ? 'stores' : ['clinic', 'trip', 'school'].includes(s.t) ? 'booking' : 'websites'], company: s.n, text: `${root.dataset.note} ${location.href}` })));
}
