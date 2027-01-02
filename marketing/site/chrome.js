// The header menu. Used on every page, including service and legal pages.
{
  const header = document.querySelector('[data-nx-header]');
  if (header) {
    const burger = header.querySelector('.nx-burger'), tops = [...header.querySelectorAll('.nx-has>button')];
    const wide = matchMedia('(min-width:1121px)');
    const close = (but) => tops.forEach((b) => b !== but && b.setAttribute('aria-expanded', 'false'));
    tops.forEach((b) => {
      b.addEventListener('click', () => { const on = b.getAttribute('aria-expanded') !== 'true'; close(b); b.setAttribute('aria-expanded', String(on)); });
      b.parentElement.addEventListener('focusout', (e) => { if (wide.matches && e.relatedTarget && !b.parentElement.contains(e.relatedTarget)) b.setAttribute('aria-expanded', 'false'); });
    });
    const shut = () => { close(); burger.setAttribute('aria-expanded', 'false'); document.documentElement.style.overflow = ''; };
    burger.addEventListener('click', () => { const on = burger.getAttribute('aria-expanded') !== 'true'; burger.setAttribute('aria-expanded', String(on)); document.documentElement.style.overflow = on ? 'hidden' : ''; if (!on) close(); });
    document.addEventListener('click', (e) => { if (!header.contains(e.target)) close(); });
    header.addEventListener('click', (e) => { if (e.target.closest('a')) shut(); });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const open = tops.find((b) => b.getAttribute('aria-expanded') === 'true');
      if (open) { close(); open.focus(); } else if (burger.getAttribute('aria-expanded') === 'true') { shut(); burger.focus(); }
    });
    wide.addEventListener('change', shut);
    const stuck = () => header.classList.toggle('is-stuck', scrollY > 8);
    addEventListener('scroll', stuck, { passive: true }); stuck();
  }
}
