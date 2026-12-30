// NetEnroll site behavior. Plain script, no dependencies. Every page works as
// a document without it: links, text and the first state of each picture are
// in the HTML.
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Menus: click or Enter opens, Escape closes and gives focus back. */
  const nav = $('#nav'), burger = $('.burger'), drops = $$('.drop');
  const wide = matchMedia('(min-width:1061px)');
  const shut = (except) => drops.forEach((d) => { if (d !== except) { $('.menu', d).classList.remove('open'); $('button', d).setAttribute('aria-expanded', 'false'); } });
  const toggle = (d, open) => { shut(d); $('.menu', d).classList.toggle('open', open); $('button', d).setAttribute('aria-expanded', String(open)); };
  drops.forEach((d) => {
    const b = $('button', d); let t;
    b.addEventListener('click', () => toggle(d, b.getAttribute('aria-expanded') !== 'true'));
    d.addEventListener('pointerenter', (e) => { if (wide.matches && e.pointerType === 'mouse') { clearTimeout(t); t = setTimeout(() => toggle(d, true), 90); } });
    d.addEventListener('pointerleave', (e) => { if (wide.matches && e.pointerType === 'mouse') { clearTimeout(t); t = setTimeout(() => toggle(d, false), 180); } });
    d.addEventListener('focusout', (e) => { if (wide.matches && e.relatedTarget && !d.contains(e.relatedTarget)) toggle(d, false); });
    $('.menu', d).addEventListener('click', (e) => { if (e.target.closest('a')) { shut(); setNav(false); } });
  });
  const setNav = (open) => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open)); document.body.style.overflow = open ? 'hidden' : ''; };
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
      b.closest('tr')?.classList.toggle('on', on);
    });
  };
  $$('[data-tabs],[data-hundred]').forEach((root) => {
    const btns = $$('button[aria-controls]', root);
    btns.forEach((b, i) => {
      if (b.getAttribute('aria-selected') === 'false') b.tabIndex = -1;
      b.addEventListener('click', () => { choose(root, b); mark(root, b); });
      b.addEventListener('keydown', (e) => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!step || !b.hasAttribute('aria-selected')) return;
        e.preventDefault(); const n = btns[(i + step + btns.length) % btns.length]; n.focus(); choose(root, n); mark(root, n);
      });
    });
    $$('.src tbody tr', root).forEach((tr) => tr.addEventListener('click', (e) => { if (!e.target.closest('button')) $('button', tr).click(); }));
  });
  function mark(root, b) { $$('.grp', root).forEach((g) => g.classList.toggle('on', 'h-' + g.dataset.k === b.id)); }
  $$('[data-hundred] .grp').forEach((g) => g.addEventListener('click', () => document.getElementById('h-' + g.dataset.k).click()));

  /* Private Label */
  $$('[data-brands]').forEach((root) => $$('.swatch button', root).forEach((b) => b.addEventListener('click', () => {
    $$('.swatch button', root).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    for (const [v, k] of [['--r', 'r'], ['--a', 'a'], ['--t', 't']]) root.style.setProperty(v, b.dataset[k]);
    $$('[data-for]', root).forEach((x) => { x.hidden = x.dataset.for !== b.dataset.k; });
  })));

  /* The point-of-closing calculator: arithmetic on the visitor's own inputs. */
  const calc = $('[data-calc]');
  if (calc) {
    const usd = (n, d = 0) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
    const val = (id) => Number($('#' + id).value);
    const run = () => {
      const calls = val('c-calls'), cost = val('c-cost'), close = val('c-close'), com = val('c-com');
      const spend = calls * cost, apps = calls * close / 100, more = calls / 100, gain = more * com;
      const put = (k, v) => $$(`[data-out="${k}"]`).forEach((x) => { x.textContent = v; });
      put('calls', calls.toLocaleString('en-US')); put('cost', usd(cost)); put('close', close + '%'); put('com', usd(com));
      put('gain', usd(gain)); put('more', more.toLocaleString('en-US', { maximumFractionDigits: 1 }));
      put('from', usd(spend / apps)); put('to', usd(spend / (apps + more))); put('next', (close + 1) + '%');
      put('same', usd(gain / calls, 2)); put('cheaper', cost > gain / calls ? 'to ' + usd(cost - gain / calls, 2) + ' a call' : 'to less than nothing'); put('spend', usd(spend));
      $$('input[type=range]', calc).forEach((i) => i.style.setProperty('--p', ((i.value - i.min) / (i.max - i.min)) * 100 + '%'));
    };
    calc.addEventListener('input', run); run();
  }
}
