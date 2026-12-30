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

  /* Role tabs on the homepage */
  $$('[data-tabs]').forEach((root) => {
    const tabs = $$('[role=tab]', root);
    const pick = (b) => tabs.forEach((x) => { const on = x === b; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
    tabs.forEach((b, i) => {
      b.addEventListener('click', () => pick(b));
      b.addEventListener('keydown', (e) => {
        const n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (n === undefined) return; e.preventDefault(); const t = tabs[(n + tabs.length) % tabs.length]; pick(t); t.focus();
      });
    });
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
