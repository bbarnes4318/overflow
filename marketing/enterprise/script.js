// NetEnroll marketing site. No dependencies. Pages read fine without it.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Menus */
  const nav = $('#nav'), burger = $('.burger'), drops = $$('.drop'), wide = matchMedia('(min-width:981px)');
  const set = (d, on) => { d.classList.toggle('open', on); $('button', d).setAttribute('aria-expanded', String(on)); };
  const shut = (but) => drops.forEach((d) => d !== but && set(d, false));
  const setNav = (on) => { nav.classList.toggle('open', on); burger.setAttribute('aria-expanded', String(on)); burger.textContent = on ? 'Close' : 'Menu'; document.body.style.overflow = on ? 'hidden' : ''; };
  drops.forEach((d) => {
    let t; const mouse = (e) => wide.matches && e.pointerType === 'mouse';
    $('button', d).addEventListener('click', (e) => { const on = mouse(e) || !d.classList.contains('open'); shut(d); set(d, on); });
    d.addEventListener('pointerenter', (e) => { if (mouse(e)) { clearTimeout(t); shut(d); set(d, true); } });
    d.addEventListener('pointerleave', (e) => { if (mouse(e)) t = setTimeout(() => set(d, false), 160); });
    d.addEventListener('focusout', (e) => { if (wide.matches && e.relatedTarget && !d.contains(e.relatedTarget)) set(d, false); });
  });
  burger.addEventListener('click', () => setNav(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) { shut(); setNav(false); } });
  document.addEventListener('click', (e) => { if (wide.matches && !e.target.closest('.drop')) shut(); });
  addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; const d = drops.find((x) => x.classList.contains('open')); if (d) { set(d, false); $('button', d).focus(); } else if (nav.classList.contains('open')) { setNav(false); burger.focus(); } });
  wide.addEventListener('change', () => { shut(); setNav(false); });

  /* "Follow one call": tabs that play by themselves until somebody touches them. */
  $$('[data-tabs]').forEach((root) => {
    const tabs = $$('[role=tab]', root), pause = $('[data-pause]', root), still = matchMedia('(prefers-reduced-motion:reduce)');
    let at = 0, playing = false, seen = false, t = 0;
    const pick = (i) => { at = i; tabs.forEach((x, n) => { const on = n === i; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; }); const b = tabs[i], r = b.parentElement; if (r.scrollWidth > r.clientWidth) r.scrollTo({ left: b.offsetLeft - 20, behavior: still.matches ? 'auto' : 'smooth' }); };
    const next = () => { clearTimeout(t); root.classList.toggle('playing', playing && seen); if (playing && seen) t = setTimeout(() => { pick((at + 1) % tabs.length); next(); }, 7000); };
    const play = (on) => { playing = on; pause.textContent = on ? 'Pause' : 'Play'; next(); };
    tabs.forEach((b, i) => {
      b.addEventListener('click', () => { play(false); pick(i); });
      b.addEventListener('keydown', (e) => {
        const n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (n === undefined) return; e.preventDefault(); play(false); const k = (n + tabs.length) % tabs.length; pick(k); tabs[k].focus();
      });
    });
    pause.hidden = false; pause.addEventListener('click', () => play(!playing));
    $$('.st', root).forEach((p) => p.addEventListener('pointerdown', () => play(false)));
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; next(); }, { threshold: .35 }).observe(root);
    play(!still.matches);
  });

  /* The map: who does a call from this state ring? */
  $$('[data-map]').forEach((root) => {
    const states = $$('button[data-s]', root), agents = $$('li', root);
    states.forEach((b) => b.addEventListener('click', () => {
      const s = b.dataset.s, win = agents.find((a) => !a.dataset.busy && a.dataset.st.split(' ').includes(s)), mine = win ? win.dataset.st.split(' ') : [];
      states.forEach((x) => { x.className = x === b ? 'hit' : mine.includes(x.dataset.s) ? 'lit' : ''; x.setAttribute('aria-pressed', String(x === b)); });
      agents.forEach((a) => { const ok = a.dataset.st.split(' ').includes(s); a.className = a === win ? 'win' : ''; $('span', a).textContent = a === win ? 'Ringing' : !ok ? 'Not licensed here' : a.dataset.busy ? 'On a call' : 'Next in line'; });
      $('[data-state]', root).textContent = b.dataset.n; $('[data-say]', root).textContent = ' rings ' + (win ? $('b', win).textContent : 'voicemail');
    }));
  });

  /* "Your brand": the visitor's name and color on the portal. textContent only. */
  $$('[data-brand]').forEach((root) => {
    const input = $('input', root), out = $('.b-out', root), name = $('[data-name]', root), url = $('[data-url]', root);
    input.addEventListener('input', () => {
      const v = input.value.trim() || input.placeholder;
      name.textContent = v; url.textContent = v.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 24) || 'youragency';
    });
    $$('button', root).forEach((b) => b.addEventListener('click', () => { $$('button', root).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); out.style.setProperty('--b', b.dataset.c); }));
  });

  /* Demo request. Success is shown only when the server returns a reference. */
  const f = document.getElementById('demo-form');
  if (!f) return;
  const by = (id) => document.getElementById(id), btn = $('button[type=submit]', f), label = btn.textContent;
  const ask = { agents: 'Choose how many agents you have.', calls: 'Choose where most of your calls come from.', goal: 'Choose what would help most.', when: 'Choose a time to reach you.', name: 'Enter your name.', agency: 'Enter your agency’s name.', email: 'Enter an email address we can reply to.', phone: 'Enter a phone number with its area code.' };
  const bad = (k, v) => !v || (k === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) || (k === 'phone' && v.replace(/\D/g, '').length < 10);
  const check = (k) => { const on = bad(k, String(new FormData(f).get(k) || '').trim()), e = by('e-' + k); e.hidden = !on; e.textContent = on ? ask[k] : ''; $$(`[name="${k}"]`, f).forEach((x) => x.setAttribute('aria-invalid', String(on))); return !on; };
  f.addEventListener('input', (e) => { if (ask[e.target.name] && !by('e-' + e.target.name).hidden) check(e.target.name); });
  f.addEventListener('submit', async (e) => {
    e.preventDefault(); by('f-fail').hidden = true;
    const wrong = Object.keys(ask).filter((k) => !check(k));
    if (wrong.length) { $(`[name="${wrong[0]}"]`, f).focus(); return; }
    btn.disabled = true; btn.textContent = 'Sending';
    const fail = (why) => { by('f-why').textContent = why; by('f-fail').hidden = false; };
    try {
      const r = await fetch(f.getAttribute('action'), { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(f))) });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.ok && d.reference) { by('f-ref').textContent = d.reference; f.hidden = true; by('f-done').hidden = false; by('f-done').focus(); f.reset(); }
      else fail(d.error || 'The server couldn’t save your request.');
    } catch { fail('We couldn’t reach the server.'); }
    btn.disabled = false; btn.textContent = label;
  });
})();
