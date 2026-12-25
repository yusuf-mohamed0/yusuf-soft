/**
 * Yusuf Soft: call booking and saved requests. Runs in the owner's Google account.
 *   Calendar  the owner's own calendar decides what is free, and every call is written into it with a Meet link.
 *   Sheet     everything a visitor writes is saved: one tab for calls, one for requests.
 *   Mail      the owner and the visitor both get an email.
 * Working time: Sunday to Thursday, 9:00 to 18:00 in Cairo. A call is one hour, so the last one starts at 17:00.
 * Set up once: run setup(), then deploy as a web app. See README.md.
 */
var ZONE = 'Africa/Cairo', DAYS = [7, 1, 2, 3, 4], FIRST = 9, LAST = 17, AHEAD = 35, NOTICE_HOURS = 2, HOUR = 3600000;   // days as ISO numbers, 7 is Sunday
var CALLS = ['Saved at', 'Id', 'Status', 'Call starts (Cairo)', 'Name', 'Email', 'Phone', 'Why they want the call', 'What they want from it', 'Website', 'Their plan', 'Their time zone', 'Meet link', 'Calendar event', 'Key'];
var LEADS = ['Saved at', 'Id', 'From page', 'Name', 'Email', 'Phone', 'What they wrote'];

function setup() {   // run once by hand: asks for permission and makes the sheet
  var p = PropertiesService.getScriptProperties(); if (!p.getProperty('SHEET')) { var s = SpreadsheetApp.create('Yusuf Soft: calls and requests'); s.getSheets()[0].setName('Calls').appendRow(CALLS); s.insertSheet('Requests').appendRow(LEADS); s.getSheets().forEach(function (x) { x.setFrozenRows(1); }); p.setProperty('SHEET', s.getId()); }
  MailApp.getRemainingDailyQuota(); CalendarApp.getDefaultCalendar().getName(); Logger.log('Ready. Sheet: ' + SpreadsheetApp.openById(p.getProperty('SHEET')).getUrl());
}
function json(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function book() { return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET')); }
function owner() { return Session.getEffectiveUser().getEmail(); }
function when(ms, f) { return Utilities.formatDate(new Date(ms), ZONE, f || "EEEE d MMMM, HH:mm"); }

/** Every hour that is inside working time, and still far enough away. Walking real hours keeps summer time right. */
function hours(now) {
  var out = [], t = Math.ceil((now + NOTICE_HOURS * HOUR) / HOUR) * HOUR, end = now + AHEAD * 24 * HOUR;
  for (; t < end; t += HOUR) { var p = when(t, 'u H').split(' '); if (DAYS.indexOf(+p[0]) >= 0 && +p[1] >= FIRST && +p[1] <= LAST) out.push(t); }
  return out;
}
function busy(from, to) {
  return CalendarApp.getDefaultCalendar().getEvents(new Date(from), new Date(to)).filter(function (e) { return e.getTransparency() !== CalendarApp.EventTransparency.TRANSPARENT && e.getMyStatus() !== CalendarApp.GuestStatus.NO; }).map(function (e) { return [e.getStartTime().getTime(), e.getEndTime().getTime()]; });
}
function free(now) { var h = hours(now); if (!h.length) return []; var b = busy(h[0], h[h.length - 1] + HOUR); return h.filter(function (t) { return !b.some(function (x) { return x[0] < t + HOUR && x[1] > t; }); }); }

function doGet(e) {
  var q = e.parameter || {};
  if (q.do === 'cancel') return page(q.id, q.key);
  return json({ ok: true, free: free(Date.now()) });
}
function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents); if (d.trap) return json({ ok: true });   // a hidden field only robots fill in
    return json(d.kind === 'request' ? saveRequest(d) : bookCall(d));
  } catch (x) { console.error(x); return json({ ok: false, error: 'broken' }); }
}
function text(v, max) { return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, max); }
function cell(v) { return /^[=+\-@\t\r]/.test(v) ? "'" + v : v; }                                     // words stay words, never a formula
var BASE = 'https://yusuf-mohamed0.github.io/yusuf-soft/';
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
function add(tab, row) { book().getSheetByName(tab).appendRow(row.map(function (v) { return typeof v === 'string' ? cell(v) : v; })); }
function mailOk(m) { return /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]{2,}$/.test(m); }

function bookCall(d) {
  var c = { name: text(d.name, 80), email: text(d.email, 120).toLowerCase(), phone: text(d.phone, 40), why: text(d.why, 1500), goal: text(d.goal, 1500), site: text(d.site, 200), plan: text(d.plan, 2000), zone: text(d.zone, 60) }, at = Number(d.at), now = Date.now();
  if (!c.name || !mailOk(c.email) || c.why.length < 15 || c.goal.length < 10) return { ok: false, error: 'fields' };
  var lock = LockService.getScriptLock(); if (!lock.tryLock(20000)) return { ok: false, error: 'busy' };      // two people, one hour: the second is told
  var id, key, ev, meet;
  try {
    if (free(now).indexOf(at) < 0) return { ok: false, error: 'taken', free: free(now) };
    var rows = book().getSheetByName('Calls').getDataRange().getValues().slice(1); if (rows.filter(function (r) { return r[5] === c.email && r[2] === 'Booked' && now - new Date(r[0]).getTime() < 24 * HOUR; }).length >= 2) return { ok: false, error: 'many' };
    id = 'C' + now.toString(36).toUpperCase(); key = Utilities.getUuid();
    ev = Calendar.Events.insert({ summary: 'Call with ' + c.name, description: about(c), start: { dateTime: new Date(at).toISOString(), timeZone: ZONE }, end: { dateTime: new Date(at + HOUR).toISOString(), timeZone: ZONE }, attendees: [{ email: c.email, displayName: c.name }], guestsCanModify: false, reminders: { useDefault: false, overrides: [{ method: 'popup', minutes: 15 }, { method: 'email', minutes: 60 }] }, conferenceData: { createRequest: { requestId: key, conferenceSolutionKey: { type: 'hangoutsMeet' } } } }, 'primary', { conferenceDataVersion: 1, sendUpdates: 'all' });
    meet = ev.hangoutLink || ''; add('Calls', [new Date(now), id, 'Booked', when(at, 'yyyy-MM-dd HH:mm'), c.name, c.email, c.phone, c.why, c.goal, c.site, c.plan, c.zone, meet, ev.id, key]);
  } finally { lock.releaseLock(); }
  var mailed = true; try { tell(c, at, meet, ScriptApp.getService().getUrl() + '?do=cancel&id=' + id + '&key=' + key); } catch (x) { console.error(x); mailed = false; }   // the call stands even if a mail fails
  return { ok: true, id: id, at: at, meet: meet, mailed: mailed };
}
function about(c) { return ['Why they want the call:', c.why, '', 'What they want from it:', c.goal, '', c.phone && 'Phone: ' + c.phone, 'Email: ' + c.email, c.site && 'Website: ' + c.site, c.plan && '\nTheir plan on the website:\n' + c.plan].filter(function (x, i) { return x || i === 2 || i === 5; }).join('\n'); }
function theirs(at, zone) { try { return Utilities.formatDate(new Date(at), zone, "EEEE d MMMM, HH:mm") + ' (' + zone.replace(/_/g, ' ') + ')'; } catch (x) { return when(at) + ' (Cairo)'; } }
function letter(title, rows, foot, pic, button) { return ysMail({ base: BASE, title: title, pic: pic, rows: rows.filter(function (r) { return r[1]; }).map(function (r) { return [r[0], '', r[1]]; }), note: foot, noteHtml: true, button: button }); }
function tell(c, at, meet, cancel) {
  var me = owner(), mine = [['When', when(at) + ' (Cairo)'], ['Name', c.name], ['Email', c.email], ['Phone', c.phone], ['Why', c.why], ['They want', c.goal], ['Website', c.site], ['Their plan', c.plan], ['Meet link', meet]], yours = [['When', theirs(at, c.zone || ZONE)], ['How long', 'One hour'], ['Where', meet || 'Yusuf will send you the link'], ['You wrote', c.why], ['You want', c.goal]];
  MailApp.sendEmail({ to: me, replyTo: c.email, name: 'Yusuf Soft website', subject: 'New call: ' + c.name.replace(/\s+/g, ' ') + ', ' + when(at), body: about(c), htmlBody: letter('New call booked', mine, 'Reply to this email to write to them. <a href="' + cancel + '">Cancel the call</a>') });
  MailApp.sendEmail({ to: c.email, replyTo: me, name: 'Yusuf Mohamed, Yusuf Soft', subject: 'Your call with Yusuf Soft: ' + theirs(at, c.zone || ZONE), body: 'Your call is booked: ' + theirs(at, c.zone || ZONE) + '\n' + meet + '\n\nCannot make it? ' + cancel, htmlBody: letter('Your call is booked', yours, 'It is in your calendar too. Cannot make it? <a href="' + cancel + '">Cancel here</a> and pick another time.') });
}
function saveRequest(d) {
  var c = { name: text(d.name, 80), email: text(d.email, 120).toLowerCase(), phone: text(d.phone, 40), text: text(d.text, 6000), from: text(d.from, 60) }, now = Date.now(); if (c.text.length < 10 || (!mailOk(c.email) && c.phone.length < 6)) return { ok: false, error: 'fields' };
  var lock = LockService.getScriptLock(); if (!lock.tryLock(20000)) return { ok: false, error: 'busy' }; var id = 'R' + now.toString(36).toUpperCase(), est = d.est && typeof d.est === 'object' ? ysEstimate(d.est, BASE) : '';
  try {
    var seen = book().getSheetByName('Requests').getDataRange().getValues().slice(1).filter(function (r) { return c.email && r[4] === c.email && now - new Date(r[0]).getTime() < 24 * HOUR; }); if (seen.length >= 5) return { ok: false, error: 'many' };   // nobody can use this to fill someone's inbox
 add('Requests', [new Date(now), id, c.from, c.name, c.email, c.phone, c.text]); } finally { lock.releaseLock(); }
  var mailed = true; try { var m = { to: owner(), name: 'Yusuf Soft website', subject: 'New request: ' + (c.name || c.email || c.phone).replace(/\s+/g, ' '), body: c.text, htmlBody: letter('New request', [['Name', c.name], ['Email', c.email], ['Phone', c.phone], ['From page', c.from], ['They wrote', c.text]], 'Saved in the sheet as ' + id + '.') }; if (mailOk(c.email)) m.replyTo = c.email; MailApp.sendEmail(m); if (mailOk(c.email)) MailApp.sendEmail({ to: c.email, replyTo: owner(), name: 'Yusuf Mohamed, Yusuf Soft', subject: est ? 'Your estimate from Yusuf Soft' : 'We have your request', body: 'We have your request and saved it. This is what you wrote:\n\n' + c.text, htmlBody: est || letter('We have your request', [['You wrote', c.text]], 'Yusuf reads it himself and answers this email.') }); } catch (x) { console.error(x); mailed = false; }
  return { ok: true, id: id, mailed: mailed };
}

/** Cancelling: the link opens a page with one button, so a mail scanner that opens links cancels nothing. */
function find(id, key) { var s = book().getSheetByName('Calls'), v = s.getDataRange().getValues(); for (var i = 1; i < v.length; i++) if (key && v[i][1] === id && v[i][14] === key) return { sheet: s, row: i + 1, status: v[i][2], when: v[i][3], event: v[i][13] }; return null; }
function page(id, key) {
  var r = find(id, key), say = !r ? 'This link is not valid.' : r.status !== 'Booked' ? 'This call is already cancelled.' : '';
  return HtmlService.createHtmlOutput('<meta name="viewport" content="width=device-width"><body style="font:18px/1.5 Arial;max-width:520px;margin:12vh auto;padding:0 20px;color:#141212"><h1 style="font-size:28px">Cancel your call</h1><p id="s">' + (say || 'The hour goes back to the calendar and you can pick another one.') + '</p>' + (say ? '' : '<button id="b" style="font:bold 18px Arial;background:#FDBE14;border:3px solid #141212;border-radius:5px;padding:12px 20px;cursor:pointer">Cancel the call</button><script>var b=document.getElementById("b"),s=document.getElementById("s");b.onclick=function(){b.disabled=true;google.script.run.withSuccessHandler(function(x){s.textContent=x;b.remove()}).withFailureHandler(function(){s.textContent="That did not work. Please try again.";b.disabled=false}).cancelCall(' + JSON.stringify(String(id)).replace(/</g, '\\u003c') + ',' + JSON.stringify(String(key)).replace(/</g, '\\u003c') + ')}</script>')).setTitle('Cancel your call');
}
function cancelCall(id, key) {
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try { var r = find(id, key); if (!r) return 'This link is not valid.'; if (r.status !== 'Booked') return 'This call is already cancelled.'; Calendar.Events.remove('primary', r.event, { sendUpdates: 'all' }); r.sheet.getRange(r.row, 3).setValue('Cancelled'); MailApp.sendEmail({ to: owner(), name: 'Yusuf Soft website', subject: 'Call cancelled: ' + id, body: 'The call ' + id + ' was cancelled. The hour is free again.' }); return 'Your call is cancelled. You can close this page.'; } finally { lock.releaseLock(); }
}

// ---- mail.js, copied by the build from src/mail.js: change it there ----
// One designed email, used by our server (the build copies it into backend/booking/Code.gs), by the price page and by the studio.
// Tables and inline styles only, because that is all every mail program understands. No emoji, no web fonts, no scripts.
// o: { base, pre, title, sub, pic, rows: [[name, detail, value]], total: [label, value], facts: [[label, value]], pays: [[share, label, value]], steps: [text], button: [text, url], html, note, sign }
function ysMail(o) {
  var F = 'font-family:Archivo,Arial,Helvetica,sans-serif;', INK = '#141212', SUN = '#FDBE14', GREY = '#5C5750', LINE = '#E4E1DB';
  var e = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }, br = function (s) { return e(s).replace(/\n/g, '<br>'); };
  var safe = function (u) { return /^(https:\/\/|mailto:)/.test(u) ? e(u) : ''; }, row = function (x, css) { return '<tr><td style="padding:0 28px;' + (css || '') + '">' + x + '</td></tr>'; };
  var tab = function (x, css) { return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;' + (css || '') + '">' + x + '</table>'; }, has = function (a) { return a && a.length; };
  var head = function (s) { return '<h2 style="margin:28px 0 10px;' + F + 'font-size:18px;line-height:1.3;color:' + INK + '">' + e(s) + '</h2>'; };
  var out = '';
  out += '<tr><td style="padding:20px 28px;background:#ffffff"><img src="' + e(o.base) + 'assets/mail/logo.png" width="171" height="32" alt="Yusuf Soft" style="display:block;border:0;' + F + 'font-size:22px;font-weight:bold;color:' + INK + '"></td></tr>';
  out += '<tr><td bgcolor="' + SUN + '" style="background:' + SUN + '">' + tab('<tr><td style="padding:30px 12px 30px 28px;vertical-align:middle"><h1 style="margin:0;' + F + 'font-size:29px;line-height:1.16;color:' + INK + '">' + br(o.title) + '</h1>' + (o.sub ? '<p style="margin:12px 0 0;' + F + 'font-size:16px;line-height:1.5;color:' + INK + '">' + br(o.sub) + '</p>' : '') + '</td><td width="190" style="width:190px;padding:14px 14px 0 0;vertical-align:bottom" align="right"><img src="' + e(o.base) + 'assets/mail/' + (o.pic || 'hello') + '.png" width="176" alt="" style="display:block;border:0;width:176px;max-width:100%;height:auto"></td></tr>') + '</td></tr>';
  if (o.html) out += row(o.html, 'padding-top:24px;' + F + 'font-size:16px;line-height:1.6;color:' + INK);
  if (has(o.rows)) out += row(tab(o.rows.filter(function (r) { return r[2] || r[1]; }).map(function (r, i) {
    var bd = i ? 'border-top:1px solid ' + LINE + ';' : '', val = /^https:\/\//.test(r[2]) ? '<a href="' + e(r[2]) + '" style="color:' + INK + '">' + e(r[2]) + '</a>' : br(r[2]);
    return '<tr><td style="padding:16px 14px 16px 0;' + bd + 'vertical-align:top;' + F + 'font-size:16px;line-height:1.4;color:' + INK + '"><b>' + e(r[0]) + '</b>' + (r[1] ? '<br><span style="font-size:14px;color:' + GREY + '">' + br(r[1]) + '</span>' : '') + '</td><td align="' + (o.total ? 'right' : 'left') + '" style="padding:16px 0;' + bd + 'vertical-align:top;' + F + 'font-size:16px;line-height:1.4;color:' + INK + ';' + (o.total ? 'font-weight:bold;white-space:nowrap' : 'width:66%') + '">' + val + '</td></tr>';
  }).join('')), 'padding-top:10px;padding-bottom:14px');
  if (o.total) out += '<tr><td bgcolor="' + INK + '" style="background:' + INK + ';padding:20px 28px">' + tab('<tr><td style="' + F + 'font-size:17px;color:#ffffff">' + e(o.total[0]) + '</td><td align="right" style="' + F + 'font-size:23px;font-weight:bold;color:' + SUN + '">' + e(o.total[1]) + '</td></tr>') + '</td></tr>';
  if (has(o.facts)) out += row(tab(o.facts.map(function (f) { return '<tr><td style="padding:5px 0;' + F + 'font-size:16px;color:' + GREY + '">' + e(f[0]) + '</td><td align="right" style="padding:5px 0;' + F + 'font-size:16px;font-weight:bold;color:' + INK + '">' + e(f[1]) + '</td></tr>'; }).join('')), 'padding-top:16px');
  if (has(o.pays)) out += row(head('How you pay') + tab('<tr>' + o.pays.map(function (p, i) { return '<td width="33%" style="width:33%;vertical-align:top;padding:14px 12px;border:2px solid ' + INK + ';' + (i ? '' : 'background:' + SUN + ';') + F + 'font-size:14px;line-height:1.4;color:' + INK + '"><b style="font-size:21px">' + e(p[0]) + '</b><br>' + e(p[1]) + (p[2] ? '<br><b>' + e(p[2]) + '</b>' : '') + '</td>'; }).join('') + '</tr>'));
  if (has(o.steps)) out += row(head(o.next || 'What happens next') + tab(o.steps.map(function (s, i) { return '<tr><td width="38" style="width:38px;padding:7px 0;vertical-align:top"><span style="display:inline-block;width:26px;height:26px;line-height:26px;text-align:center;border-radius:13px;background:' + INK + ';color:#ffffff;' + F + 'font-size:14px;font-weight:bold">' + (i + 1) + '</span></td><td style="padding:7px 0;' + F + 'font-size:16px;line-height:1.5;color:' + INK + '">' + br(s) + '</td></tr>'; }).join('')));
  if (o.button && safe(o.button[1])) out += row('<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="' + INK + '" style="background:' + INK + ';border-radius:5px"><a href="' + safe(o.button[1]) + '" style="display:inline-block;padding:15px 26px;' + F + 'font-size:17px;font-weight:bold;color:#ffffff;text-decoration:none">' + e(o.button[0]) + '</a></td></tr></table>', 'padding-top:26px');
  out += row((o.sign === false ? '' : '<p style="margin:0;' + F + 'font-size:16px;line-height:1.5;color:' + INK + '"><b>Yusuf Mohamed</b><br>Yusuf Soft</p>') + (o.note ? '<p style="margin:14px 0 0;' + F + 'font-size:14px;line-height:1.55;color:' + GREY + '">' + (o.noteHtml ? o.note : br(o.note)) + '</p>' : ''), 'padding-top:28px;padding-bottom:28px');
  out += '<tr><td bgcolor="' + INK + '" style="background:' + INK + ';padding:18px 28px;' + F + 'font-size:14px;line-height:1.7;color:#CFCBC4"><a href="' + e(o.base) + '" style="color:#ffffff">Yusuf Soft</a>, a software studio in Cairo<br><a href="mailto:yusufmoahmed42@gmail.com" style="color:#CFCBC4">yusufmoahmed42@gmail.com</a><br><a href="https://wa.me/201039191542" style="color:#CFCBC4">+20 10 39191542</a></td></tr>';
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><title>' + e(o.title) + '</title></head><body style="margin:0;padding:0;background:#ECEBE7">' + (o.pre ? '<div style="display:none;max-height:0;overflow:hidden">' + e(o.pre) + '</div>' : '') + '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ECEBE7" style="background:#ECEBE7"><tr><td align="center" style="padding:24px 10px"><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="width:100%;max-width:600px;background:#ffffff;border:3px solid ' + INK + ';border-collapse:separate;border-radius:8px;overflow:hidden">' + out + '</table></td></tr></table></body></html>';
}
/** The email for an estimate made on the price page. Everything in it came from a browser, so it is cut to size here. */
function ysEstimate(d, base) {
  var s = function (v, n) { return String(v == null ? '' : v).slice(0, n); }, list = function (v, n) { return Array.isArray(v) ? v.slice(0, n) : []; }, link = s(d.link, 400);
  return ysMail({ base: base, pic: 'hello', pre: s(d.total, 60) + ', ' + s(d.time, 40), title: d.who ? 'Your estimate, ' + s(d.who, 60) : 'Your estimate', sub: 'Made on ' + s(d.made, 40) + '.\nGood until ' + s(d.until, 40) + '.',
    rows: list(d.rows, 12).map(function (r) { return [s(r[0], 90), s(r[1], 220), s(r[2], 60)]; }), total: ['Total', s(d.total, 60)], facts: [['Time to build', s(d.time, 40)]], pays: list(d.pays, 3).map(function (p) { return [s(p[0], 8), s(p[1], 60), s(p[2], 40)]; }),
    steps: ['Reply to this email if it looks right, or tell us what to change.', 'We talk for a few minutes and write the exact scope, price and date.', 'You sign, pay the first part, and we start.'], button: link.indexOf(base) === 0 ? ['Open or change the estimate', link] : null, note: s(d.note, 240) + ' Domain, hosting and platform fees are paid to their providers.' });
}
