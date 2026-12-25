// The studio's own music and press sounds (written in music.py). The music has three layers on one clock and the journey adds them one by one.
// It begins softly with the visitor's first press, one button stops it, and the choice is remembered on this device.
(() => {
  const d = document, root = d.documentElement, base = new URL('sound/', d.currentScript.src).href, btns = [...d.querySelectorAll('[data-snd]')], AC = window.AudioContext || window.webkitAudioContext;
  const get = (s, k) => { try { return s.getItem(k); } catch { return null; } }, put = (s, k, v) => { try { s.setItem(k, v); } catch { /* storage is off */ } };
  // the footer: the time in Cairo, and a tuk-tuk that goes home
  const clock = d.querySelector('[data-cairo]'); if (clock) { const tick = () => { clock.textContent = `, where it is ${new Date().toLocaleTimeString('en', { timeZone: 'Africa/Cairo', hour: 'numeric', minute: '2-digit' })}`; }; tick(); setInterval(tick, 20000); }
  const tuk = d.querySelector('[data-tuk]'); tuk?.addEventListener('click', () => { if (tuk.dataset.go || matchMedia('(prefers-reduced-motion:reduce)').matches) return; tuk.dataset.go = 1; const r = tuk.getBoundingClientRect(), out = -(r.right + 40), back = innerWidth - r.left + 40; tuk.animate([{ transform: 'none' }, { transform: 'translateX(26px)', offset: .09 }, { transform: `translateX(${out}px)`, offset: .52, easing: 'steps(1)' }, { transform: `translateX(${back}px)`, offset: .56, easing: 'cubic-bezier(.1,.7,.3,1)' }, { transform: 'none' }], { duration: 3600, easing: 'cubic-bezier(.5,0,.8,.6)' }).finished.finally(() => delete tuk.dataset.go); });
  const end = d.querySelector('.f-in'); if (end) new IntersectionObserver(([e]) => d.body.classList.toggle('atend', e.isIntersecting), { rootMargin: '0px 0px -90px' }).observe(end); // the footer already holds every way to reach us
  if (!AC || !btns.length) { btns.forEach(b => { b.hidden = true; }); return; }
  let on = get(localStorage, 'ys-sound') !== 'off', ac, J, reel, onset = {}, master, tone, touch, layers, loading, last = 0, note = 0; const quiet = () => navigator.connection?.saveData;
  const show = () => { const live = on && ac?.state === 'running'; btns.forEach(b => { b.setAttribute('aria-pressed', !!live); const w = b.querySelector('b'); if (w) w.textContent = live ? 'on' : 'off'; }); root.dataset.sound = live && layers?.[0] ? 'playing' : live ? 'loading' : 'off'; };
  const ramp = (p, v, s) => { const t = ac.currentTime; p.cancelScheduledValues(t); p.setTargetAtTime(v, t, s / 3); };
  // which layers belong to where the visitor is: [keys, walk, tune, how open the sound is]
  const place = () => { const b = d.body.classList, room = d.querySelector('.room,.job'), step = [...d.querySelectorAll('.home .trip li')].findIndex(l => l.classList.contains('on')); if (b.contains('home')) return scrollY < innerHeight * .4 ? [1, 0, .5, 9000] : [[1, .55, .4, 9000], [1, 1, 0, 14000], [1, 1, 1, 16000], [1, .8, .5, 12000], [1, 1, 1, 18000]][Math.max(0, step)]; if (/\/work\/[^/]+\//.test(location.pathname)) return room && scrollY < innerHeight * 3 ? [1, .35, .9, 3200] : [1, .9, .8, 12000]; if (/\/(quote|start|privacy)\//.test(location.pathname)) return [.9, 0, .35, 6000]; return [1, 1, .85, 15000]; };
  const mix = s => { if (!layers) return; const p = place(); layers.forEach((g, i) => { if (g) ramp(g.gain, p[i], s); }); ramp(tone.frequency, p[3], s); };
  const got = {}, grab = f => got[f] ||= fetch(base + f).then(r => { if (!r.ok) throw new Error(f); return r.arrayBuffer(); }).catch(e => { delete got[f]; throw e; });
  // the first layer and the presses are fetched while the page rests, so the first press is answered at once
  if (on && !quiet() && !/2g|3g/.test(navigator.connection?.effectiveType || '')) addEventListener('load', () => setTimeout(() => ['sound.json', 'touch.mp3', 'keys.mp3'].forEach(f => grab(f).catch(() => {})), 600));
  const load = () => loading ||= (async () => {
    const dec = async f => ac.decodeAudioData((await grab(f)).slice(0)), three = ['keys.mp3', 'rhythm.mp3', 'tune.mp3'], sent = three.map(f => grab(f)); sent.forEach(x => x.catch(() => {})); J = JSON.parse(new TextDecoder().decode(await grab('sound.json'))); const t0 = +get(sessionStorage, 'ys-t0') || Date.now(); put(sessionStorage, 'ys-t0', t0); reel = await dec('touch.mp3'); const x = reel.getChannelData(0), R = reel.sampleRate;
    for (const [k, [a, len]] of Object.entries(J.touch)) { let i = Math.floor(a * R); const end = i + len * R * .5; while (i < end && Math.abs(x[i]) < .012) i++; onset[k] = Math.max(0, i / R - .002); } // decoders add a little silence: start at the sound itself
    if (get(sessionStorage, 'ys-inside')) { sessionStorage.removeItem('ys-inside'); tone.frequency.value = 260; } layers = [];
    await Promise.all(three.map(async (f, i) => { const b = await dec(f), s = ac.createBufferSource(), g = ac.createGain(), L = J.loop * (i === 2 ? 2 : 1), at = ac.currentTime + .06; s.buffer = b; s.loop = true; s.loopStart = J.pre; s.loopEnd = J.pre + L; g.gain.value = 0; s.connect(g).connect(tone); s.start(at, J.pre + ((Date.now() - t0) / 1000 + .06) % L); layers[i] = g; mix(1.2); show(); }));   // each layer joins on the shared clock as soon as it arrives
  })().catch(() => { loading = null; });
  const start = async () => {
    if (!on || quiet()) return;
    if (!ac) { ac = new AC({ latencyHint: 'interactive' }); master = ac.createGain(); master.gain.value = 0; tone = ac.createBiquadFilter(); tone.type = 'lowpass'; tone.Q.value = .4; tone.frequency.value = 9000; const music = ac.createGain(), lim = ac.createDynamicsCompressor(); music.gain.value = .5; touch = ac.createGain(); touch.gain.value = .55; lim.threshold.value = -10; lim.ratio.value = 6; tone.connect(music).connect(master); touch.connect(master); master.connect(lim).connect(ac.destination); ac.onstatechange = show; }
    try { await Promise.race([ac.resume(), new Promise(r => setTimeout(r, 400))]); } catch { /* waits for a press */ }
    if (ac.state !== 'running') return show(); ramp(master.gain, 1, .5); show(); return load();
  };
  const play = (k, v = 1, wait = 0) => { if (!on || !reel || ac.state !== 'running') return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = reel; g.gain.value = v; s.connect(g).connect(touch); s.start(ac.currentTime + wait, onset[k], J.touch[k][1] - (onset[k] - J.touch[k][0])); root.dataset.heard = k; };
  // each press is the next note of the bar that is playing, so the visitor always plays in tune
  const sing = v => { if (!J) return; const now = (Date.now() - +get(sessionStorage, 'ys-t0')) / 1000 % J.loop, set = J.fit[Math.floor(now / J.bar) % J.fit.length]; note = (note + 1) % set.length; play(set[note], v); };
  const WHAT = [['[data-snd]', 0], ['[data-tuk]', 'horn'], ['[data-send],[data-sg],[href*="wa.me"],[href*="signal.me"]', 'send'], ['input[type=checkbox],input[type=radio],label,select,summary,.menu-btn', 'tick'], ['a[data-need],[data-kind],[data-idea],.btn,.bld,button', 'sing'], ['a[href]', 'stroke']];
  d.addEventListener('click', e => { if (!e.isTrusted || !on) return; const h = WHAT.find(w => e.target.closest?.(w[0])); if (!h || !h[1]) return; const t = performance.now(); if (t - last < 45) return; last = t; h[1] === 'sing' ? sing(.8) : play(h[1], .8); }, true);
  d.addEventListener('ys-door', () => { play('door', 1); put(sessionStorage, 'ys-inside', '1'); if (tone && ac.state === 'running') ramp(tone.frequency, 260, .8); });
  d.addEventListener('input', e => { if (e.isTrusted && e.target.matches?.('input[type=text],input[type=url],input[type=tel],input[type=email],textarea,input:not([type])')) { const t = performance.now(); if (t - last > 60) { last = t; play('tick', .28); } } });
  addEventListener('toggle', e => { if (e.target.tagName === 'DETAILS' && e.target.open) play('page', .7); }, true);
  btns.forEach(b => b.addEventListener('click', () => { const live = on && ac?.state === 'running'; on = !live; put(localStorage, 'ys-sound', on ? 'on' : 'off'); if (on) { start().then(() => sing(.8)); } else { ramp(master.gain, 0, .25); setTimeout(() => { if (!on) ac.suspend(); }, 350); show(); } }));
  const first = e => { if (e.target.closest?.('[data-snd]')) return; if (ac?.state === 'running') return stop(); start().then(() => { if (ac?.state === 'running') stop(); }); }, stop = () => ['pointerup', 'keydown'].forEach(n => removeEventListener(n, first, true)); ['pointerup', 'keydown'].forEach(n => addEventListener(n, first, true));
  let due = 0; addEventListener('scroll', () => { if (!due && layers) due = setTimeout(() => { due = 0; mix(1.6); }, 250); }, { passive: true });
  d.addEventListener('visibilitychange', () => { if (!ac || !on) return; if (d.hidden) ac.suspend(); else ac.resume().then(show, () => {}); });
  addEventListener('pageshow', e => { if (e.persisted && layers) mix(1); }); if (get(sessionStorage, 'ys-t0') && on && navigator.userActivation?.hasBeenActive !== false) start(); show();
})();
