// npm run build   writes the whole website to docs/ (the folder GitHub Pages serves)
import { buildSync, transformSync } from 'esbuild'; import { createHash } from 'node:crypto'; import fs from 'node:fs'; import path from 'node:path';
import { MUSIC, keepForm, site, nav, services, steps } from './content.mjs'; import { quotePage } from './quote.mjs'; import { HEAD, graph, texts, answersPage } from './seo.mjs'; import { FEATURES } from './features.mjs'; import { clients, AGENCY } from './clients.mjs';
import { hard, street, directory, inside, tryPage, DEMO, FAQ, Q } from './pages.mjs'; import { servicesPage, approachPage, aboutPage, checkPage, ICONS } from './acts.mjs'; import { pic as draws } from './street.mjs';
import { homePage } from './home.mjs'; import { callPage } from './call.mjs';
const ROOT = path.resolve(import.meta.dirname, '..'), OUT = path.join(ROOT, 'docs');
const G = '#FDBE14', layers = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'art/layers.json')));
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const CAST = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'cast/cast.json')));
let L = 0, page = '';
const t = (en, ar) => { const v = Array.isArray(en) ? en : [en, ar]; if (!v[0] || !v[1]) throw Error('Missing translation: ' + v); return esc(v[L]); };
const up = () => '../'.repeat(page.split('/').length - 1 + L);             // page: '' | 'work/' | 'work/x/'
// Code files carry a stamp of their content, so a phone that kept an old copy asks for the new one.
const STAMP = createHash('sha1').update(fs.readdirSync(import.meta.dirname).filter(f => /\.(js|css|mjs)$/.test(f)).sort().map(f => fs.readFileSync(path.join(import.meta.dirname, f))).join('')).digest('hex').slice(0, 8);
const asset = p => (page === '404' ? site.url : up()) + 'assets/' + p + (/\.(js|css)$/.test(p) ? '?v=' + STAMP : '');
const to = p => (page === '404' ? site.url + (L ? 'ar/' : '') : '../'.repeat(page.split('/').length - 1)) + p || './';
const other = () => page === '404' ? site.url + (L ? '' : 'ar/') : L ? up() + page || './' : up() + 'ar/' + page;
const abs = (p, l) => site.url + (l ? 'ar/' : '') + p;

const art = (n, cls = '') => `<img class="${cls}" src="${asset('art/' + n + '.webp')}" alt="" width="${layers[n].pw}" height="${layers[n].ph}" loading="lazy" decoding="async">`;
const heroArt = () => `<div class="scene" role="img" aria-label="${t('Ink drawing of founder Yusuf Mohamed at his laptop, a finger to his temple, with a light bulb, a code window and a rocket around him', 'رسم بالحبر للمؤسس يوسف محمد أمام حاسوبه وإصبعه عند صدغه، وحوله مصباح ونافذة كود وصاروخ')}">${Object.entries(layers).filter(([, l]) => 'x' in l).map(([n, l], i) => `<img class="ly ly-${n}" src="${asset('art/' + n + '.webp')}" alt="" width="${l.pw}" height="${l.ph}" style="left:${l.x}%;top:${l.y}%;width:${l.w}%;--i:${i}"${n === 'figure' ? ' fetchpriority="high"' : ''}>`).join('')}</div>`;
const cast = (n, cls = '', alt = '', eager) => `<img class="cast ${cls}" src="${asset('cast/' + n + '.webp')}" alt="${alt}" width="${CAST[n].w}" height="${CAST[n].h}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;   // the founder, drawn in different places and hours

const h = { t, to, asset, cast, CAST, get L() { return L; }, num: n => n.toLocaleString(L ? 'ar-EG' : 'en'), money: n => L ? `${n.toLocaleString('ar-EG')} ج.م` : `EGP ${n.toLocaleString('en')}` };
const post = (subject, body) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const HI = post('A question about a project', 'Hello Yusuf, I saw your website and want to ask about a project.\n\n');
const chat = () => `<a class="ic" href="${HI}" aria-label="Email us" title="Email us"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round" d="M3 5.500h18v13H3zM3.500 6l8.500 7 8.500-7"/></svg></a>`;
const snd = () => !MUSIC ? '' : `<button class="snd" type="button" data-snd aria-pressed="false" title="Music and sounds"><span class="sr">Music and sounds</span><i></i><i></i><i></i><i></i></button>`;
// Every page ends the same way: one sentence and one next step. Yellow is kept for this and for the button to press.
const NEXT = {
  'services/': ['Now see it in real projects.', 'Go inside the websites we built and look at every feature.', 'Go to our work', 'work/'],
  'work/': ['Now see yours.', 'Type your business name and your own version appears in seconds.', 'Design yours', 'try/'],
  'approach/': ['Ready for the first step?', 'Choose what you need and the price appears on the page.', 'Get a price', 'quote/'],
  'answers/': ['Still have a question?', 'Choose what you need and the price appears on the page. Or ask in a call.', 'Get a price', 'quote/'],
  'about/': ['Now let’s talk about yours.', 'Choose what you need and the price appears on the page.', 'Get a price', 'quote/'],
};
const cta = (c) => { const [a, b, go, where] = c ? ['Want something like this?', 'Choose what you need and the price appears on the page.', 'Get a price', 'quote/'] : NEXT[page], k = c && { shop: 'stores', food: 'stores', school: 'booking', clinic: 'booking', trip: 'booking' }[c.like]; return `<section class="cta"><div class="wrap">${cast(page === 'about/' ? 'coffee' : 'walk', 'fly')}<h2>${a}</h2><p>${b}</p><div class="acts"><a class="btn ink" href="${to(where)}${c ? `?k=${k || (c.d === 'night' ? 'systems' : 'websites')}` : ''}">${go}</a><a class="link" href="${to('call/')}">Book a call</a></div></div></section>`; };

function shell(title, desc, body, cls = '', data, js = []) {
  if (HEAD[page]) [title, desc] = HEAD[page];
  const full = page === '' ? title : `${title} | Yusuf Soft`, is404 = page === '404', own = page.startsWith('work/') && page !== 'work/' && page.slice(5, -1), img = `${site.url}assets/${own && fs.existsSync(path.join(ROOT, `src/og/${own}.jpg`)) ? `og/${own}.jpg` : 'og-en.png'}`, ld = !is404 && graph(page, full, desc, img, FEATURES[own]?.list);
  return `<!doctype html>
<html lang="${L ? 'ar' : 'en'}" dir="${L ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${full}</title>
<meta name="description" content="${desc}">
${is404 ? `<meta name="robots" content="noindex"><script>var p=location.pathname,q=p.replace('/ar/','/').replace('/work/sakkary/','/work/sakkary1958/');q!==p&&location.replace(q+location.hash)</script>` : `<link rel="canonical" href="${abs(page, L)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Yusuf Soft"><meta property="og:title" content="${full}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${abs(page, L)}"><meta property="og:image" content="${img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="${L ? 'ar_EG' : 'en_US'}"><meta property="og:image:alt" content="${own ? `The ${title.split(':')[0]} website` : 'The drawn street of Yusuf Soft'}"><meta name="twitter:card" content="summary_large_image"><meta name="robots" content="max-image-preview:large,max-snippet:-1"><link rel="alternate" type="text/plain" href="${site.url}llms.txt" title="This site as plain text">`}
<meta name="theme-color" content="${G}">
<link rel="icon" href="${asset('favicon.svg')}" type="image/svg+xml"><link rel="apple-touch-icon" href="${asset('app-icon.png')}">
<link rel="preload" href="${asset('fonts/' + (L ? 'alexandria-arabic' : 'archivo') + '.woff2')}" as="font" type="font/woff2" crossorigin>
<style>@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}</style><script>addEventListener('pagereveal',function(e){var r;try{r=JSON.parse(sessionStorage.getItem('ys-in'));sessionStorage.removeItem('ys-in')}catch(x){}var v=e.viewTransition;if(!v||!r||!v.types||Date.now()-r.t>8000)return;v.types.add('in');v.ready.then(function(){var n={pseudoElement:'::view-transition-new(root)',duration:r.door?720:460,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'},c=r.c;document.documentElement.animate(r.door?[{clipPath:'inset(34% 45% 30%)',transform:'scale(1.35)'},{clipPath:'inset(0)',transform:'none'}]:[{clipPath:'inset('+c.join('px ')+'px)'},{clipPath:'inset(0)'}],n)}).catch(function(){})})</script><link rel="stylesheet" href="${asset('all.css')}">${page === '' ? `<link rel="stylesheet" href="${asset('walk.css')}">` : ''}

${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body class="${cls}"${page === 'start/' ? '' : ` data-start="${to('start/')}"`}>
<a class="skip" href="#main">${t('Skip to content', 'انتقل إلى المحتوى')}</a>
<header class="top"><div class="wrap">
<a class="logo" href="${to('')}"><img src="${asset('mark-color.svg')}" alt="${t('Yusuf Soft home', 'يوسف سوفت، الصفحة الرئيسية')}" width="40" height="40"></a>
<div class="topc">${chat()}</div>${snd()}<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" data-open="${t('Menu', 'القائمة')}" data-close="${t('Close', 'إغلاق')}">${t('Menu', 'القائمة')}</button>
<nav id="nav" aria-label="${t('Main', 'الرئيسية')}">${nav.map(([h, n]) => `<a href="${to(h)}"${page.startsWith(h) ? ' aria-current="page"' : ''}>${t(n)}</a>`).join('')}<a class="btn small" href="${to('quote/')}"${page === 'quote/' ? ' aria-current="page"' : ''}>${t('Get a price', 'اعرف السعر')}</a></nav>
</div></header>
<main id="main">${body}</main>
<aside class="dock" aria-label="${t('Talk to us', 'تواصل معنا')}">${page === 'quote/' ? '' : `<a class="dk-q" href="${to('quote/')}"><img src="${asset('scene/paperq.webp')}" alt="" width="46" height="58"><span>${t('Get a price', 'اعرف السعر')}</span></a>`}${chat()}</aside>
<footer class="foot"><div class="f-street" aria-hidden="true"><div class="f-sky"></div><img class="f-tree" src="${asset('scene/tree.webp')}" alt="" loading="lazy"><img class="f-lamp" src="${asset('scene/lamp.webp')}" alt="" loading="lazy"><img class="f-cat" src="${asset('scene/cat.webp')}" alt="" loading="lazy"><button class="f-tuk" type="button" tabindex="-1" data-tuk><img src="${asset('scene/tuk.webp')}" alt="" loading="lazy"></button></div>
<div class="f-in"><div class="wrap"><div class="f-say"><a class="f-logo" href="${to('')}"><img src="${asset('lockup-en-reversed.svg')}" alt="Yusuf Soft home" height="56" loading="lazy"></a><p>A software studio in Cairo<span data-cairo></span></p><p class="f-ct"><a href="${HI}">${site.email}</a><bdi dir="ltr">+20 10 39191542</bdi></p>${MUSIC ? `<button class="f-snd" type="button" data-snd aria-pressed="false">Music and sounds: <b>off</b></button>` : ''}</div>
<nav aria-label="Footer"><div><h3>See</h3>${nav.map(([h, n]) => `<a href="${to(h)}">${t(n)}</a>`).join('')}</div><div><h3>Start</h3><a href="${to('quote/')}">Get a price</a><a href="${to('call/')}">Book a call</a><a href="${to('start/')}">Start a project</a><a href="${to('check/')}">Check your site</a><a href="${to('answers/')}">Answers</a><a href="${to('privacy/')}">Privacy</a></div><div><h3>Find us</h3><a href="${HI}">Email</a><a href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a href="${site.github}" target="_blank" rel="noopener">GitHub</a></div></nav></div></div></footer>
<script src="${asset('site.js')}" defer></script><script src="${asset('bag.js')}" defer></script><script src="${asset('touch.js')}" defer></script><script src="${asset('enter.js')}" defer></script><script src="${asset('sound.js')}" defer></script>${js.map(j => `<script src="${asset(j)}" defer></script>`).join('')}
</body></html>`;
}

const pages = {
  '': () => shell(t('Yusuf Soft: websites, online stores and booking systems', 'يوسف سوفت: مواقع ومتاجر وأنظمة حجز'), t('A studio in Cairo that builds online stores, company websites, booking and the systems behind them. See your own site in seconds.', 'استوديو في القاهرة يبني المتاجر ومواقع الشركات والحجز والأنظمة خلفها بالعربية والإنجليزية. شاهد موقعك خلال ثوانٍ.'), homePage(h, DEMO), 'home', null, ['demos.js', 'acts.js', 'home.js', 'send.js']),

  'work/': () => shell('Our work', t(`${clients.length} real websites and systems. Go inside each one and see everything it does.`, `تمشَّ بين ${clients.length.toLocaleString('ar-EG')} مشروعًا لمؤسس يوسف سوفت، وافتح أي باب واستخدم الموقع كزبون.`), `${street(h)}${directory(h)}${cta()}`, 'work',
    { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: clients.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name[L], url: abs(`work/${c.id}/`, L) })) }, ['street.js']),

  'services/': () => shell(t('Services', 'خدماتنا'), t('Try a working sample of each service: online stores, company websites, booking, systems and website care.', 'جرّب نموذجًا يعمل لكل خدمة: المتاجر ومواقع الشركات والحجز والأنظمة ومتابعة المواقع.'), `${servicesPage(h, DEMO, FAQ)}${hard(h)}${cta()}`, '',
    { '@context': 'https://schema.org', '@graph': [{ '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q[L], acceptedAnswer: { '@type': 'Answer', text: a[L] } })) }, ...services.map(s => ({ '@type': 'Service', name: s.name[L], description: s.line[L], areaServed: 'EG', provider: { '@type': 'Organization', name: 'Yusuf Soft', url: site.url } }))] }, ['demos.js', 'acts.js']),

  'try/': () => shell('Design yours', t('Type your business name, pick a colour and see a first version of your website on a computer and a phone.', 'اكتب اسم نشاطك واختر لونًا وشاهد نسخة أولى من موقعك على الكمبيوتر والهاتف.'), tryPage(h), 'try', null, ['maker.js']),

  'check/': () => shell(t('Check your site', 'افحص موقعك'), t('Ten questions that show what to fix first on the website you already have.', 'عشرة أسئلة توضّح ما الذي تصلحه أولًا في موقعك الحالي.'), checkPage(h, Q), '', null, ['demos.js', 'acts.js']),

  'quote/': () => shell(t('Get a price', 'اعرف السعر'), t('Choose what you need and see an estimate in EGP straight away, with the time it takes. Send it by email or save it.', 'اختر ما تحتاجه وشاهد السعر المبدئي بالجنيه فورًا مع المدة. أرسله على واتساب أو احفظه.'), quotePage(h, site.email), 'start', null, ['send.js', 'mail.js', 'card.js', 'quote.js']),

  'approach/': () => shell('How we work', 'Follow a made-up kitchen through our five stages, from first conversation to handover, and see what you receive at each.', `${approachPage(h)}${cta()}`, '', null, ['acts.js']),

  'about/': () => shell('About', 'Yusuf Soft is a founder-led software studio in Cairo, started by software engineer Yusuf Mohamed. Ask him yourself.', `${aboutPage(h, AGENCY)}${cta()}`, '', null, ['acts.js']),

  'call/': () => shell('Book a call', 'Pick a day and an hour, write what the call is for, and talk to the person who builds. Sunday to Thursday, 9 to 6, Cairo.', callPage(h), 'start', null, ['call.js']),
  'start/': () => shell(t('Start a project', 'ابدأ مشروعًا'), t('Answer a few questions and get a written project brief to copy and send.', 'أجب عن أسئلة قليلة واحصل على ملخّص مكتوب لمشروعك تنسخه وترسله.'), startPage(), 'start', null, ['send.js']),

  'answers/': () => shell('', '', answersPage(h) + cta(), '', null),
  'privacy/': () => shell(t('Privacy', 'الخصوصية'), t('What this website stores and sends: nothing about you.', 'ما الذي يحفظه هذا الموقع ويرسله: لا شيء عنك.'), `
<section class="head with"><div class="wrap"><h1>What we know about you: nothing.</h1><p>This website has no analytics, advertising or cookies. The cat checks.</p>${draws(h, 'cat', 'who', false)}</div></section>
<section class="block"><div class="wrap prose"><h2>${t('Your brief', 'ملخّص مشروعك')}</h2><p>${t('What you type on the start page stays in your browser and disappears when you close the page. A site you try or a check you run is passed to the start page inside the same browser tab, and only when you ask for it. It reaches us only if you copy it and send it. The list of things you want, the projects you opened, the need you chose' + (MUSIC ? ', the business name you typed and whether the music is on' : ' and the business name you typed') + ' are kept on your own device, so they are still there next time.', 'ما تكتبه في صفحة البدء يبقى في متصفحك ويختفي عند إغلاق الصفحة. والموقع الذي تجرّبه أو الفحص الذي تجريه ينتقل إلى صفحة البدء داخل علامة التبويب نفسها وفقط عندما تطلب ذلك. ولا يصل إلينا إلا إذا نسخته وأرسلته. أما الأفكار في حقيبتك والأبواب التي فتحتها فتُحفظ على جهازك أنت لتجدها في المرة القادمة.')}</p>${site.booking ? `<h2>Calls and requests you send</h2><p>When you book a call or press Send it to Yusuf, your name, email, phone if you give one, and what you wrote are saved in a Google Sheet and Google Calendar that belong to Yusuf Soft, and mailed to you and to us. Nobody else gets them. Write to us and we delete them.</p>` : ''}${MUSIC ? `<h2>Music</h2><p>The tune was written for this website and plays only when you press the music button. It uses recorded instruments under the <span>Creative Commons Attribution 3.0</span> licence, edited and mixed by us: nylon guitar and double bass from tonejs-instruments by Nicholaus Brosowsky, and the Salamander Grand Piano by Alexander Holm.</p>` : ''}<h2>${t('Hosting', 'الاستضافة')}</h2><p>${t('The site is hosted on GitHub Pages. GitHub records visitor IP addresses for security, under its own privacy statement.', 'الموقع مستضاف على GitHub Pages. يسجّل GitHub عناوين IP للزوار لأغراض الأمان وفق بيان الخصوصية الخاص به.')}</p><p><a target="_blank" rel="noopener" href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">${t('Read GitHub’s privacy statement', 'اقرأ بيان الخصوصية لدى GitHub')}</a></p><h2>${t('Links', 'الروابط')}</h2><p>${t('Project websites, LinkedIn and GitHub are separate services with their own policies. Some project pages can run the client’s real website inside ours. It loads only when you press the button, and from then on that website’s own rules apply inside the window.', 'مواقع المشاريع وواتساب وSignal وLinkedIn وGitHub خدمات منفصلة لها سياساتها. ويمكن لبعض صفحات المشاريع تشغيل موقع العميل الحقيقي داخل صفحتنا، ولا يُحمَّل إلا عندما تضغط الزر، ومن وقتها تنطبق قواعد ذلك الموقع داخل الشاشة.')}</p></div></section>`),

  '404': () => shell(t('Page not found', 'الصفحة غير موجودة'), t('This page does not exist.', 'هذه الصفحة غير موجودة.'), `
<section class="head tall with"><div class="wrap">${cast('lost', 'who', '', true)}<h1>${t('This piece is missing.', 'هذه القطعة ناقصة.')}</h1><p>${t('The page has moved or never existed.', 'نُقلت الصفحة أو لم تكن موجودة.')}</p><div class="acts"><a class="btn" href="${to('')}">${t('Go to the home page', 'اذهب إلى الصفحة الرئيسية')}</a></div></div></section>`),
};
clients.forEach(c => pages[`work/${c.id}/`] = () => shell(`${t(c.name)}: ${t(c.what).toLowerCase()} on ${t(c.tech).replace(/^WordPress with its own theme$/, 'WordPress').replace('WordPress and WooCommerce', 'WooCommerce')}`.replace(/ on (HTML|Python).*$/, ''), `${t(c.title)}. See ${FEATURES[c.id]?.list?.length || 'the'} features of the ${t(c.name)} website, built with ${t(c.tech)}, one by one.`.slice(0, 200), `${inside(h, c)}${cta(c)}`, 'shop', null, ['demos.js', 'tour.js', ...(c.id === 'myfinance' ? ['myfinance.js'] : [])]));

function demo() {
  return `<div class="demo" data-demo><div class="seg" role="group" aria-label="${t('Card language', 'لغة البطاقة')}"><button type="button" data-l="en" lang="en" aria-pressed="${!L}">English</button><button type="button" data-l="ar" lang="ar" aria-pressed="${!!L}">العربية</button></div>
${[0, 1].map(l => { const x = (e, a) => l ? a : e; return `<div class="card" lang="${l ? 'ar' : 'en'}" dir="${l ? 'rtl' : 'ltr'}" data-card="${l ? 'ar' : 'en'}"${l === L ? '' : ' hidden'}><p class="ct">${x('Sunset boat trip', 'رحلة مركب وقت الغروب')}</p><dl><div><dt>${x('Date', 'التاريخ')}</dt><dd>${x('Friday, 14 May', 'الجمعة ١٤ مايو')}</dd></div><div><dt>${x('Guests', 'الضيوف')}</dt><dd>${x('2 adults, 1 child', 'بالغان وطفل')}</dd></div><div><dt>${x('Total', 'الإجمالي')}</dt><dd>${x('EGP 2,450', '٢٬٤٥٠ ج.م')}</dd></div></dl><div class="cb"><span class="cbtn">${x('Confirm', 'تأكيد')}</span><span class="cbtn ghost">${x('Change', 'تعديل')}</span></div><p class="note">${x('Example card', 'بطاقة توضيحية')}</p></div>`; }).join('')}</div>`;
}

function startPage() {
  const f = (id, label, input, hint = '') => `<div class="field"><label for="${id}">${label}</label>${hint ? `<p class="hint" id="${id}-h">${hint}</p>` : ''}${input}<p class="err" id="${id}-e" hidden></p></div>`;
  const opt = a => a.map(([v, x]) => `<option value="${v}">${t(x)}</option>`).join('');
  return `<section class="brf-p"><div class="wrap brief"><div><h1>Write your brief</h1><p class="big">Three minutes. He writes while you answer, and nothing is sent until you send it.</p>
<form id="brief" novalidate data-email="${site.email}" data-lang="en">
<div class="grp"><h2>The job</h2><fieldset id="need" class="field"><legend>What do you need?</legend><p class="hint">Choose all that apply.</p><div class="need6">${services.map(s => `<label><input type="checkbox" name="need" value="${s.id}" data-label="${t(s.name)}"><span>${t(s.name)}</span>${draws(h, ICONS[s.id], '', false)}</label>`).join('')}<label><input type="checkbox" name="need" value="unsure" data-label="Not sure yet"><span>Not sure yet</span>${draws(h, 'cat', '', false)}</label></div><p class="err" id="need-e" hidden></p></fieldset>
${f('problem', t('What is not working today?', 'ما الذي لا يعمل اليوم؟'), '<textarea id="problem" rows="5" maxlength="1500" aria-describedby="problem-h problem-e"></textarea>', t('A few plain sentences are enough.', 'تكفي بضع جمل بسيطة.'))}
${f('success', t('How will you know it worked? (optional)', 'كيف ستعرف أنه نجح؟ (اختياري)'), '<textarea id="success" rows="3" maxlength="800"></textarea>')}
</div><div class="grp"><h2>The limits</h2><div class="pair">${f('langs', t('Languages', 'اللغات'), `<select id="langs">${opt([['both', ['English and Arabic', 'العربية والإنجليزية']], ['en', ['English', 'الإنجليزية']], ['ar', ['Arabic', 'العربية']], ['other', ['Other', 'لغات أخرى']]])}</select>`)}
${f('when', t('When do you need it?', 'متى تحتاجه؟'), `<select id="when">${opt([['flexible', ['Flexible', 'الموعد مرن']], ['1m', ['Within a month', 'خلال شهر']], ['3m', ['Within three months', 'خلال ثلاثة أشهر']], ['later', ['Later than that', 'بعد ذلك']]])}</select>`)}</div>
${f('budget', t('Budget, if you have one (optional)', 'الميزانية إن وُجدت (اختياري)'), '<input id="budget" type="text" maxlength="80">')}
</div><div class="grp"><h2>You</h2><div class="pair">${f('name', t('Your name', 'اسمك'), '<input id="name" type="text" autocomplete="name" maxlength="80" aria-describedby="name-e">')}${f('company', t('Company (optional)', 'الشركة (اختياري)'), '<input id="company" type="text" autocomplete="organization" maxlength="80">')}</div>
${f('contact', t('Email or phone for our reply', 'بريد أو هاتف للرد عليك'), '<input id="contact" type="text" maxlength="120" aria-describedby="contact-e">')}</div>
</form></div>
<div class="qside peek">${cast('understand', 'pw', '', true)}<p class="bub" id="b-bub" aria-hidden="true">Start anywhere. I’ll tidy it up.</p><aside class="sheet" aria-label="${t('Your brief', 'ملخّص مشروعك')}"><h2>${t('Project brief', 'ملخّص المشروع')}</h2><pre id="out" tabindex="0" aria-label="${t('Brief text', 'نص الملخّص')}"></pre><button class="btn ink" type="button" id="copy">${t('Copy brief', 'انسخ الملخّص')}</button><p id="said" role="status"></p><div id="send" hidden><p>${t('Now send it to us:', 'أرسله إلينا الآن:')}</p><div class="acts"></div></div><noscript><p>${t('This page needs JavaScript to write the brief. You can email us instead.', 'تحتاج هذه الصفحة إلى JavaScript لكتابة الملخّص. يمكنك مراسلتنا على واتساب.')}</p><a href="${HI}">${site.email}</a></noscript></aside></div></div><div class="wrap">${keepForm('start', '#out')}</div></section>`;
}

const today = new Date().toISOString().slice(0, 10), was = {}; for (const p of Object.keys(pages).filter(p => p !== '404')) { try { was[p] = [fs.readFileSync(path.join(OUT, p, 'index.html'), 'utf8'), (fs.readFileSync(path.join(OUT, 'sitemap.xml'), 'utf8').split(`<loc>${site.url}${p}</loc><lastmod>`)[1] || '').slice(0, 10)]; } catch { /* a new page */ } }   // a page keeps its date until its text changes
fs.rmSync(OUT, { recursive: true, force: true });
const copy = (a, b) => fs.cpSync(path.join(ROOT, a), path.join(OUT, 'assets', b), { recursive: true });
copy('src/site.css', 'site.css'); copy('src/more.css', 'more.css'); copy('src/demos.js', 'demos.js'); copy('src/acts.js', 'acts.js'); copy('src/acts.css', 'acts.css'); copy('src/bag.js', 'bag.js'); copy('src/quote.js', 'quote.js'); copy('src/call.js', 'call.js'); copy('src/send.js', 'send.js'); copy('src/mail.js', 'mail.js'); copy('src/myfinance.js', 'myfinance.js'); copy('src/myfinance.css', 'myfinance.css'); copy('src/card.js', 'card.js'); copy('src/mail', 'mail');
// The server sends the same designed email, so its copy is written here and never by hand.
{ const pk = path.join(ROOT, 'company/studio/pack.js'), old = fs.readFileSync(pk, 'utf8'), now = old.replace(/const SITE = '[^']*'/, `const SITE = '${site.url}'`); if (now !== old) fs.writeFileSync(pk, now); }
{ const gs = path.join(ROOT, 'backend/booking/Code.gs'), old = fs.readFileSync(gs, 'utf8').replace(/var BASE = '[^']*'/, `var BASE = '${site.url}'`), at = old.indexOf('// ---- mail.js'); fs.writeFileSync(gs, old.slice(0, at) + '// ---- mail.js, copied by the build from src/mail.js: change it there ----\n' + fs.readFileSync(path.join(import.meta.dirname, 'mail.js'), 'utf8').replace(/\r\n/g, '\n')); }
 copy('src/walk.css', 'walk.css'); copy('src/samples.css', 'samples.css'); copy('src/touch.js', 'touch.js'); copy('src/enter.js', 'enter.js'); copy('src/sound.js', 'sound.js'); if (MUSIC) fs.mkdirSync(path.join(OUT, 'assets/sound'), { recursive: true }); if (MUSIC) for (const f of ['keys.mp3', 'rhythm.mp3', 'tune.mp3', 'touch.mp3', 'sound.json']) copy('src/sound/' + f, 'sound/' + f); copy('src/system.css', 'system.css'); copy('src/sites.css', 'sites.css'); for (const [f, w] of [['instrument-serif', 400], ['bricolage-grotesque', 600], ['young-serif', 400], ['fredoka', 600], ['italiana', 400], ['barlow-condensed', 600], ['syne', 700]]) { copy(`node_modules/@fontsource/${f}/files/${f}-latin-${w}-normal.woff2`, `fonts/${f}.woff2`); copy(`node_modules/@fontsource/${f}/LICENSE`, `fonts/${f}-OFL.txt`); } copy('src/scene', 'scene'); for (const f of ['cur-arrow.png', 'cur-pencil.png']) if (fs.existsSync(path.join(ROOT, 'src/scene', f))) copy('src/scene/' + f, f); if (fs.existsSync(path.join(ROOT, 'src/tours'))) copy('src/tours', 'tours'); copy('src/sample', 'sample'); for (const f of fs.readdirSync(path.join(ROOT, 'src/features'))) if (f.endsWith('.webp')) copy('src/features/' + f, 'features/' + f); copy('src/site.js', 'site.js'); copy('src/shots', 'shots'); copy('src/fonts', 'fonts'); copy('src/art', 'art'); copy('src/cast', 'cast'); fs.rmSync(path.join(OUT, 'assets/cast/cast.json'));
for (const f of ['lockup-en-reversed.svg', 'lockup-ar-reversed.svg', 'lockup-en-color.svg', 'lockup-ar-color.svg', 'favicon.svg', 'mark-reversed.svg', 'mark-color.svg']) copy('brand/logo/' + f, f);
if (fs.existsSync(path.join(ROOT, 'brand/social'))) { copy('brand/social/og-en.png', 'og-en.png'); copy('brand/social/app-icon.png', 'app-icon.png'); }
for (const f of ['street.js', 'maker.js', 'tour.js', 'home.js']) buildSync({ entryPoints: [path.join(ROOT, 'src', f)], outfile: path.join(OUT, 'assets', f), bundle: true, minify: true, format: 'iife', target: 'es2022' });
let count = 0;
for (page of Object.keys(pages)) for (L of [0]) {
  const file = page === '404' ? '404.html' : (L ? 'ar/' : '') + page + 'index.html';
  fs.mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true }); fs.writeFileSync(path.join(OUT, file), pages[page]()); count++;
}
const list = Object.keys(pages).filter(p => p !== '404');
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${list.map(p => `<url><loc>${abs(p, 0)}</loc><lastmod>${was[p]?.[1] && was[p][0] === fs.readFileSync(path.join(OUT, p, 'index.html'), 'utf8') ? was[p][1] : today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.url}sitemap.xml\n`);
const T = texts(FEATURES); fs.writeFileSync(path.join(OUT, 'llms.txt'), T.short); fs.writeFileSync(path.join(OUT, 'llms-full.txt'), T.full); fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
fs.writeFileSync(path.join(OUT, 'assets/all.css'), transformSync(['site', 'more', 'acts', 'sites', 'samples', 'myfinance', 'system'].map(f => fs.readFileSync(path.join(OUT, 'assets', f + '.css'), 'utf8')).join('\n'), { loader: 'css', minify: true }).code);
if (fs.existsSync(path.join(ROOT, 'src/og'))) copy('src/og', 'og');
console.log(`built ${count} pages`);
