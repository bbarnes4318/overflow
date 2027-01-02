{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const mmss = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const media = [];
  const solo = (m) => media.forEach((x) => x !== m && x.pause());
  const seen = (el, fn, o = { threshold: .35 }) => { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.disconnect(); fn(); } }), o); io.observe(el); };
  // Sound or picture that will not play must say so, not sit there.
  const start = (m, fail) => m.play().catch((e) => { if (e.name !== 'AbortError') fail(); });

  /* The line between the caller and the agent, drawn as silk. It idles slowly,
     and while the example call plays it moves with the voice being heard. */
  const ribbon = (cv, voice, calm) => {
    const gl = cv.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power' }); if (!gl) return false;
    const VS = `#version 300 es
    in vec2 a; uniform float t,asp,lv,k,nar; out vec2 p; out float th; out float fo;
    void main(){ float u=a.x,v=a.y; float s=t*.16+k*1.7;
      float e=smoothstep(.0,.35,u);
      float x=mix(-.52,1.28,u);
      float y=mix(-1.18,.62,smoothstep(-.05,1.05,u))+.20*sin(u*4.2+s*1.3+k)*e+.07*sin(u*9.-s*2.1+k*2.);
      float w=mix(.16,.78,pow(u,.8))*(1.-.18*k);
      th=-.9+u*3.5+.45*sin(s+u*2.4)+k*.9;
      float rip=sin(u*34.-t*7.+v*2.2)*lv*.055*e*(1.-.5*abs(v));
      float yy=y+v*w*cos(th)+rip, z=v*w*sin(th)*1.2+.25*sin(u*3.+s);
      float q=1./(1.+z*.42); x+=v*w*.34*sin(th+.6);
      if(nar>.5){ x=x*1.25-.05; yy=yy*.62-.42; }
      p=vec2(u,v); fo=z; gl_Position=vec4(x*q*mix(1.,1.06,u),yy*q,0.,1.); }`;
    const FS = `#version 300 es
    precision highp float; in vec2 p; in float th; in float fo; uniform float k,lv,who; out vec4 o;
    vec3 c(float r,float g,float b){return vec3(r,g,b)/255.;}
    void main(){ float u=p.x,v=p.y;
      vec3 peri=c(185.,196.,255.),cob=c(43.,59.,255.),deep=c(22.,34.,168.),emb=c(255.,180.,143.),hot=c(255.,126.,88.);
      float m=u+.16*v+.05*sin(v*3.+u*6.);
      vec3 col=mix(peri,cob,smoothstep(.10,.46,m)); col=mix(col,deep,smoothstep(.40,.60,m)*.55); col=mix(col,c(150.,110.,255.),smoothstep(.52,.68,m)); col=mix(col,c(255.,150.,140.),smoothstep(.64,.80,m)); col=mix(col,emb,smoothstep(.78,.98,m));
      float f=abs(cos(th)); float sh=.5+.5*sin(th*1.0+v*1.35+.4);
      float em=smoothstep(.62,.86,m); vec3 dark=mix(mix(col,c(24.,30.,190.),.62),c(255.,120.,84.),em); col=mix(dark,mix(col,vec3(1.),.58),pow(sh,1.7)); col=mix(col,vec3(1.),pow(sh,16.)*.6);
      float n=v*38.; float w=fwidth(n); float ln=1.-smoothstep(0.,1.5*w,abs(fract(n)-.5)*2.*.5); ln*=clamp(1.-w*1.4,0.,1.);
      col=mix(col,vec3(1.),ln*.22);
      col=mix(col,who>.5?peri:emb,lv*.28*smoothstep(.2,.8,u));
      float a=smoothstep(.0,.30,u)*smoothstep(1.,.965,abs(v))*mix(1.,.9,k);
      a*=mix(.55,1.,f); o=vec4(col*a,a); }`;
    const sh = (ty, s) => { const x = gl.createShader(ty); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x; };
    let pr; try { pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false; } catch (e) { console.log(e.message); return false; }
    gl.useProgram(pr);
    const NU = 260, NV = 40, V = [], I = []; for (let i = 0; i <= NU; i++) for (let j = 0; j <= NV; j++) V.push(i / NU, j / NV * 2 - 1);
    for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const q = i * (NV + 1) + j; I.push(q, q + 1, q + NV + 1, q + 1, q + NV + 2, q + NV + 1); }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(I), gl.STATIC_DRAW);
    const A = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(A); gl.vertexAttribPointer(A, 2, gl.FLOAT, false, 0, 0);
    const U = Object.fromEntries(['t', 'asp', 'lv', 'k', 'who', 'nar'].map((n) => [n, gl.getUniformLocation(pr, n)]));
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    let lv = 0, on = true, raf = 0;
    const size = () => { const r = Math.min(devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * r), h = Math.round(cv.clientHeight * r); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } gl.viewport(0, 0, w, h); };
    const draw = (t) => { size(); lv += (voice.level - lv) * .14; gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform1f(U.t, t); gl.uniform1f(U.asp, cv.width / cv.height); gl.uniform1f(U.lv, lv); gl.uniform1f(U.who, voice.them ? 1 : 0); gl.uniform1f(U.nar, cv.clientWidth < 901 ? 1 : 0); for (const k of [1, 0]) { gl.uniform1f(U.k, k); gl.drawElements(gl.TRIANGLES, I.length, gl.UNSIGNED_SHORT, 0); } };
    const loop = (ms) => { draw(12 + ms / 1000); raf = on && !document.hidden ? requestAnimationFrame(loop) : 0; };
    ribbon.at = draw;
    if (calm) { draw(12); new ResizeObserver(() => draw(12)).observe(cv); return true; }
    new IntersectionObserver((e) => { on = e[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(loop); }).observe(cv);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && on && !raf) raf = requestAnimationFrame(loop); });
    return true;
  };

  /* The example call. The silk, the card and the bars all follow the recording:
     periwinkle is Dorothy, cobalt is Alex. */
  const call = $('.call');
  if (call) {
    const d = JSON.parse($('#call-data').textContent), a = $('audio', call), cv = $('.call-wave canvas', call), x = cv.getContext('2d'), voice = { level: 0, them: false };
    const silk = $('.silk'); if (ribbon(silk, voice, calm)) silk.classList.add('on');
    const who = $('.c-who', call), line = $('.c-line', call), hint = $('.c-hint', call), clock = $('.call-clock span', call), range = $('.call-wave input', call), btn = $('.call-play', call), [dot, ai, agent] = $$('.c-path li', call);
    media.push(a);
    let now = 0, shown = -1, raf = 0;
    const speaker = (t) => { const l = d.lines.findLast((l) => t >= l.t0 - .15); return l && l.who === 'Dorothy'; };
    const draw = () => {
      const r = devicePixelRatio || 1, box = cv.getBoundingClientRect(); if (!box.width) return;
      const w = Math.round(box.width * r), h = Math.round(box.height * r); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      x.clearRect(0, 0, w, h);
      const all = d.peaks, every = 3, n = Math.floor(all.length / every), step = w / n, bw = Math.max(r * 2, step * .5);
      for (let i = 0; i < n; i++) {
        const t = (i + .5) / n * d.dur, p = Math.max(...all.slice(i * every, i * every + every)), bh = Math.max(r * 3, p * h);
        x.globalAlpha = t <= now || !call.classList.contains('touched') ? 1 : .28; x.fillStyle = speaker(t) ? '#98A2FF' : '#2B3BFF';
        x.beginPath(); x.roundRect(i * step + (step - bw) / 2, (h - bh) / 2, bw, bh, bw / 2); x.fill();
      }
    };
    const say = () => {
      const i = d.lines.findLastIndex((l) => now >= l.t0 - .1); agent.classList.toggle('in', now >= 20); if (i === shown || i < 0) return; shown = i;
      const l = d.lines[i], them = l.who === 'Dorothy'; who.textContent = l.who; who.classList.toggle('them', them); line.textContent = '“' + l.say + '”'; dot.classList.toggle('now', them); ai.classList.toggle('now', !them);
      if (!calm) line.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
    };
    const tickr = () => { now = a.currentTime; voice.level = a.paused ? 0 : d.peaks[Math.min(d.peaks.length - 1, Math.floor(now / d.dur * d.peaks.length))] || 0; voice.them = !!speaker(now); range.value = now; range.setAttribute('aria-valuetext', mmss(now)); clock.textContent = mmss(now); say(); draw(); raf = a.paused ? 0 : requestAnimationFrame(tickr); };
    const go = (t) => { call.classList.add('touched'); if (t != null) { const set = () => { a.currentTime = t; now = t; shown = -1; say(); draw(); }; a.readyState ? set() : (a.addEventListener('loadedmetadata', set, { once: true }), a.load()); } };
    const fail = () => { call.classList.remove('touched'); hint.textContent = 'The sound didn’t load. Press play to try again.'; };
    btn.addEventListener('click', () => { if (a.paused) { go(a.ended ? 0 : null); solo(a); start(a, fail); } else a.pause(); });
    a.addEventListener('play', () => { call.classList.add('playing'); btn.setAttribute('aria-label', 'Pause the example call'); if (!raf) tickr(); });
    a.addEventListener('pause', () => { voice.level = 0; call.classList.remove('playing'); btn.setAttribute('aria-label', 'Play the example call'); });
    range.addEventListener('input', () => go(+range.value));
    new ResizeObserver(draw).observe(cv);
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
    const v = $('video', fb), err = $('.film-err', fb); media.push(v);
    const open = () => { err.hidden = true; fb.showModal(); solo(v); start(v, () => { err.hidden = false; }); };
    $$('[data-film], a[href="/#film"]').forEach((x) => x.addEventListener('click', (e) => { e.preventDefault(); open(); }));
    if (location.hash === '#film') fb.showModal();
    $('.film-x', fb).addEventListener('click', () => fb.close()); fb.addEventListener('click', (e) => { if (e.target === fb) fb.close(); }); fb.addEventListener('close', () => v.pause());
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
