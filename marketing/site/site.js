{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const media = $$('audio,video'); media.forEach((m) => m.addEventListener('play', () => media.forEach((x) => x !== m && x.pause())));

  /* Tabs: arrow keys move, a click or focus shows. */
  const tabs = (root, after) => {
    const t = $$('[role=tab]', root), p = t.map((b) => document.getElementById(b.getAttribute('aria-controls')));
    const go = (i, f) => { t.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; p[k].classList.toggle('on', k === i); }); if (f) t[i].focus(); after?.(i); };
    t.forEach((b, i) => { b.addEventListener('click', () => go(i)); b.addEventListener('keydown', (e) => { const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (k) { e.preventDefault(); go((i + k + t.length) % t.length, true); } }); });
    go(0); return go;
  };
  $$('[data-day],[data-tabs]').forEach((r) => tabs(r));

  /* A clip with its own opening button. */
  $$('[data-vplay]').forEach((b) => { const box = b.parentElement, v = $('video', box), label = $('span', b); b.addEventListener('click', () => { box.classList.add('started'); v.controls = true; v.play().catch((e) => { if (e.name === 'AbortError') return; box.classList.remove('started'); v.controls = false; label.textContent = 'The video didn’t load. Try again'; }); }); });

  /* What better calls are worth */
  const c = $('[data-calc]');
  if (c) {
    const el = (i) => $('#k-' + i, c), out = (k, s) => { $(`[data-o="${k}"]`).textContent = s; }, usd = (n) => '$' + Math.round(n).toLocaleString('en-US');
    const sum = (e) => {
      if (+el('next').value < +el('now').value) { const last = e && e.target === el('next'); (last ? el('now') : el('next')).value = (last ? el('next') : el('now')).value; }
      $$('input', c).forEach((i) => { i.style.setProperty('--p', (i.value - i.min) / (i.max - i.min) * 100 + '%'); const o = $(`output[for="${i.id}"]`, c); o.textContent = o.dataset.pre + Number(i.value).toLocaleString('en-US') + o.dataset.post; });
      const n = +el('calls').value, a = +el('now').value, b = +el('next').value;
      const own = el('comm').value * (1 - el('pay').value / 100), keep = (r) => n * (r / 100 * own - el('cost').value), sign = (v) => (v < 0 ? '−' : '') + usd(Math.abs(v)); out('money', usd(n * (b - a) / 100 * own)); out('keep1', sign(keep(a))); out('keep2', sign(keep(b))); out('cpa1', usd(el('cost').value / a * 100)); out('cpa2', usd(el('cost').value / b * 100));
    };
    c.addEventListener('input', sum); c.addEventListener('submit', (e) => e.preventDefault()); sum();
  }

  /* Film */
  const fb = $('.film-box');
  if (fb) {
    const v = $('video', fb), err = $('.film-err', fb);
    const open = () => { err.hidden = true; fb.showModal(); v.play().catch((e) => { if (e.name !== 'AbortError' && e.name !== 'NotAllowedError') err.hidden = false; }); };
    $$('[data-film], a[href="/#film"]').forEach((x) => x.addEventListener('click', (e) => { e.preventDefault(); open(); }));
    if (location.hash === '#film') fb.showModal();
    $('.film-x', fb).addEventListener('click', () => fb.close()); fb.addEventListener('click', (e) => { if (e.target === fb) fb.close(); }); fb.addEventListener('close', () => v.pause());
  }

  /* Agent Assist: the form fills as the conversation runs. Without this it reads as finished. */
  const as = $('[data-assist]');
  if (as && !calm) {
    let tm = [];
    const run = () => {
      tm.forEach(clearTimeout); tm = []; $$('.in', as).forEach((e) => e.classList.remove('in')); as.classList.add('run');
      let t = 0; $$('[data-i]', as).forEach((li, i) => { tm.push(setTimeout(() => li.classList.add('in'), t)); $$(`[data-f="${i}"]`, as).forEach((f, k) => tm.push(setTimeout(() => f.classList.add('in'), t + 420 + k * 260))); t += li.classList.contains('them') ? 760 : 420; });
    };
    as.classList.add('run'); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); run(); } }, { threshold: .3 }).observe(as); $('[data-again]', as).addEventListener('click', run);
  } else if (as) $('[data-again]', as).hidden = true;

  /* Quotes: her health reorders the plans. Prices are the quote engine's. */
  const q = $('[data-quoter]');
  if (q) {
    const d = JSON.parse($('#quote-data').textContent), list = $('.q-list', q), rows = Object.fromEntries($$('li', list).map((l) => [l.dataset.c, l])), noteEl = $('.q-note', q), run = new Map();
    q.addEventListener('submit', (e) => e.preventDefault());
    q.addEventListener('change', () => {
      const on = $$('input:checked', q).map((i) => i.value), set = d.quotes[['nerve', 'copd', 'afib'].filter((k) => on.includes(k)).join('+') || 'none'];
      const was = Object.fromEntries(Object.entries(rows).map(([k, l]) => [k, l.getBoundingClientRect().top]));
      const order = Object.keys(rows).sort((a, b) => { const x = set[a] || [2, 0], y = set[b] || [2, 0]; return x[0] - y[0] || x[1] - y[1]; });
      order.forEach((k, i) => { const l = rows[k], v = set[k]; l.className = (!v ? 'no' : v[0] ? 'wait' : '') + (i ? '' : ' best'); $('.q-type', l).textContent = !v ? 'Not offered for this health' : v[0] ? 'Waiting period' : 'Full coverage from day one'; $('b', l).textContent = v ? '$' + v[1].toFixed(2) : ''; list.append(l); });
      if (!calm) for (const [k, l] of Object.entries(rows)) { run.get(l)?.cancel(); const dy = was[k] - l.getBoundingClientRect().top; if (Math.abs(dy) > 1) run.set(l, l.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.2,.9,.2,1)' })); }
      const b = order[0]; noteEl.textContent = `Best price with full coverage from day one: ${d.carriers[b]}, $${set[b][1].toFixed(2)} a month.`;
    });
  }

  /* Quote makes its own point: gabapentin goes in by itself unless the visitor chooses first. */
  const qf = $('[data-quoter] form');
  if (qf) { let own = false; qf.addEventListener('change', () => { own = true; }); setTimeout(() => { const g = $('input', qf); if (!own && !$('input:checked', qf)) { g.checked = true; g.dispatchEvent(new Event('change', { bubbles: true })); } }, calm ? 0 : 1800); }

  /* Choices that swap what a picture says: routing, brands, listening in. */
  $$('[data-pick]').forEach((r) => { const b = $$('button[data-v]', r), go = (x) => { b.forEach((y) => y.setAttribute('aria-pressed', String(y === x))); r.dataset.on = x.dataset.v; $$('[data-for]', r).forEach((e) => { e.hidden = e.dataset.for !== x.dataset.v; }); for (const [k, v] of Object.entries(x.dataset)) if (k.startsWith('set')) $$(`[data-slot="${k.slice(3).toLowerCase()}"]`, r).forEach((e) => { e.textContent = v; }); if (x.dataset.c) r.style.setProperty('--b', x.dataset.c); }; b.forEach((x) => x.addEventListener('click', () => go(x))); go(b.find((x) => x.getAttribute('aria-pressed') === 'true') || b[0]); });

  /* Live clocks */
  const clocks = $$('[data-clock]').map((e) => ({ e, t: +e.dataset.clock }));
  if (clocks.length && !calm) setInterval(() => { if (!document.hidden) clocks.forEach((c) => { c.t++; c.e.textContent = Math.floor(c.t / 60) + ':' + String(c.t % 60).padStart(2, '0'); }); }, 1000);

  /* The order builder writes the visitor's request for them. */
  const ob = $('[data-order]');
  if (ob) {
    const say = $('.o-say', ob), link = $('.o-go', ob), val = (n) => $$(`[name="${n}"]:checked`, ob).map((i) => i.value);
    const sum = () => { const st = val('st'), t = [`States: ${st.length ? st.join(', ') : 'not chosen yet'}.`, `Hours: ${val('hr')[0]}.`, `Agents ready to answer: ${$('[name=ag]', ob).value}.`, `Calls a day: ${$('[name=vol]', ob).value}.`].join(' '); $$('output', ob).forEach((o) => { o.textContent = $(`[name=${o.dataset.of}]`, ob).value; }); $$('input[type=range]', ob).forEach((i) => i.style.setProperty('--p', (i.value - i.min) / (i.max - i.min) * 100 + '%')); const d = +$('[name=vol]', ob).value, c = $('.o-cost', ob); if (c) c.innerHTML = `<b>$${(d * 49).toLocaleString('en-US')}</b> a day at the $49 starting price, if all ${d} reach an agent`; say.textContent = t; link.href = '/demo?product=live-calls&note=' + encodeURIComponent(t); };
    ob.addEventListener('input', sum); ob.addEventListener('submit', (e) => e.preventDefault()); sum();
  }

  /* Studio: a sentence becomes a screen. */
  const stu = $('[data-studio]');
  if (stu) {
    const type = $('.u-type', stu); let tm = 0;
    const show = (b, quick) => { clearInterval(tm); $$('button', stu).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); const s = b.dataset.ask; $$('[data-out]', stu).forEach((o) => { o.hidden = o.dataset.out !== b.dataset.to; o.classList.remove('in'); }); const out = $(`[data-out="${b.dataset.to}"]`, stu); if (quick || calm) { type.textContent = s; out.classList.add('in'); return; } let n = 0; tm = setInterval(() => { type.textContent = s.slice(0, ++n); if (n >= s.length) { clearInterval(tm); out.classList.add('in'); } }, 22); };
    $$('button', stu).forEach((b) => b.addEventListener('click', () => show(b))); show($('button', stu), true);
  }

  /* The Handshake, played on its own waveform */
  const pl = $('[data-player]');
  if (pl) {
    const a = $('audio', pl), b = $('button', pl), w = $('.hs-w', pl), t = $('b', pl), len = 33.65;
    b.addEventListener('click', () => a.paused ? a.play().catch(() => { t.textContent = 'Didn’t load.'; }) : a.pause());
    for (const e of ['play', 'pause', 'ended']) a.addEventListener(e, () => { const on = !a.paused && !a.ended; pl.classList.toggle('on', on); b.setAttribute('aria-label', on ? 'Pause' : 'Play the whole introduction'); });
    a.addEventListener('timeupdate', () => { w.style.setProperty('--p', a.currentTime / len * 100 + '%'); t.textContent = '0:' + String(Math.floor(a.currentTime)).padStart(2, '0'); });
    w.addEventListener('click', (e) => { const r = w.getBoundingClientRect(), to = (e.clientX - r.left) / r.width * len; const go = () => { a.currentTime = to; }; a.readyState ? go() : a.addEventListener('loadedmetadata', go, { once: true }); a.play().catch(() => {}); });
  }
  const nm = $('[data-names]');
  if (nm) { nm.addEventListener('submit', (e) => e.preventDefault()); nm.addEventListener('input', (e) => { const k = e.target.name; if (k) $$(`[data-n="${k}"]`).forEach((x) => { x.textContent = e.target.value.trim() || (k === 'agency' ? 'your agency' : 'your agent'); }); }); }
}
