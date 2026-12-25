// The street, the inside of each building, the services with working samples, the try page and the check page.
import { myfinance } from './myfinance.mjs'; import { services, projects } from './content.mjs'; import { clients, districts } from './clients.mjs'; import { pic as art, vars, door } from './street.mjs'; import { TYPES, COLORS } from './maker.js'; import { visit, features, ideas, yours, facts, TOURS } from './tour.mjs';
import fs from 'node:fs'; const STEP = JSON.parse(fs.readFileSync(new URL('./cast/stride.json', import.meta.url)));
const by = id => clients.find(c => c.id === id), pic = (c, k) => /^[123m]$/.test(k) ? `${c.id}-${k}` : k, isPhone = k => k === 'm' || /phone/.test(k);
export const liveCount = clients.filter(c => c.url && !c.preview).reduce((n, c) => n + 1 + (c.url2 ? 1 : 0), 0);

const wall = () => '#E9E7E3';

// ---------- the street ----------
const FEW = clients.slice(0, 10).map(c => c.id);
const glass = (h, c) => c.steps[0][0] === 't' ? `<span class="glass word"><span>${h.t(c.name)}</span></span>` : `<span class="glass"><img src="${h.asset(`shots/${pic(c, c.steps[0][0])}.webp`)}" alt="" width="1200" height="750" loading="lazy" decoding="async"${TOURS[c.id] ? ` data-tall="${h.asset(`tours/${c.id}-0-d.webp`)}"` : ''}></span>`;
const sign = n => `<span class="sign"><span style="--n:${Math.max(9, n.length)}">${n}</span></span>`;
const toy = (h, k) => `<button type="button" class="toy" data-toy="${['lamp', 'tuk', 'tree'][k]}" data-say="${h.t([['Lights. Better.', 'نوّرت الشارع.'], ['Beep. He’s in a hurry.', 'بيب بيب. مستعجل.'], ['Dates! Take one.', 'بلح! خد واحدة.']][k])}" aria-label="${h.t([['Street lamp', 'عمود إنارة'], ['Tuk-tuk', 'توك توك'], ['Palm tree', 'نخلة']][k])}">${art(h, ['lamp', 'tuk', 'tree'][k])}</button>`;
// one building standing still, as a door to its project
export const standing = (h, c) => `<div class="bld static" style="${vars(h, c.id)}"><a href="${h.to('work/' + c.id + '/')}">${art(h, c.id, 'art')}${sign(h.t(c.name))}${glass(h, c)}${door}<span class="sr">, ${h.t(c.what)}</span></a></div>`;
export function street(h) {
  const { t, to, asset } = h, list = FEW.map(by), used = districts.filter(d => list.some(c => c.d === d.id));
  return `<section class="street lid" id="street" aria-label="${t('Our street', 'شارع أعمالنا')}"><div class="stick">
<div class="orb" aria-hidden="true">${art(h, 'sun', 'o-sun', false)}${art(h, 'moon', 'o-moon')}</div><div class="far" aria-hidden="true">${[0, 1, 2, 3].map(() => art(h, 'skyline')).join('')}</div>
<div class="view" tabindex="-1"><ul class="track">
<li class="gate" data-say="Scroll to walk. Press a building to go inside."><h1>Walk through our work.</h1><p>Every building here is a real project. We start with ten, and all ${clients.length} are below the street.</p></li>
${list.map((c, i) => `<li class="bld" data-d="${c.d}" data-id="${c.id}" data-say="${t(c.name)}: ${t(c.what).toLowerCase().replace("cnc", "CNC")}" style="${vars(h, c.id)}"><a href="${to('work/' + c.id + '/')}">${art(h, c.id, 'art', i > 1)}${sign(t(c.name))}${glass(h, c)}${door}<span class="sr">${t(',', '،')} ${t(c.what)}</span></a>${i % 2 ? toy(h, (i >> 1) % 3) : ''}</li>`).join('')}
<li class="plot" data-d="plot" data-base="${asset('sample/')}" data-say="${'This one is yours. Type your name.'}"><div class="lot"><div class="ground">${art(h, 'plot')}</div><div class="up" style="${vars(h, 'plain')}">${art(h, 'plain', 'art')}<span class="sign"></span><div class="glass"></div>${door}</div></div>
<form><h3>${'Your building'}</h3><label>${t('Name on the sign', 'الاسم على اليافطة')}<input name="n" type="text" maxlength="40" autocomplete="organization"></label><label>${t('What do you do?', 'ما نشاطك؟')}<select name="t">${Object.entries(TYPES).map(([k, v]) => `<option value="${k}">${t(v.n)}</option>`).join('')}</select></label><label>${t('Paint', 'اللون')}<input name="c" type="color" value="#17594A"></label><a class="btn" href="${to('try/')}">${t('Open my website', 'افتح موقعي')}</a></form></li>
</ul></div>
<div class="road"><div class="me" aria-hidden="true" style="--sheet:url(cast/stride.webp)" data-n="${STEP.n}" data-cols="${STEP.cols}" data-stride="${STEP.stride}"></div><div class="talk"><p class="line"></p><p class="been" data-of="${clients.length}" hidden></p><a class="btn golink" href="${to('work/')}" hidden>${'Go inside'}</a></div>
<div class="hood" role="group" aria-label="${t('Jump along the street', 'انتقل في الشارع')}">${used.map(d => `<button type="button" data-go="${d.id}">${t(d.name)}</button>`).join('')}<button type="button" data-go="plot">${'Yours'}</button></div></div></div></section>`;
}
// ---------- bring us the hard one ----------
const HARD = [
  [['An AI that answers our customers', 'ذكاء اصطناعي يرد على عملائنا'], ['It reads your own files and answers in your voice, in Arabic and English. When it is not sure, it hands over to a person.', 'يقرأ ملفاتكم ويرد بأسلوبكم بالعربية والإنجليزية. وإن لم يكن متأكدًا يحوّل السؤال إلى إنسان.']],
  [['Ten spreadsheets into one system', 'عشرة ملفات إكسل في نظام واحد'], ['We map who types what and where it goes, then build one place where each number is entered once.', 'نرسم من يكتب ماذا وأين يذهب، ثم نبني مكانًا واحدًا يُدخل فيه كل رقم مرة واحدة.']],
  [['Software that talks to our machines', 'برنامج يكلّم ماكيناتنا'], ['If the machine gives out a signal, we can read it, store it and show it on a screen you understand.', 'إن كانت الماكينة تُخرج إشارة فيمكننا قراءتها وحفظها وعرضها على شاشة تفهمها.']],
  [['A store that will not fall over', 'متجر لا يقع'], ['Thousands of products, several branches, one stock count. We test it under load before your customers do.', 'آلاف المنتجات وعدة فروع ومخزون واحد. نختبره تحت الضغط قبل أن يختبره عملاؤك.']],
  [['Our old system, without stopping work', 'نظامنا القديم دون إيقاف العمل'], ['The new one runs beside the old one until the numbers match. Then we switch, on a quiet day.', 'يعمل الجديد بجوار القديم حتى تتطابق الأرقام، ثم ننتقل في يوم هادئ.']],
  [['Something nobody has built', 'شيء لم يبنه أحد'], ['Good. We start with the part most likely to fail and prove it works before you pay for the rest.', 'ممتاز. نبدأ بالجزء الأقرب للفشل ونثبت أنه يعمل قبل أن تدفع ثمن الباقي.']],
];
export const hard = h => { const { t, to } = h; return `<section class="hard lid"><div class="wrap"><div><h2>${'Is yours harder than that?'}</h2><p class="big">${'Pick the closest one and read how we would do it.'}</p><div class="hl">${HARD.map(([q, a], i) => `<button type="button" data-hard="${i}" aria-pressed="${!i}" data-a="${t(a)}">${t(q)}</button>`).join('')}</div></div><div class="ha"><b class="yes" aria-hidden="true">${t('Yes', 'نعم')}</b><p class="big" role="status">${t(HARD[0][1])}</p><a class="btn ink" href="${to('quote/')}?k=systems">${t('Price mine', 'سعّر مشروعي')}</a>${art(h, 'robot', 'hr')}</div></div></section>`; };
const KIND = c => c.d === 'night' ? 'tools' : ['shop', 'food'].includes(c.like) ? 'stores' : ['school', 'clinic', 'trip'].includes(c.like) ? 'booking' : 'websites';
export const directory = h => { const F = [['all', 'All'], ['stores', 'Online stores'], ['websites', 'Company websites'], ['booking', 'Booking and courses'], ['tools', 'Our own tools']], n = k => k === 'all' ? clients.length : clients.filter(c => KIND(c) === k).length; return `<section class="allw" id="directory"><div class="wrap"><h2>All ${clients.length} projects</h2><div class="pick" role="group" aria-label="Show">${F.map(([k, l], i) => `<button type="button" data-kind="${k}" aria-pressed="${!i}">${l} <span>${n(k)}</span></button>`).join('')}</div><ul class="doors many">${clients.map(c => `<li data-k="${KIND(c)}">${standing(h, c)}<p><b>${h.t(c.name)}</b>${h.t(c.what)}</p></li>`).join('')}</ul></div></section>`; };

// ---------- inside a building ----------
export function inside(h, c) {
  const { t, to, asset } = h, n = clients.indexOf(c), nx = clients[(n + 1) % clients.length], who = ['hello', 'coffee', 'stand'][n % 3], phone = c.steps.find(s => isPhone(s[0])), desk = c.steps.filter(s => !isPhone(s[0])), word = c.steps[0][0] === 't', job = projects.find(p => p.id === c.id && !c.url?.includes('razways'));
  return `<article class="inside" style="--c:${wall(c)};--ci:#141212"><section class="room" data-n="${c.steps.length}"><div class="set" data-d="${c.d}" aria-hidden="true">${art(h, 'room-' + c.d, 'back', false)}
<div class="tv">${word ? `<div class="wordy">${art(h, c.id, 'wart')}<p><span>${t(c.name)}</span><small>${t(c.what)}</small></p></div>` : [...new Set(desk.map(s => pic(c, s[0])))].map((p, i) => `<img src="${asset(`shots/${p}.webp`)}" data-p="${p}"${!i && TOURS[c.id] ? ` data-tall="${asset(`tours/${c.id}-0-d.webp`)}"` : ''} alt="" width="1200" height="750"${i ? ' loading="lazy"' : ''}>`).join('')}</div>
${phone ? `<div class="hand"><img src="${asset(`shots/${pic(c, phone[0])}.webp`)}" alt="" width="390" height="844" loading="lazy"></div>` : ''}<img class="host" src="${asset(`cast/${who}.webp`)}" alt="" width="${h.CAST[who].w}" height="${h.CAST[who].h}"></div>
<div class="beats"><div class="beat first"><div class="say"><p class="whose">${t(c.name)}</p><h1>${t(c.title)}</h1><p>${c.d === 'night' ? t('Scroll to see it. We built this one for ourselves and our colleagues.', 'تفضّل. هذا ما نبنيه لأنفسنا ولزملائنا.') : t('Scroll to use it the way its customers do.', 'تفضّل. أنت الزبون الآن.')}</p></div></div>
${c.steps.map(s => `<div class="beat" data-p="${isPhone(s[0]) ? 'phone' : pic(c, s[0])}"><div class="say"><h2>${t(s[1])}</h2><p>${t(s[2])}</p></div></div>`).join('')}</div></section>
${c.id === 'myfinance' ? myfinance(h) : ''}
${job ? `<section class="job"><div class="wrap"><h2>${t('What it had to fix', 'المشكلة التي حلّها')}</h2><div><p class="big">${t(job.problem)}</p><ul class="ticks">${job.did.map(d => `<li>${t(d)}</li>`).join('')}</ul></div></div></section>` : ''}
${features(h, c) || ideas(h, c)}
${visit(h, c)}
${c.id === 'myfinance' ? '' : yours(h, c)}
${facts(h, c)}
<nav class="nextdoor" aria-label="${'Next project'}" ><div class="wrap"><div><p class="nd">${'Next project'}</p><p class="big">${t(nx.name)}: ${t(nx.what).toLowerCase().replace("cnc", "CNC")}</p><div class="acts"><a class="btn ink nx-go" href="${to('work/' + nx.id + '/')}">Go inside</a><a class="link" href="${to('work/')}">${'All projects'}</a></div></div><div class="bld static" aria-hidden="true" style="${vars(h, nx.id)}"><a class="nx-go" tabindex="-1" href="${to('work/' + nx.id + '/')}">${art(h, nx.id, 'art')}${sign(t(nx.name))}${glass(h, nx)}${door}</a></div></div></nav></article>`;
}

// ---------- services: each one is a thing you can use ----------
export { DEMO } from './samples.mjs';
export const FAQ = [
  [['How much does it cost?', 'كم التكلفة؟'], ['The price page gives you an estimate in under a minute. After we read your brief you get a fixed price for a written scope, before any work starts.', 'صفحة السعر تعطيك تقديرًا في أقل من دقيقة. وبعد قراءة ملخّصك تحصل على سعر ثابت لنطاق مكتوب قبل بدء أي عمل.']],
  [['How do payments work?', 'كيف يتم الدفع؟'], ['40% to start, 30% when you approve the preview and 30% at handover.', '٤٠٪ للبدء و٣٠٪ عند اعتماد المعاينة و٣٠٪ عند التسليم.']],
  [['Shopify or WordPress?', 'Shopify أم WordPress؟'], ['Shopify if selling is the whole point and you want less to look after. WordPress if you publish a lot or need unusual pages. We have built with both and will tell you which one we would pick for you.', 'Shopify إذا كان البيع هو الهدف وتريد صيانة أقل. وWordPress إذا كنت تنشر كثيرًا أو تحتاج صفحات غير معتادة. بنينا بالاثنين وسنخبرك أيهما نختار لك.']],
  [['Who owns the website?', 'من يملك الموقع؟'], ['You do, after the final payment. The domain, hosting and store accounts are in your name from the first day.', 'أنت، بعد السداد النهائي. والنطاق والاستضافة وحسابات المتجر باسمك من أول يوم.']],
  [['Can you fix a site someone else built?', 'هل تصلحون موقعًا بناه غيركم؟'], ['Yes. We look at it first and tell you whether repair or replacement makes more sense.', 'نعم. نفحصه أولًا ثم نخبرك إن كان الأفضل إصلاحه أو استبداله.']],
  [['What if something breaks after launch?', 'ماذا لو تعطّل شيء بعد الإطلاق؟'], ['Faults in the delivered work are fixed free for 30 days. After that you can keep us on for ongoing care.', 'إصلاح أعطال العمل المُسلَّم مجاني لمدة ٣٠ يومًا. وبعدها يمكنك الاستمرار معنا في المتابعة.']],
];

// ---------- try ----------
export const tryPage = h => { const { t, asset, to } = h, r = (k, v, l, extra = '') => `<label${extra}><input type="radio" name="mk-${k}" data-k="${k}" value="${v}"><span>${l}</span></label>`, c = (k, l) => `<label><input type="checkbox" data-k="${k}"><span>${l}</span></label>`;
  return `<section class="maker" data-maker data-base="${asset('sample/')}" data-note="${t('Here is the first version I made on your site:', 'هذه أول نسخة صنعتها على موقعكم:')}"><div class="mk-ctl"><h1>${t('See your site before you call us', 'شاهد موقعك قبل أن تكلّمنا')}</h1>
<label class="mk-f" for="mk-n">${t('Business name', 'اسم النشاط')}</label><input id="mk-n" type="text" maxlength="40" autocomplete="organization"><label class="mk-f" for="mk-t">${t('What do you do?', 'ما نشاطك؟')}</label><select id="mk-t">${Object.entries(TYPES).map(([k, v]) => `<option value="${k}">${t(v.n)}</option>`).join('')}</select>
<fieldset><legend>${t('Colour', 'اللون')}</legend><div class="sw">${COLORS.map((x, i) => r('c', x, `<i style="background:${x}"></i><span class="sr">${t(['Deep green', 'Clay', 'Yellow', 'Blue', 'Plum', 'Black', 'Pink'][i], ['أخضر غامق', 'قرميدي', 'أصفر', 'أزرق', 'أرجواني', 'أسود', 'وردي'][i])}</span>`)).join('')}<label class="any"><span class="sr">${t('Any colour', 'أي لون')}</span><input id="mk-c" type="color"></label></div></fieldset>
<fieldset><legend>${t('Style', 'الأسلوب')}</legend><div class="picks">${[['Light', 'فاتح'], ['Colour', 'ملوّن'], ['Night', 'ليلي']].map((n, i) => r('s', i, t(n))).join('')}</div></fieldset>
<fieldset><legend>${t('Add', 'أضف')}</legend><div class="picks">${c('wa', t('WhatsApp button', 'زر واتساب'))}${c('bk', t('Visit days', 'حجز'))}${c('of', t('Offer bar', 'شريط عرض'))}</div></fieldset>
<div class="acts"><button type="button" class="btn ink" id="mk-mix">${t('Surprise me', 'فاجئني')}</button><button type="button" class="link" id="mk-copy">${t('Copy link', 'انسخ الرابط')}</button></div><p id="mk-said" role="status" data-ok="${t('Link copied. It opens exactly this version.', 'نُسخ الرابط، ويفتح هذه النسخة نفسها.')}" data-no="${t('Copying was blocked. The address bar already holds the link.', 'تعذّر النسخ. الرابط موجود في شريط العنوان.')}"></p>
<a class="btn mk-go" id="mk-send" href="${to('start/')}">${t('Make it real', 'حوّله إلى موقع حقيقي')}</a><p class="mk-small">${t('This is a quick sketch with sample words and pictures. A real project starts from yours.', 'هذه مسودة سريعة بنصوص وصور تجريبية. المشروع الحقيقي يبدأ من محتواك.')}</p></div>
<div class="mk-stage"><div class="mk-desk" role="region" tabindex="0" aria-label="${t('Desktop preview', 'معاينة الكمبيوتر')}"><p class="mk-bar" dir="ltr"><i></i><i></i><i></i><span class="mk-url"></span></p><div class="fr"></div></div><div class="mk-phone" role="region" tabindex="0" aria-label="${t('Phone preview', 'معاينة الهاتف')}"><div class="fr"></div></div></div><noscript><p>${t('This page needs JavaScript.', 'تحتاج هذه الصفحة إلى JavaScript.')}</p></noscript></section>`; };

// ---------- check: weight 3 loses sales today, 2 loses them slowly, 1 is polish ----------
export const Q = [
  [3, ['Does your contact form or checkout still deliver? Send yourself a test now.', 'هل يصل إليك نموذج التواصل أو الطلب؟ أرسل تجربة لنفسك الآن.'], ['Fix the form or checkout first. Until then every request may be lost in silence.', 'أصلح النموذج أو الدفع أولًا. حتى ذلك الحين قد تضيع كل الطلبات في صمت.']],
  [3, ['On mobile data, not Wi-Fi, does the page show something within three seconds?', 'على بيانات الهاتف لا الواي فاي، هل يظهر شيء خلال ثلاث ثوانٍ؟'], ['Speed it up. Oversized pictures and unused add-ons are the usual causes.', 'سرّع الصفحة. الصور الضخمة والإضافات غير المستخدمة هي السبب المعتاد.']],
  [3, ['Does the address start with https and open without a warning?', 'هل يبدأ العنوان بـ https ويفتح دون تحذير؟'], ['Renew or install the security certificate. Visitors leave at the warning.', 'جدّد شهادة الأمان أو ثبّتها. يغادر الزوار عند التحذير.']],
  [3, ['Do you know the date your domain expires, and is it in your name?', 'هل تعرف تاريخ انتهاء النطاق، وهل هو مسجّل باسمك؟'], ['Find the domain account, put it in your name and turn on auto-renewal. An expired domain takes the whole site and your email with it.', 'اعثر على حساب النطاق وسجّله باسمك وفعّل التجديد التلقائي. النطاق المنتهي يأخذ معه الموقع والبريد.']],
  [2, ['Can a stranger tell what you sell from the first screen?', 'هل يفهم شخص غريب ما تبيعه من أول شاشة؟'], ['Rewrite the first screen: what it is, who it is for, what to do next.', 'أعد كتابة الشاشة الأولى: ما هو، ولمن، وما الخطوة التالية.']],
  [2, ['Can you call, message or buy with one thumb on a phone?', 'هل تستطيع الاتصال أو المراسلة أو الشراء بإبهام واحد؟'], ['Put the main action where a thumb reaches, on every page.', 'ضع الإجراء الرئيسي في متناول الإبهام في كل صفحة.']],
  [2, ['Search your business name. Is your own site the first result, with a sensible description?', 'ابحث عن اسم نشاطك. هل موقعك أول نتيجة وبوصف مفهوم؟'], ['Write proper page titles and descriptions, and register the site with Google Search Console.', 'اكتب عناوين الصفحات وأوصافها جيدًا، وسجّل الموقع في Google Search Console.']],
  [2, ['If you have Arabic and English, is every page complete in both?', 'إن كان لديك عربي وإنجليزي، فهل كل صفحة مكتملة باللغتين؟'], ['Finish the second language or remove it. Half a translation costs trust.', 'أكمل اللغة الثانية أو أزلها. نصف الترجمة يفقدك الثقة.']],
  [2, ['Is there a backup from this month that you could restore?', 'هل توجد نسخة احتياطية من هذا الشهر يمكنك استعادتها؟'], ['Set up automatic backups and restore one as a test.', 'فعّل النسخ الاحتياطي التلقائي وجرّب استعادة نسخة.']],
  [1, ['Is there any leftover template text, an old offer or a broken picture?', 'هل الموقع خالٍ من نصوص القالب والعروض القديمة والصور المعطّلة؟'], ['Read every page once and remove what is not yours.', 'اقرأ كل صفحة مرة وأزل ما ليس لك.']],
];
Q[9][1][0] = 'Is the site free of leftover template text, old offers and broken pictures?';

