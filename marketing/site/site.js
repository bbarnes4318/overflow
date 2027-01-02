{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const mmss = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const media = [];
  const solo = (m) => media.forEach((x) => x !== m && x.pause());
  const seen = (el, fn, o = { threshold: .35 }) => { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.disconnect(); fn(); } }), o); io.observe(el); };
  // Sound or picture that will not play must say so, not sit there.
  const start = (m, fail) => m.play().catch((e) => { if (e.name !== 'AbortError') fail(); });

  /* The example call. Bars are the loudness of the recording itself: ember is
     Alex, periwinkle is Dorothy, dim is what has not played yet. */
  const call = $('.call');
  if (call) {
    const d = JSON.parse($('#call-data').textContent), a = $('audio', call), cv = $('canvas', call), x = cv.getContext('2d');
    const list = $('.say', call), lines = $$('.say li', call), marks = $$('[data-at]', call), hint = $('.call-hint', call), clock = $('.call-clock span', call), range = $('.call-wave input', call), btn = $('.call-play', call);
    media.push(a);
    let now = 0, intro = calm ? 1 : 0, shown = -1, raf = 0, born = 0;
    const speaker = (t) => { const l = d.lines.findLast((l) => t >= l.t0 - .15); return l && l.who === 'Dorothy'; };
    const draw = () => {
      const r = devicePixelRatio || 1, box = cv.getBoundingClientRect(); if (!box.width) return;
      const w = Math.round(box.width * r), h = Math.round(box.height * r); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      x.clearRect(0, 0, w, h);
      const all = d.peaks, every = w / r < 560 ? 2 : 1, n = Math.floor(all.length / every), step = w / n, bw = Math.max(r * 1.5, step * .56);
      for (let i = 0; i < n; i++) {
        const t = (i + .5) / n * d.dur, p = Math.max(...all.slice(i * every, i * every + every)), grow = Math.min(1, Math.max(0, intro * 1.6 - i / n * .6));
        const bh = Math.max(r * 3, (.05 + p * .95) * h * (1 - Math.pow(1 - grow, 3))), done = t <= now || !call.classList.contains('touched');
        x.fillStyle = speaker(t) ? (done ? '#B9C4FF' : '#3A4180') : (done ? '#FFB48F' : '#6B4F5A');
        x.beginPath(); x.roundRect(i * step + (step - bw) / 2, (h - bh) / 2, bw, bh, bw / 2); x.fill();
      }
      if (call.classList.contains('touched')) { x.fillStyle = '#FFFFFF'; x.fillRect(Math.min(w - 2 * r, now / d.dur * w), 0, 2 * r, h); }
    };
    const show = (i) => { const l = lines[i]; if (l) list.scrollTo({ top: Math.max(0, l.offsetTop + l.offsetHeight - list.clientHeight + 14), behavior: calm || !call.classList.contains('playing') ? 'auto' : 'smooth' }); };
    const say = () => {
      marks.forEach((m) => m.classList.toggle('in', now >= +m.dataset.at - .1));
      const i = d.lines.findLastIndex((l) => now >= l.t0 - .1); if (i === shown || i < 0) return; shown = i;
      lines.forEach((l, k) => { l.classList.toggle('in', k <= i); l.classList.toggle('now', k === i); }); show(i);
    };
    // At rest the screen shows the moment she says yes.
    new ResizeObserver(() => { if (!call.classList.contains('touched')) show(6); }).observe(list);
    const tickr = () => { now = a.currentTime; range.value = now; range.setAttribute('aria-valuetext', mmss(now)); clock.textContent = mmss(now); say(); draw(); raf = a.paused ? 0 : requestAnimationFrame(tickr); };
    const go = (t) => { call.classList.add('touched'); if (t != null) { const set = () => { a.currentTime = t; now = t; shown = -1; say(); draw(); }; a.readyState ? set() : (a.addEventListener('loadedmetadata', set, { once: true }), a.load()); } };
    const fail = () => { call.classList.remove('touched'); hint.textContent = 'The sound didn’t load. Press play to try again.'; };
    btn.addEventListener('click', () => { if (a.paused) { go(a.ended ? 0 : null); solo(a); start(a, fail); } else a.pause(); });
    a.addEventListener('play', () => { call.classList.add('playing'); btn.setAttribute('aria-label', 'Pause the example call'); if (!raf) tickr(); });
    a.addEventListener('pause', () => { call.classList.remove('playing'); btn.setAttribute('aria-label', 'Play the example call'); });
    range.addEventListener('input', () => go(+range.value));
    new ResizeObserver(draw).observe(cv);
    const open = (t) => { born ||= t; intro = Math.min(1, (t - born) / 1300); draw(); if (intro < 1) requestAnimationFrame(open); };
    calm ? draw() : requestAnimationFrame(open);
  }

  /* Agent Assist */
  const as = $('[data-assist]');
  if (as && !calm) {
    let timers = [];
    const run = () => {
      timers.forEach(clearTimeout); timers = []; $$('.in', as).forEach((e) => e.classList.remove('in')); as.classList.add('run');
      $$('[data-f="-1"]', as).forEach((e) => e.classList.add('in'));
      let t = 350; $$('[data-i]', as).forEach((li, i) => { timers.push(setTimeout(() => li.classList.add('in'), t)); $$(`[data-f="${i}"]`, as).forEach((f, k) => timers.push(setTimeout(() => f.classList.add('in'), t + 420 + k * 260))); t += li.classList.contains('them') ? 1000 : 650; });
    };
    as.classList.add('run'); seen(as, run, { threshold: .3 }); $('[data-again]', as).addEventListener('click', run);
  } else if (as) $('[data-again]', as).hidden = true;

  /* Quoter */
  const q = $('[data-quoter]');
  if (q) {
    const d = JSON.parse($('#quote-data').textContent), list = $('.q-list', q), rows = Object.fromEntries($$('li', list).map((l) => [l.dataset.c, l])), note = $('.q-note', q), anim = new Map();
    const order = ['nerve', 'copd', 'afib'];
    q.addEventListener('submit', (e) => e.preventDefault());
    q.addEventListener('change', (e) => {
      const on = $$('input:checked', q).map((i) => i.value), set = d.quotes[order.filter((k) => on.includes(k)).join('+') || 'none'];
      const was = Object.fromEntries(Object.entries(rows).map(([k, l]) => [k, l.getBoundingClientRect().top]));
      const sorted = Object.keys(rows).sort((a, b) => { const x = set[a] || [2, 0], y = set[b] || [2, 0]; return x[0] - y[0] || x[1] - y[1]; });
      sorted.forEach((k, i) => {
        const l = rows[k], v = set[k]; l.className = !v ? 'no' : v[0] ? 'wait' : ''; if (!i) l.classList.add('best');
        $('.q-type', l).textContent = !v ? 'Not offered' : v[0] ? 'Waiting period' : 'Covered from day one'; if (v) $('.q-price b', l).textContent = '$' + v[1].toFixed(2); list.append(l);
      });
      if (!calm) for (const [k, l] of Object.entries(rows)) { anim.get(l)?.cancel(); const dy = was[k] - l.getBoundingClientRect().top; if (Math.abs(dy) > 1) anim.set(l, l.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.2,.9,.2,1)' })); }
      const best = sorted[0], only = e.target.value === 'bp';
      note.textContent = only ? 'High blood pressure alone doesn’t change these quotes.' : `Best day-one price: ${d.carriers[best]} at $${set[best][1].toFixed(2)} a month.`;
    });
  }

  /* Ledger */
  const led = $('[data-ledger]');
  if (led) $$('[data-show]', led).forEach((b) => b.addEventListener('click', () => { $$('[data-show]', led).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); led.classList.toggle('only', b.dataset.show === 'bad'); }));

  /* Morgan */
  const mo = $('[data-morgan]');
  if (mo) {
    const v = $('video', mo), tag = $('.m-tag', mo), cap = $('.m-cap', mo), btns = $$('.m-script button', mo.parentElement), L = JSON.parse($('#coach-data').textContent); media.push(v); let stop = null, cur = -1, ch = -1;
    const fail = () => { mo.classList.remove('started'); v.controls = false; $('.m-play', mo).lastChild.textContent = 'The video didn’t load. Try again'; };
    const play = (t) => { mo.classList.add('started'); v.controls = true; if (t != null) v.currentTime = t; solo(v); start(v, fail); };
    $('.m-play', mo).addEventListener('click', () => play());
    btns.forEach((b) => b.addEventListener('click', () => play(Math.max(0, b.dataset.at - .1))));
    const sync = () => {
      const t = v.currentTime + .12, i = L.findLastIndex((l) => t >= l.t0), k = btns.findLastIndex((b) => t >= b.dataset.at);
      if (i !== cur && i >= 0) { cur = i; const c = /coaching/.test(L[i].who); cap.textContent = L[i].say; tag.textContent = c ? 'Coaching your agent' : 'Playing the customer'; tag.classList.toggle('them', !c); }
      if (k !== ch) { ch = k; btns.forEach((b, n) => b.parentElement.classList.toggle('on', n === k)); }
      stop = v.paused ? null : requestAnimationFrame(sync);
    };
    v.addEventListener('play', () => stop || sync()); v.addEventListener('seeked', () => stop || sync());
  }

  /* Calculator */
  const c = $('[data-calc]');
  if (c) {
    const el = (i) => $('#c-' + i, c), out = (k, s) => { $(`[data-o="${k}"]`, c).textContent = s; }, usd = (n) => '$' + Math.round(n).toLocaleString('en-US');
    const sum = (e) => {
      if (+el('next').value < +el('now').value) (e && e.target === el('next') ? el('now') : el('next')).value = (e && e.target === el('next') ? el('next') : el('now')).value;
      $$('input', c).forEach((i) => { i.style.setProperty('--p', (i.value - i.min) / (i.max - i.min) * 100 + '%'); const o = $(`output[for="${i.id}"]`, c); o.textContent = o.dataset.pre + Number(i.value).toLocaleString('en-US') + o.dataset.post; });
      const n = +el('calls').value, a = +el('now').value, b = +el('next').value, more = n * (b - a) / 100;
      out('sales', Math.round(more)); out('money', usd(Math.round(more) * el('comm').value)); out('cpa1', usd(el('cost').value / a * 100)); out('cpa2', usd(el('cost').value / b * 100));
    };
    c.addEventListener('input', sum); c.addEventListener('submit', (e) => e.preventDefault()); sum();
  }

  /* Film */
  const fb = $('.film-box');
  if (fb) {
    const v = $('video', fb), b = $('.film-play', fb), label = b.lastChild; media.push(v);
    const go = () => { fb.classList.add('started'); v.controls = true; solo(v); start(v, () => { fb.classList.remove('started'); v.controls = false; label.textContent = 'The film didn’t load. Try again'; }); };
    b.addEventListener('click', go); $$('[data-film]').forEach((x) => x.addEventListener('click', () => { fb.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); go(); }));
  }
  media.forEach((m) => m.addEventListener('play', () => solo(m)));

  /* Live floor: clocks run, and Alex hands a call to whoever is ready. */
  const fl = $('[data-floor]');
  if (fl) {
    const li = $$('li', fl).map((e) => ({ e, t: +e.dataset.t, s: e.className })), names = ['Harold in Ohio', 'Gloria in Texas', 'Ruth in Georgia', 'Walter in Florida']; let n = 0, k = 0;
    const set = (x, s, w) => { x.s = s; x.t = 0; x.e.className = s; $('span', x.e).textContent = w; };
    if (!calm) setInterval(() => {
      if (document.hidden) return; n++; li.forEach((x) => { x.t++; $('time', x.e).textContent = mmss(x.t); });
      if (n % 5 === 0) { const wrap = li.find((x) => x.s === 'notes'), open = li.find((x) => x.s === 'open'), talk = li.filter((x) => x.s === 'talk').sort((a, b) => b.t - a.t)[0]; if (wrap) set(wrap, 'open', 'Ready for a call'); set(talk, 'notes', 'Writing notes'); if (open) set(open, 'talk', 'Alex introduced ' + names[k++ % 4]); }
      $$('[data-n]', fl).forEach((b) => { b.textContent = li.filter((x) => x.s === b.dataset.n).length; });
    }, 1000);
  }

  /* Brand picker */
  const br = $('[data-brands]');
  if (br) $$('button', br).forEach((b) => b.addEventListener('click', () => { $$('button', br).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); br.style.setProperty('--b', b.dataset.c); $('.b-logo i', br).textContent = b.dataset.l; $('.b-logo span', br).textContent = b.dataset.name; }));

  /* Platform index follows the reader */
  const nav = $('.plat nav');
  if (nav) { const links = $$('a', nav), secs = links.map((l) => $(l.getAttribute('href'))); const f = () => { const i = Math.max(0, secs.findLastIndex((s) => s.getBoundingClientRect().top < 200)); links.forEach((l, k) => l.classList.toggle('on', k === i)); }; addEventListener('scroll', f, { passive: true }); f(); }
}
