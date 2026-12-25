// The home page is one conversation in five steps. The first answer changes the four after it (home.js).
import { clients } from './clients.mjs'; import { site, keepForm } from './content.mjs'; import { KINDS, CARE } from './prices.mjs'; import { pic } from './street.mjs'; import { standing } from './pages.mjs'; import { careDemo } from './acts.mjs'; import { TYPES, COLORS } from './maker.js';
const money = n => n.toLocaleString('en'), en = x => x[0];
// need: what the visitor says, what we call it, the projects to open, the heading above them, and the sample to start from
export const NEEDS = {
  stores: { say: 'I want to sell online', name: 'Online store', show: ['flaunt', 'alamein', 'alma'], head: 'Go inside stores we built.', like: 'shop' },
  websites: { say: 'I want customers to contact us', name: 'Company website', show: ['sakkary1958', 'hoffen', 'cxperts'], head: 'Go inside company websites we built.', like: 'company' },
  booking: { say: 'I want to take bookings', name: 'Booking or courses', show: ['razways', 'skydive-pharaohs', 'flex'], head: 'Go inside trips and courses we built.', like: 'trip' },
  systems: { say: 'I want less work by hand', name: 'System or automation', show: ['ads-reporting', 'myfinance', 'csog'], head: 'Go inside systems we built.', like: 'company' },
  care: { say: 'My website needs fixing', name: 'Website care', show: ['bostonpharma', 'bostongroup', 'twoemms'], head: 'Go inside websites we built.', like: 'company' },
};
const ANY = ['razways', 'sakkary1958', 'flaunt'];
const STEPS = [
  ['understand', 'Understand', 'We ask until we can say your problem back in one sentence.', 'A one-page brief'],
  ['plan', 'Plan', 'We write down what will be built, the price and the dates.', 'A fixed written price'],
  ['build', 'Build', 'You get a private link early and watch the work grow.', 'A preview, any time'],
  ['check', 'Check', 'We test every page on phone and computer, and try to break it.', 'A completed checklist'],
  ['handover', 'Hand over', 'The code, accounts and guides move to you.', 'Everything in your name'],
];
const PROMISE = [['The price is fixed', 'Written down before any work starts.'], ['You pay in three parts', '40% to start, 30% when you approve the preview, 30% at handover.'], ['Repairs are free for 30 days', 'If something we delivered breaks, we fix it.'], ['You own all of it', 'After the final payment you can take it to anyone.']];
export function homePage(h, DEMO, signal) {
  const { t, to, asset } = h, by = id => clients.find(c => c.id === id), ids = [...new Set([...ANY, ...Object.values(NEEDS).flatMap(n => n.show)])], uses = id => [ANY.includes(id) && 'any', ...Object.entries(NEEDS).filter(([, n]) => n.show.includes(id)).map(([k]) => k)].filter(Boolean).join(' '), off = f => f.split(' ').includes('any') ? '' : ' hidden';
  const data = { wa: site.whatsapp, names: Object.fromEntries(clients.map(c => [c.id, en(c.name)])), any: { head: 'Go inside three of our projects.', like: 'shop', price: KINDS[0].price[0], name: '' }, ...Object.fromEntries(Object.entries(NEEDS).map(([k, n]) => { const K = KINDS.find(x => x.id === k); return [k, { name: n.name, head: n.head, like: n.like, price: K ? K.price[0] : CARE.price[0], weeks: K?.weeks, month: !K }]; })) };
  const toy = (k, say, label, cls = '') => `<button type="button" class="toy ${cls}" data-toy="${k}" data-say="${say}" aria-label="${label}">${pic(h, k, '', false)}</button>`;
  return `<div class="walk" data-base="${asset('sample/')}"><div class="stick"><div class="orb" aria-hidden="true">${pic(h, 'sun', 'o-sun', false)}${pic(h, 'moon', 'o-moon', false)}</div><div class="far" aria-hidden="true"></div>
<div class="line-up">
<section class="st s-need" id="need"><div class="say"><h1>See your website and its price before you pay anything.</h1><p class="big">Yusuf Soft builds online stores, company websites, booking and business systems.</p></div>
<div class="obj"><h2>What do you need?</h2><div class="post">${pic(h, 'pole', 'pole', false)}<ul>${Object.entries(NEEDS).map(([k, n]) => `<li><a href="#work" data-need="${k}"><b>${n.say}</b><span>${n.name}</span></a></li>`).join('')}</ul></div>${toy('cat', 'Take your time. I live here.', 'Cat')}</div></section>
<section class="st s-work" id="work"><div class="say"><h2 data-head>${data.any.head}</h2><p class="big">Press a building. You can walk around the real website from there.</p></div>
<div class="obj"><ul class="doors">${ids.map(id => `<li data-for="${uses(id)}"${off(uses(id))}>${standing(h, by(id))}<p><b>${t(by(id).name)}</b><span>${t(by(id).what)}</span></p></li>`).join('')}</ul>${toy('tuk', 'Beep. He’s in a hurry.', 'Tuk-tuk')}<p class="j-more"><a class="link" href="${to('work/')}">See all ${clients.length} projects</a></p></div></section>
<section class="st s-yours" id="yours"><div class="one-of" data-for="any stores websites booking"><div class="say"><h2>Now see yours.</h2><p class="big">Type your business name. The billboard becomes your website.</p></div>
<div class="obj"><div class="bill">${pic(h, 'billboard', '', false)}<div class="ys" role="region" tabindex="0" aria-label="Your website"></div></div><form><label>Business name<input name="n" type="text" maxlength="40" autocomplete="organization" placeholder="Type here"></label><label>What do you do?<select name="t">${Object.entries(TYPES).map(([k, v]) => `<option value="${k}">${t(v.n)}</option>`).join('')}</select></label><label>Colour<input name="c" type="color" value="${COLORS[0]}"></label><a class="btn" href="${to('try/')}">Keep designing it</a></form></div></div>
<div class="one-of" data-for="systems" hidden><div class="say"><h2>What does that work cost you now?</h2><p class="big">Put in your own numbers.</p></div><div class="obj">${DEMO.systems(h)}</div></div>
<div class="one-of" data-for="care" hidden><div class="say"><h2>Break it. Watch what we do.</h2><p class="big">Four things that go wrong with websites, and our answer to each.</p></div><div class="obj">${careDemo(h)}</div></div></section>
<section class="st s-steps" id="steps"><div class="say"><h2>What happens after you say yes.</h2><p class="big">Five steps. You receive something at the end of each one.</p></div>
<div class="obj wall">${toy('tree', 'Dates! Take one.', 'Palm tree')}<ol class="five">${STEPS.map(([p, n, x, g]) => `<li><div>${h.cast(p)}</div><h3>${n}</h3><p>${x}</p><p class="get">${g}</p></li>`).join('')}</ol><dl class="four">${PROMISE.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></section>
<section class="st s-price" id="price"><div class="say"><h2>Your plan is written. Send it.</h2><p class="big">We kept your answers on the way. Yusuf Mohamed, who will build it, answers you.</p></div>
<div class="obj">${toy('lamp', 'Lights. Better.', 'Street lamp')}<div class="plan"><h3>Your plan</h3><dl><div><dt>You need</dt><dd data-p="need">Not chosen yet. <a href="#need">Choose now</a></dd></div><div><dt>Name</dt><dd data-p="name">Not typed yet. <a href="#yours">Type it</a></dd></div><div data-p="seen" hidden><dt>Projects you opened</dt><dd></dd></div><div data-p="want" hidden><dt>Things you want</dt><dd></dd></div><div><dt>Price starts at</dt><dd class="pl-p" data-p="price">EGP ${money(data.any.price)}</dd></div><div data-p="time" hidden><dt>Time</dt><dd></dd></div></dl>
<div class="acts"><a class="btn" data-send href="https://wa.me/${site.whatsapp}" target="_blank" rel="noopener">Send on WhatsApp</a><a class="btn ink" href="${to('call/')}">Book a call</a></div><p class="pl-m"><a class="link" data-full href="${to('quote/')}">Work out the full price</a><a class="link" data-sg href="${signal}" target="_blank" rel="noopener">Send on Signal</a></p><p role="status" class="pl-s"></p>${keepForm('home', '.plan')}</div></div></section></div>
<div class="road" aria-hidden="true"><i class="marks"></i></div><button type="button" class="him" aria-label="Say hello to Yusuf"><i class="me" style="--sheet:url(cast/stride.webp)"></i><span class="bub" hidden></span></button><nav class="map" aria-label="This page"><ol>${[['need', 'Your need'], ['work', 'Our work'], ['yours', 'Your site'], ['steps', 'The steps'], ['price', 'The price']].map(([i, n]) => `<li><a href="#${i}">${n}</a></li>`).join('')}</ol></nav></div></div>
<script type="application/json" id="needs">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}
