// npm run build   writes the whole website to docs/ (the folder GitHub Pages serves)
import { buildSync } from 'esbuild'; import fs from 'node:fs'; import path from 'node:path';
import { site, nav, services, steps } from './content.mjs'; import { clients } from './clients.mjs';
import { street, directory, inside, servicesPage, tryPage, checkPage, FAQ } from './pages.mjs';
const ROOT = path.resolve(import.meta.dirname, '..'), OUT = path.join(ROOT, 'docs');
const G = '#FDBE14', layers = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'art/layers.json')));
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const CAST = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'cast/cast.json')));
let L = 0, page = '';
const t = (en, ar) => { const v = Array.isArray(en) ? en : [en, ar]; if (!v[0] || !v[1]) throw Error('Missing translation: ' + v); return esc(v[L]); };
const up = () => '../'.repeat(page.split('/').length - 1 + L);             // page: '' | 'work/' | 'work/x/'
const asset = p => (page === '404' ? site.url : up()) + 'assets/' + p;
const to = p => (page === '404' ? site.url + (L ? 'ar/' : '') : '../'.repeat(page.split('/').length - 1)) + p || './';
const other = () => page === '404' ? site.url + (L ? '' : 'ar/') : L ? up() + page || './' : up() + 'ar/' + page;
const abs = (p, l) => site.url + (l ? 'ar/' : '') + p;

const art = (n, cls = '') => `<img class="${cls}" src="${asset('art/' + n + '.webp')}" alt="" width="${layers[n].pw}" height="${layers[n].ph}" loading="lazy" decoding="async">`;
const heroArt = () => `<div class="scene" role="img" aria-label="${t('Ink drawing of founder Yusuf Mohamed at his laptop, a finger to his temple, with a light bulb, a code window and a rocket around him', 'رسم بالحبر للمؤسس يوسف محمد أمام حاسوبه وإصبعه عند صدغه، وحوله مصباح ونافذة كود وصاروخ')}">${Object.entries(layers).filter(([, l]) => 'x' in l).map(([n, l], i) => `<img class="ly ly-${n}" src="${asset('art/' + n + '.webp')}" alt="" width="${l.pw}" height="${l.ph}" style="left:${l.x}%;top:${l.y}%;width:${l.w}%;--i:${i}"${n === 'figure' ? ' fetchpriority="high"' : ''}>`).join('')}</div>`;
const cast = (n, cls = '', alt = '', eager) => `<img class="cast ${cls}" src="${asset('cast/' + n + '.webp')}" alt="${alt}" width="${CAST[n].w}" height="${CAST[n].h}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;   // the founder, drawn in different places and hours
const figure = n => `<div class="fig">${cast(steps[n].id)}</div>`;

const h = { t, to, asset, cast, CAST, get L() { return L; }, num: n => n.toLocaleString(L ? 'ar-EG' : 'en'), money: n => L ? `${n.toLocaleString('ar-EG')} ج.م` : `EGP ${n.toLocaleString('en')}` };
const cta = () => `<section class="cta"><div class="wrap">${cast(page === 'about/' ? 'coffee' : 'walk', 'fly')}<h2>${t('Tell us what is not working.', 'أخبرنا بما لا يعمل كما تريد.')}</h2><p>${t('Answer a few questions and leave with a written brief. It is yours to keep, whoever builds it.', 'أجب عن أسئلة قليلة واخرج بملخّص مكتوب. يبقى لك أيًّا كان من سينفّذه.')}</p><a class="btn" href="${to('start/')}">${t('Write your brief', 'اكتب ملخّص مشروعك')}</a></div></section>`;

function shell(title, desc, body, cls = '', data, js = []) {
  const full = page === '' ? title : `${title} | ${t('Yusuf Soft', 'يوسف سوفت')}`, is404 = page === '404';
  const ld = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Yusuf Soft', alternateName: 'يوسف سوفت', url: site.url, logo: site.url + 'assets/app-icon.png', founder: { '@type': 'Person', name: 'Yusuf Mohamed', sameAs: [site.linkedin, site.github] }, address: { '@type': 'PostalAddress', addressLocality: 'Cairo', addressCountry: 'EG' } };
  return `<!doctype html>
<html lang="${L ? 'ar' : 'en'}" dir="${L ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${full}</title>
<meta name="description" content="${desc}">
${is404 ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${abs(page, L)}">
<link rel="alternate" hreflang="en" href="${abs(page, 0)}"><link rel="alternate" hreflang="ar" href="${abs(page, 1)}"><link rel="alternate" hreflang="x-default" href="${abs(page, 0)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Yusuf Soft"><meta property="og:title" content="${full}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${abs(page, L)}"><meta property="og:image" content="${site.url}assets/og-${L ? 'ar' : 'en'}.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="${L ? 'ar_EG' : 'en_US'}"><meta name="twitter:card" content="summary_large_image">`}
<meta name="theme-color" content="${G}">
<link rel="icon" href="${asset('favicon.svg')}" type="image/svg+xml"><link rel="apple-touch-icon" href="${asset('app-icon.png')}">
<link rel="preload" href="${asset('fonts/' + (L ? 'alexandria-arabic' : 'archivo') + '.woff2')}" as="font" type="font/woff2" crossorigin>
<style>@view-transition{navigation:auto}</style><link rel="stylesheet" href="${asset('site.css')}"><link rel="stylesheet" href="${asset('more.css')}">
${cls === 'home' ? `<script>if(matchMedia('(prefers-reduced-motion:no-preference)').matches&&window.WebGL2RenderingContext)document.documentElement.classList.add('gl')</script>` : ''}
${[page === '' && ld, data].filter(Boolean).map(x => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>`).join('')}
</head>
<body class="${cls}">
<a class="skip" href="#main">${t('Skip to content', 'انتقل إلى المحتوى')}</a>
<header class="top"><div class="wrap">
<a class="logo" href="${to('')}"><img src="${asset(`lockup-${L ? 'ar' : 'en'}-color.svg`)}" alt="${t('Yusuf Soft home', 'يوسف سوفت، الصفحة الرئيسية')}" height="34"></a>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" data-open="${t('Menu', 'القائمة')}" data-close="${t('Close', 'إغلاق')}">${t('Menu', 'القائمة')}</button>
<nav id="nav" aria-label="${t('Main', 'الرئيسية')}">${nav.map(([h, n]) => `<a href="${to(h)}"${page.startsWith(h) ? ' aria-current="page"' : ''}>${t(n)}</a>`).join('')}<a class="lang" lang="${L ? 'en' : 'ar'}" hreflang="${L ? 'en' : 'ar'}" href="${other()}">${L ? 'English' : 'العربية'}</a><a class="btn small" href="${to('start/')}"${page === 'start/' ? ' aria-current="page"' : ''}>${t('Start a project', 'ابدأ مشروعًا')}</a></nav>
</div></header>
<main id="main">${body}</main>
<footer class="foot"><div class="wrap"><img src="${asset(`lockup-${L ? 'ar' : 'en'}-reversed.svg`)}" alt="${t('Yusuf Soft', 'يوسف سوفت')}" height="44" loading="lazy"><p>${t('A software studio in Cairo, working in English and Arabic.', 'استوديو برمجيات في القاهرة يعمل بالعربية والإنجليزية.')}</p>
<nav aria-label="${t('Footer', 'التذييل')}">${nav.map(([h, n]) => `<a href="${to(h)}">${t(n)}</a>`).join('')}<a href="${to('start/')}">${t('Start a project', 'ابدأ مشروعًا')}</a><a href="${to('check/')}">${t('Check your site', 'افحص موقعك')}</a><a href="${to('privacy/')}">${t('Privacy', 'الخصوصية')}</a><a href="${site.linkedin}">LinkedIn</a><a href="${site.github}">GitHub</a></nav></div></footer>
<script src="${asset('site.js')}" defer></script>${js.map(j => `<script src="${asset(j)}" defer></script>`).join('')}
</body></html>`;
}

const pages = {
  '': () => shell(t('Yusuf Soft: websites, online stores and booking systems', 'يوسف سوفت: مواقع ومتاجر وأنظمة حجز'), t('A studio in Cairo that builds online stores, company websites, booking and the systems behind them, in English and Arabic. See your own site in seconds.', 'استوديو في القاهرة يبني المتاجر ومواقع الشركات والحجز والأنظمة خلفها بالعربية والإنجليزية. شاهد موقعك خلال ثوانٍ.'), `<canvas id="world" aria-hidden="true" data-src="${asset('world.js')}"></canvas>
<section class="hero" data-stage="hero"><p class="giant" aria-hidden="true"><span>${t('Yusuf', 'يوسف')}</span><span>${t('Soft', 'سوفت')}</span></p><div class="fallback">${heroArt()}</div><div class="wrap hfoot"><div class="say"><h1>${t('Websites that work as hard as you do.', 'مواقع تجتهد مثلك.')}</h1></div><div class="say"><p>${t('Stores, company sites and booking, in English and Arabic. Type your name and see yours now.', 'متاجر ومواقع شركات وحجز بالعربية والإنجليزية. اكتب اسمك وشاهد موقعك الآن.')}</p><div class="acts"><a class="btn" href="${to('try/')}">${t('Try your site', 'جرّب موقعك')}</a><a class="link" href="#street">${t('Walk our street', 'تمشَّ في شارعنا')}</a></div></div></div></section>
${street(h)}
<section class="block deep lid"><div class="wrap two"><h2>${t('What would help most?', 'ما الذي سيفيدك أكثر؟')}</h2><ul class="svc">${services.map(s => `<li><a href="${to('services/')}#${s.id}"><strong>${t(s.name)}</strong><span>${t(s.line)}</span></a></li>`).join('')}</ul></div></section>
${steps.map((s, i) => [1, 3].includes(i) ? '' : `<section class="stage ${['paper', 'sun', 'deep', 'grey', 'sun'][i]}" data-stage="${s.id}"><div class="pin wrap"><div class="say">${i ? '' : `<h2 class="lede">${t('How a project comes together', 'كيف يكتمل المشروع')}</h2>`}<h3>${t(s.name)}</h3><p class="big">${t(s.body)}</p><p class="stagenote">${t('You receive:', 'تستلم:')} ${t(s.out)}</p></div><div class="fallback">${figure(i)}</div></div></section>`).join('')}
<section class="block paper lid"><div class="wrap flip"><div><h2>${t('Arabic is built in, not added on', 'العربية جزء من البناء وليست إضافة')}</h2><p class="big">${t('Direction, numbers, line breaks and button order all change between the two languages. We design both at once. Switch this card and watch what moves.', 'الاتجاه والأرقام وأماكن كسر السطور وترتيب الأزرار كلها تتغيّر بين اللغتين. نصمّمهما معًا. بدّل لغة البطاقة ولاحظ ما يتحرّك.')}</p></div>${demo()}</div></section>
<section class="stage deep" data-stage="lock"><div class="pin wrap"><div class="say"><h2 class="huge">${t('Tell us what is not working.', 'أخبرنا بما لا يعمل كما تريد.')}</h2><p class="big">${t('Answer a few questions and leave with a written brief. It is yours to keep, whoever builds it.', 'أجب عن أسئلة قليلة واخرج بملخّص مكتوب. يبقى لك أيًّا كان من سينفّذه.')}</p><a class="btn" href="${to('start/')}">${t('Write your brief', 'اكتب ملخّص مشروعك')}</a></div><div class="fallback">${cast('hello')}</div></div></section>
<button type="button" id="sound" aria-pressed="false" data-on="${t('Sound is on', 'الصوت يعمل')}" data-off="${t('Turn sound on', 'شغّل الصوت')}">${t('Turn sound on', 'شغّل الصوت')}</button>`, 'home', null, ['street.js']),

  'work/': () => shell(t('The street', 'شارع أعمالنا'), t(`Walk past ${clients.length} projects by Yusuf Soft’s founder, open a door and use the site as its customer.`, `تمشَّ بين ${clients.length.toLocaleString('ar-EG')} مشروعًا لمؤسس يوسف سوفت، وافتح أي باب واستخدم الموقع كزبون.`), `${street(h, true)}${directory(h)}${cta()}`, 'work',
    { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: clients.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name[L], url: abs(`work/${c.id}/`, L) })) }, ['street.js']),

  'services/': () => shell(t('Services', 'خدماتنا'), t('Try a working sample of each service: online stores, company websites, booking, systems and website care.', 'جرّب نموذجًا يعمل لكل خدمة: المتاجر ومواقع الشركات والحجز والأنظمة ومتابعة المواقع.'), `${servicesPage(h)}${cta()}`, '',
    { '@context': 'https://schema.org', '@graph': [{ '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q[L], acceptedAnswer: { '@type': 'Answer', text: a[L] } })) }, ...services.map(s => ({ '@type': 'Service', name: s.name[L], description: s.line[L], areaServed: 'EG', provider: { '@type': 'Organization', name: 'Yusuf Soft', url: site.url } }))] }, ['demos.js']),

  'try/': () => shell(t('Try your site', 'جرّب موقعك'), t('Type your business name, pick a colour and see a first version of your website on a computer and a phone.', 'اكتب اسم نشاطك واختر لونًا وشاهد نسخة أولى من موقعك على الكمبيوتر والهاتف.'), tryPage(h), 'try', null, ['maker.js']),

  'check/': () => shell(t('Check your site', 'افحص موقعك'), t('Ten questions that show what to fix first on the website you already have.', 'عشرة أسئلة توضّح ما الذي تصلحه أولًا في موقعك الحالي.'), checkPage(h), '', null, ['demos.js']),

  'approach/': () => shell(t('How we work', 'كيف نعمل'), t('Five stages from first conversation to handover, and what you receive at the end of each.', 'خمس مراحل من أول محادثة حتى التسليم، وما تستلمه في نهاية كل مرحلة.'), `
<section class="head"><div class="wrap"><h1>${t('How we work', 'كيف نعمل')}</h1><p>${t('Our mark is a three-way joint, a way of building where every piece rests on the next and none can slip. Projects work the same way.', 'علامتنا وصلة ثلاثية، طريقة بناء تستند فيها كل قطعة إلى التي تليها فلا تنزلق أي منها. وهكذا تسير المشاريع.')}</p></div></section>
<div class="wrap"><ol class="stages">${steps.map((s, i) => `<li>${figure(i)}<div><h2>${t(s.name)}</h2><p class="big">${t(s.body)}</p><p class="out"><span>${t('You receive', 'تستلم')}</span> ${t(s.out)}</p></div></li>`).join('')}</ol></div>${cta()}`),

  'about/': () => shell(t('About', 'من نحن'), t('Yusuf Soft is a founder-led software studio in Cairo, started by software engineer Yusuf Mohamed.', 'يوسف سوفت استوديو برمجيات في القاهرة يقوده مؤسسه مهندس البرمجيات يوسف محمد.'), `
<section class="head with"><div class="wrap"><h1>${t('A small studio, on purpose.', 'استوديو صغير عن قصد.')}</h1><p>${t('The person you speak to is the person who builds. That keeps answers quick and responsibility clear.', 'من تتحدث إليه هو من ينفّذ. هكذا تبقى الإجابات سريعة والمسؤولية واضحة.')}</p>${cast('stand', 'who', t('Ink drawing of Yusuf Mohamed standing with arms crossed', 'رسم بالحبر ليوسف محمد واقفًا مكتوف الذراعين'), true)}</div></section>
<section class="block"><div class="wrap two"><h2>${t('Who runs it', 'من يديره')}</h2><div class="prose"><p class="big">${t('Yusuf Soft was founded by Yusuf Mohamed, a software engineer in Cairo who works on AI platforms, automation and web applications.', 'أسّس يوسف سوفت المهندس يوسف محمد، مهندس برمجيات في القاهرة يعمل على منصات الذكاء الاصطناعي والأتمتة وتطبيقات الويب.')}</p><p>${t('The projects on this site were built by our founder. Some were made while working at an agency, and each page says so.', 'المشاريع المعروضة هنا من تنفيذه. بعضها أُنجز ضمن العمل في وكالة، وتذكر كل صفحة ذلك.')}</p><p><a href="${site.linkedin}">${t('Yusuf on LinkedIn', 'يوسف على LinkedIn')}</a></p></div></div></section>
<section class="block sun"><div class="wrap two"><h2>${t('What we hold to', 'ما نلتزم به')}</h2><dl class="rules">${[
  [['Say what stage it is at', 'نذكر المرحلة الحقيقية'], ['A preview is called a preview. We do not show numbers we cannot prove.', 'المعاينة نسمّيها معاينة. ولا نعرض أرقامًا لا نستطيع إثباتها.']],
  [['Two languages, one standard', 'لغتان بمستوى واحد'], ['When a project needs Arabic and English, neither is finished until both are.', 'عندما يحتاج المشروع إلى العربية والإنجليزية فلا تكتمل إحداهما قبل الأخرى.']],
  [['Leave nothing locked', 'لا نترك شيئًا مغلقًا'], ['You can take the finished work to anyone. We hand over what they would need.', 'يمكنك أن تكمل العمل مع أي جهة، ونسلّمك ما ستحتاج إليه.']],
].map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl></div></section>${cta()}`),

  'start/': () => shell(t('Start a project', 'ابدأ مشروعًا'), t('Answer a few questions and get a written project brief to copy and send.', 'أجب عن أسئلة قليلة واحصل على ملخّص مكتوب لمشروعك تنسخه وترسله.'), startPage(), 'start'),

  'privacy/': () => shell(t('Privacy', 'الخصوصية'), t('What this website stores and sends: nothing about you.', 'ما الذي يحفظه هذا الموقع ويرسله: لا شيء عنك.'), `
<section class="head"><div class="wrap"><h1>${t('Privacy', 'الخصوصية')}</h1><p>${t('This website has no analytics, advertising or cookies.', 'لا يستخدم هذا الموقع أدوات تحليل أو إعلانات أو ملفات تعريف ارتباط.')}</p></div></section>
<section class="block"><div class="wrap prose"><h2>${t('Your brief', 'ملخّص مشروعك')}</h2><p>${t('What you type on the start page stays in your browser and disappears when you close the page. A site you try or a check you run is passed to the start page inside the same browser tab, and only when you ask for it. It reaches us only if you copy it and send it.', 'ما تكتبه في صفحة البدء يبقى في متصفحك ويختفي عند إغلاق الصفحة. والموقع الذي تجرّبه أو الفحص الذي تجريه ينتقل إلى صفحة البدء داخل علامة التبويب نفسها وفقط عندما تطلب ذلك. ولا يصل إلينا إلا إذا نسخته وأرسلته.')}</p><h2>${t('Hosting', 'الاستضافة')}</h2><p>${t('The site is hosted on GitHub Pages. GitHub records visitor IP addresses for security, under its own privacy statement.', 'الموقع مستضاف على GitHub Pages. يسجّل GitHub عناوين IP للزوار لأغراض الأمان وفق بيان الخصوصية الخاص به.')}</p><p><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">${t('Read GitHub’s privacy statement', 'اقرأ بيان الخصوصية لدى GitHub')}</a></p><h2>${t('Links', 'الروابط')}</h2><p>${t('Project previews, LinkedIn and GitHub are separate websites with their own policies.', 'معاينات المشاريع وLinkedIn وGitHub مواقع منفصلة لها سياساتها.')}</p></div></section>`),

  '404': () => shell(t('Page not found', 'الصفحة غير موجودة'), t('This page does not exist.', 'هذه الصفحة غير موجودة.'), `
<section class="head tall with"><div class="wrap">${cast('lost', 'who', '', true)}<h1>${t('This piece is missing.', 'هذه القطعة ناقصة.')}</h1><p>${t('The page has moved or never existed.', 'نُقلت الصفحة أو لم تكن موجودة.')} <span lang="ar" dir="rtl">الصفحة غير موجودة.</span></p><div class="acts"><a class="btn" href="${to('')}">${t('Go to the home page', 'اذهب إلى الصفحة الرئيسية')}</a><a class="link" href="${site.url}ar/" lang="ar">الصفحة الرئيسية بالعربية</a></div></div></section>`),
};
clients.forEach(c => pages[`work/${c.id}/`] = () => shell(t(c.name), `${t(c.title)}. ${t(c.what)}.`, inside(h, c), 'shop', null, ['demos.js']));

function demo() {
  return `<div class="demo" data-demo><div class="seg" role="group" aria-label="${t('Card language', 'لغة البطاقة')}"><button type="button" data-l="en" lang="en" aria-pressed="${!L}">English</button><button type="button" data-l="ar" lang="ar" aria-pressed="${!!L}">العربية</button></div>
${[0, 1].map(l => { const x = (e, a) => l ? a : e; return `<div class="card" lang="${l ? 'ar' : 'en'}" dir="${l ? 'rtl' : 'ltr'}" data-card="${l ? 'ar' : 'en'}"${l === L ? '' : ' hidden'}><p class="ct">${x('Sunset boat trip', 'رحلة مركب وقت الغروب')}</p><dl><div><dt>${x('Date', 'التاريخ')}</dt><dd>${x('Friday, 14 May', 'الجمعة ١٤ مايو')}</dd></div><div><dt>${x('Guests', 'الضيوف')}</dt><dd>${x('2 adults, 1 child', 'بالغان وطفل')}</dd></div><div><dt>${x('Total', 'الإجمالي')}</dt><dd>${x('EGP 2,450', '٢٬٤٥٠ ج.م')}</dd></div></dl><div class="cb"><span class="cbtn">${x('Confirm', 'تأكيد')}</span><span class="cbtn ghost">${x('Change', 'تعديل')}</span></div><p class="note">${x('Example card', 'بطاقة توضيحية')}</p></div>`; }).join('')}</div>`;
}

function startPage() {
  const f = (id, label, input, hint = '') => `<div class="field"><label for="${id}">${label}</label>${hint ? `<p class="hint" id="${id}-h">${hint}</p>` : ''}${input}<p class="err" id="${id}-e" hidden></p></div>`;
  const opt = a => a.map(([v, x]) => `<option value="${v}">${t(x)}</option>`).join('');
  return `<section class="head with"><div class="wrap"><h1>${t('Write your brief', 'اكتب ملخّص مشروعك')}</h1><p>${t('It takes about three minutes. The brief builds itself beside your answers, and nothing is sent until you send it.', 'يستغرق نحو ثلاث دقائق. يتكوّن الملخّص بجوار إجاباتك، ولا يُرسل شيء حتى ترسله أنت.')}</p>${cast('hello', 'who', '', true)}</div></section>
<div class="wrap brief"><form id="brief" novalidate data-email="${site.email}" data-wa="${site.whatsapp}" data-lang="${L ? 'ar' : 'en'}">
<fieldset id="need" class="field"><legend>${t('What do you need?', 'ماذا تحتاج؟')}</legend><p class="hint">${t('Choose all that apply.', 'اختر كل ما ينطبق.')}</p><div class="picks">${services.map(s => `<label><input type="checkbox" name="need" value="${s.id}" data-label="${t(s.name)}"><span>${t(s.name)}</span></label>`).join('')}<label><input type="checkbox" name="need" value="unsure" data-label="${t('Not sure yet', 'لست متأكدًا بعد')}"><span>${t('Not sure yet', 'لست متأكدًا بعد')}</span></label></div><p class="err" id="need-e" hidden></p></fieldset>
${f('problem', t('What is not working today?', 'ما الذي لا يعمل اليوم؟'), '<textarea id="problem" rows="5" maxlength="1500" aria-describedby="problem-h problem-e"></textarea>', t('A few plain sentences are enough.', 'تكفي بضع جمل بسيطة.'))}
${f('success', t('How will you know it worked? (optional)', 'كيف ستعرف أنه نجح؟ (اختياري)'), '<textarea id="success" rows="3" maxlength="800"></textarea>')}
<div class="pair">${f('langs', t('Languages', 'اللغات'), `<select id="langs">${opt([['both', ['English and Arabic', 'العربية والإنجليزية']], ['en', ['English', 'الإنجليزية']], ['ar', ['Arabic', 'العربية']], ['other', ['Other', 'لغات أخرى']]])}</select>`)}
${f('when', t('When do you need it?', 'متى تحتاجه؟'), `<select id="when">${opt([['flexible', ['Flexible', 'الموعد مرن']], ['1m', ['Within a month', 'خلال شهر']], ['3m', ['Within three months', 'خلال ثلاثة أشهر']], ['later', ['Later than that', 'بعد ذلك']]])}</select>`)}</div>
${f('budget', t('Budget, if you have one (optional)', 'الميزانية إن وُجدت (اختياري)'), '<input id="budget" type="text" maxlength="80">')}
<div class="pair">${f('name', t('Your name', 'اسمك'), '<input id="name" type="text" autocomplete="name" maxlength="80" aria-describedby="name-e">')}${f('company', t('Company (optional)', 'الشركة (اختياري)'), '<input id="company" type="text" autocomplete="organization" maxlength="80">')}</div>
${f('contact', t('Email or phone for our reply', 'بريد أو هاتف للرد عليك'), '<input id="contact" type="text" maxlength="120" aria-describedby="contact-e">')}
</form>
<aside class="sheet" aria-label="${t('Your brief', 'ملخّص مشروعك')}"><h2>${t('Project brief', 'ملخّص المشروع')}</h2><pre id="out" tabindex="0" aria-label="${t('Brief text', 'نص الملخّص')}"></pre><button class="btn ink" type="button" id="copy">${t('Copy brief', 'انسخ الملخّص')}</button><p id="said" role="status"></p><div id="send" hidden><p>${t('Now send it to us:', 'أرسله إلينا الآن:')}</p><div class="acts"></div></div><noscript><p>${t('This page needs JavaScript to write the brief. You can message us on LinkedIn instead.', 'تحتاج هذه الصفحة إلى JavaScript لكتابة الملخّص. يمكنك مراسلتنا على LinkedIn.')}</p><a href="${site.linkedin}">LinkedIn</a></noscript></aside></div>`;
}

fs.rmSync(OUT, { recursive: true, force: true });
const copy = (a, b) => fs.cpSync(path.join(ROOT, a), path.join(OUT, 'assets', b), { recursive: true });
copy('src/site.css', 'site.css'); copy('src/more.css', 'more.css'); copy('src/demos.js', 'demos.js'); copy('src/sample', 'sample'); copy('src/site.js', 'site.js'); copy('src/shots', 'shots'); copy('src/fonts', 'fonts'); copy('src/art', 'art'); copy('src/cast', 'cast'); fs.rmSync(path.join(OUT, 'assets/cast/cast.json'));
for (const f of ['lockup-en-reversed.svg', 'lockup-ar-reversed.svg', 'lockup-en-color.svg', 'lockup-ar-color.svg', 'favicon.svg', 'mark-reversed.svg']) copy('brand/logo/' + f, f);
if (fs.existsSync(path.join(ROOT, 'brand/social'))) { copy('brand/social/og-en.png', 'og-en.png'); copy('brand/social/og-ar.png', 'og-ar.png'); copy('brand/social/app-icon.png', 'app-icon.png'); }
fs.mkdirSync(path.join(OUT, 'assets/world')); for (const f of fs.readdirSync(path.join(ROOT, 'src/world'))) if (f.endsWith('.webp')) copy('src/world/' + f, 'world/' + f);
buildSync({ entryPoints: [path.join(ROOT, 'src/world.js')], outfile: path.join(OUT, 'assets/world.js'), bundle: true, minify: true, format: 'iife', target: 'es2022', legalComments: 'eof' });
for (const f of ['street.js', 'maker.js']) buildSync({ entryPoints: [path.join(ROOT, 'src', f)], outfile: path.join(OUT, 'assets', f), bundle: true, minify: true, format: 'iife', target: 'es2022' });
let count = 0;
for (page of Object.keys(pages)) for (L of page === '404' ? [0] : [0, 1]) {
  const file = page === '404' ? '404.html' : (L ? 'ar/' : '') + page + 'index.html';
  fs.mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true }); fs.writeFileSync(path.join(OUT, file), pages[page]()); count++;
}
const list = Object.keys(pages).filter(p => p !== '404');
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${list.flatMap(p => [0, 1].map(l => `<url><loc>${abs(p, l)}</loc><xhtml:link rel="alternate" hreflang="en" href="${abs(p, 0)}"/><xhtml:link rel="alternate" hreflang="ar" href="${abs(p, 1)}"/></url>`)).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.url}sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
console.log(`built ${count} pages`);
