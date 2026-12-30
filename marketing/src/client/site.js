// NetEnroll site behavior. Plain script, no dependencies. Every page works as
// a document without it: links, text and the first state of each picture are
// in the HTML.
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Old marketing bookmarks keep working after the homepage moves.
     Pricing has its own real section on the new homepage. */
  const legacyHashes = new Set(['#how-it-works','#difference','#why','#in-writing','#economics','#agencies','#faq','#final']);
  if ((location.pathname === '/' || location.pathname === '/index.html') && legacyHashes.has(location.hash)) {
    location.replace('/insurance-calls' + location.search + location.hash);
  }
  /* Menus: click or Enter opens, Escape closes and gives focus back. */
  const nav = $('#nav'), burger = $('.burger'), drops = $$('.drop');
  const wide = matchMedia('(min-width:1061px)');
  const shut = (except) => drops.forEach((d) => { if (d !== except) { $('.menu', d).classList.remove('open'); $('button', d).setAttribute('aria-expanded', 'false'); } });
  const toggle = (d, open) => { shut(d); $('.menu', d).classList.toggle('open', open); $('button', d).setAttribute('aria-expanded', String(open)); };
  drops.forEach((d) => {
    const b = $('button', d); let t;
    /* Hover has already opened it for a mouse, so a click there must not shut it. */
    b.addEventListener('click', (e) => toggle(d, (wide.matches && e.pointerType === 'mouse') || b.getAttribute('aria-expanded') !== 'true'));
    d.addEventListener('pointerenter', (e) => { if (wide.matches && e.pointerType === 'mouse') { clearTimeout(t); t = setTimeout(() => toggle(d, true), 90); } });
    d.addEventListener('pointerleave', (e) => { if (wide.matches && e.pointerType === 'mouse') { clearTimeout(t); t = setTimeout(() => toggle(d, false), 180); } });
    d.addEventListener('focusout', (e) => { if (wide.matches && e.relatedTarget && !d.contains(e.relatedTarget)) toggle(d, false); });
    $('.menu', d).addEventListener('click', (e) => { if (e.target.closest('a')) { shut(); setNav(false); } });
  });
  const setNav = (open) => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open)); document.body.style.overflow = open ? 'hidden' : ''; };
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) { shut(); setNav(false); } });
  burger.addEventListener('click', () => setNav(burger.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; const d = drops.find((x) => $('.menu.open', x)); if (d) { toggle(d, false); $('button', d).focus(); } else if (nav.classList.contains('open')) { setNav(false); burger.focus(); } });
  document.addEventListener('click', (e) => { if (wide.matches && !e.target.closest('.drop')) shut(); });
  wide.addEventListener('change', () => { shut(); setNav(false); });

  /* One pattern for every "choose one, see it" picture. */
  const choose = (root, btn) => {
    const btns = $$('button[aria-controls]', root), attr = btn.hasAttribute('aria-pressed') ? 'aria-pressed' : 'aria-selected';
    btns.forEach((b) => {
      const on = b === btn; b.setAttribute(attr, String(on));
      if (attr === 'aria-selected') b.tabIndex = on ? 0 : -1;
      document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
    });
  };
  $$('[data-tabs]').forEach((root) => {
    const btns = $$('button[aria-controls]', root);
    btns.forEach((b, i) => {
      if (b.getAttribute('aria-selected') === 'false') b.tabIndex = -1;
      b.addEventListener('click', () => { choose(root, b); });
      b.addEventListener('keydown', (e) => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!step || !b.hasAttribute('aria-selected')) return;
        e.preventDefault(); const n = btns[(i + step + btns.length) % btns.length]; n.focus(); choose(root, n);
      });
    });
  });

  /* Private Label */
  $$('[data-brands]').forEach((root) => $$('.sw button', root).forEach((b) => b.addEventListener('click', () => {
    $$('.sw button', root).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $('.brand', root).style.setProperty('--b', b.dataset.c); $('[data-name]', root).textContent = b.dataset.n; $('[data-url]', root).textContent = b.dataset.u;
  })));
}
