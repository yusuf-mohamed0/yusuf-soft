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
function letter(title, rows, foot) { return '<div style="font:16px/1.55 Arial,sans-serif;color:#141212;max-width:560px"><div style="border:3px solid #141212;border-radius:8px;overflow:hidden"><p style="margin:0;background:#FDBE14;padding:18px 22px;font-size:21px;font-weight:bold">' + esc(title) + '</p><table style="width:100%;border-collapse:collapse">' + rows.filter(function (r) { return r[1]; }).map(function (r) { return '<tr><td style="padding:11px 22px;border-top:1px solid #ddd;vertical-align:top;color:#5c5750;width:32%">' + esc(r[0]) + '</td><td style="padding:11px 22px 11px 0;border-top:1px solid #ddd;font-weight:bold">' + (/^https:\/\//.test(r[1]) ? '<a href="' + esc(r[1]) + '">' + esc(r[1]) + '</a>' : esc(r[1]).replace(/\n/g, '<br>')) + '</td></tr>'; }).join('') + '</table></div><p style="color:#5c5750">' + foot + '</p></div>'; }
function tell(c, at, meet, cancel) {
  var me = owner(), mine = [['When', when(at) + ' (Cairo)'], ['Name', c.name], ['Email', c.email], ['Phone', c.phone], ['Why', c.why], ['They want', c.goal], ['Website', c.site], ['Their plan', c.plan], ['Meet link', meet]], yours = [['When', theirs(at, c.zone || ZONE)], ['How long', 'One hour'], ['Where', meet || 'Yusuf will send you the link'], ['You wrote', c.why], ['You want', c.goal]];
  MailApp.sendEmail({ to: me, replyTo: c.email, name: 'Yusuf Soft website', subject: 'New call: ' + c.name.replace(/\s+/g, ' ') + ', ' + when(at), body: about(c), htmlBody: letter('New call booked', mine, 'Reply to this email to write to them. <a href="' + cancel + '">Cancel the call</a>') });
  MailApp.sendEmail({ to: c.email, replyTo: me, name: 'Yusuf Mohamed, Yusuf Soft', subject: 'Your call with Yusuf Soft: ' + theirs(at, c.zone || ZONE), body: 'Your call is booked: ' + theirs(at, c.zone || ZONE) + '\n' + meet + '\n\nCannot make it? ' + cancel, htmlBody: letter('Your call is booked', yours, 'It is in your calendar too. Cannot make it? <a href="' + cancel + '">Cancel here</a> and pick another time.') });
}
function saveRequest(d) {
  var c = { name: text(d.name, 80), email: text(d.email, 120).toLowerCase(), phone: text(d.phone, 40), text: text(d.text, 6000), from: text(d.from, 60) }, now = Date.now(); if (c.text.length < 10 || (!mailOk(c.email) && c.phone.length < 6)) return { ok: false, error: 'fields' };
  var lock = LockService.getScriptLock(); if (!lock.tryLock(20000)) return { ok: false, error: 'busy' }; var id = 'R' + now.toString(36).toUpperCase(); try { add('Requests', [new Date(now), id, c.from, c.name, c.email, c.phone, c.text]); } finally { lock.releaseLock(); }
  var mailed = true; try { var m = { to: owner(), name: 'Yusuf Soft website', subject: 'New request: ' + (c.name || c.email || c.phone).replace(/\s+/g, ' '), body: c.text, htmlBody: letter('New request', [['Name', c.name], ['Email', c.email], ['Phone', c.phone], ['From page', c.from], ['They wrote', c.text]], 'Saved in the sheet as ' + id + '.') }; if (mailOk(c.email)) m.replyTo = c.email; MailApp.sendEmail(m); if (mailOk(c.email)) MailApp.sendEmail({ to: c.email, replyTo: owner(), name: 'Yusuf Mohamed, Yusuf Soft', subject: 'We have your request', body: 'We have your request and saved it. This is what you wrote:\n\n' + c.text, htmlBody: letter('We have your request', [['You wrote', c.text]], 'Yusuf reads it himself and answers this email.') }); } catch (x) { console.error(x); mailed = false; }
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
