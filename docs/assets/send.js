// "Send it to Yusuf": what the visitor wrote goes to our own server, is saved there, and both sides get an email. Only shown once that server is connected (see backend/booking/README.md).
(() => {
  const d = document; d.querySelectorAll('form[data-keep]').forEach(f => {
    const api = f.dataset.api; if (!api) return; f.hidden = false; const said = f.querySelector('[role=status]'), go = f.querySelector('button'), src = d.querySelector(f.dataset.from);
    try { const n = localStorage.getItem('ys-name'); if (n && !f.name.value && f.dataset.keep === 'home') f.name.value = n; } catch { /* storage is off */ }
    f.addEventListener('submit', async e => {
      e.preventDefault(); const email = f.email.value.trim(), ok = /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]{2,}$/.test(email), text = (src.dataset.text || src.textContent).trim(); f.email.toggleAttribute('aria-invalid', false); if (!ok) { f.email.setAttribute('aria-invalid', 'true'); said.textContent = 'Write an email that works. The answer goes there.'; f.email.focus(); return; }
      go.disabled = true; said.textContent = 'Sending.'; let r; try { r = await (await fetch(api, { method: 'POST', body: JSON.stringify({ est: src.dataset.est ? JSON.parse(src.dataset.est) : undefined, kind: 'request', from: f.dataset.keep, name: f.name.value.trim(), email, text, trap: f.trap.value }) })).json(); } catch { r = {}; } go.disabled = false;
      said.textContent = r.ok ? r.mailed === false ? 'Yusuf has it. The email copy is late, but nothing is lost.' : 'Yusuf has it, and a copy is on its way to you.' : 'That did not go through. Try again, or write to us by email.'; if (r.ok) go.hidden = true;
    });
  });
})();
