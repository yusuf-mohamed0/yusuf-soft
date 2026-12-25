// Book a call: a month, an hour, and why. Working hours live in call.js and in backend/booking/Code.gs; the server has the last word.
import { site } from './content.mjs';
export function callPage(h) {
  const f = (id, label, input, hint = '') => `<div class="field"><label for="c-${id}">${label}</label>${hint ? `<p class="hint" id="c-${id}-h">${hint}</p>` : ''}${input}<p class="err" id="c-${id}-e" hidden></p></div>`;
  return `<section class="callp" id="book" data-api="${site.booking}" data-wa="${site.whatsapp}"><div class="wrap">
<div class="cl-w"><p class="bub" id="c-bub" aria-live="polite">Pick an hour. I’ll be there.</p>${h.cast('coffee', '', '', true)}</div>
<div class="cl-m"><h1>Book a call with Yusuf</h1><p class="big">One hour, free, Sunday to Thursday between 9 am and 6 pm in Cairo.</p>
<div class="cal" id="cal"><div class="cal-r" aria-hidden="true">${'<i></i>'.repeat(9)}</div><div class="cal-h"><button type="button" data-mv="-1" aria-label="Earlier month">${arrow}</button><h2 id="cal-t" aria-live="polite"></h2><button type="button" data-mv="1" aria-label="Later month">${arrow}</button></div><table aria-labelledby="cal-t"><thead><tr>${['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(d => `<th scope="col"><abbr title="${d}">${d.slice(0, 3)}</abbr></th>`).join('')}</tr></thead><tbody></tbody></table></div>
<div class="hrs" id="hrs" hidden><h2 id="hrs-t"></h2><div role="group" aria-labelledby="hrs-t"></div><p class="hint" id="hrs-z"></p></div>
<form id="callf" novalidate hidden><h2 id="c-when" tabindex="-1"></h2>
${f('why', 'Why do you want this call?', '<textarea id="c-why" name="why" rows="4" maxlength="1500" required aria-describedby="c-why-h c-why-e"></textarea>', 'What is happening now? A few plain sentences.')}
${f('goal', 'What should you have when it ends?', '<textarea id="c-goal" name="goal" rows="3" maxlength="1500" required aria-describedby="c-goal-h c-goal-e"></textarea>', 'A price, a plan, an answer to one question.')}
<div class="pair">${f('name', 'Your name', '<input id="c-name" name="name" type="text" maxlength="80" autocomplete="name" required aria-describedby="c-name-e">')}${f('email', 'Your email', '<input id="c-email" name="email" type="email" maxlength="120" autocomplete="email" required aria-describedby="c-email-e">')}</div>
<div class="pair">${f('phone', 'Phone (optional)', '<input id="c-phone" name="phone" type="tel" maxlength="40" autocomplete="tel">')}${f('site', 'Your website (optional)', '<input id="c-site" name="site" type="text" maxlength="200" inputmode="url" autocomplete="url">')}</div>
<label class="cl-plan" id="c-planw" hidden><input type="checkbox" name="withplan" checked><span>Send what I chose on this website too</span><small id="c-plan"></small></label>
<p class="trap" aria-hidden="true"><label>Leave this empty<input name="trap" type="text" tabindex="-1" autocomplete="off"></label></p>
<button class="btn" id="c-go">Book this call</button><p class="hint" id="c-note"></p><p id="c-said" role="status"></p></form>
<div class="cl-ok" id="c-ok" tabindex="-1" hidden></div>
<noscript><p>The calendar needs JavaScript. <a href="https://wa.me/${site.whatsapp}" target="_blank" rel="noopener">Ask for an hour on WhatsApp</a>.</p></noscript></div></div></section>`;
}
const arrow = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M8 4l8 8-8 8" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
