'use strict';
{
  const nav = document.getElementById('nav'), burger = document.querySelector('.burger');
  const triggers = [...nav.querySelectorAll('button[aria-controls]')];
  const panelOf = (b) => document.getElementById(b.getAttribute('aria-controls'));
  const closeAll = (keep) => { for (const b of triggers) if (b !== keep) { b.setAttribute('aria-expanded', 'false'); panelOf(b).hidden = true; } };
  const closeNav = () => { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); document.documentElement.style.overflow = ''; closeAll(); };
  burger.addEventListener('click', () => {
    if (burger.getAttribute('aria-expanded') === 'true') return closeNav();
    burger.setAttribute('aria-expanded', 'true'); nav.classList.add('open'); document.documentElement.style.overflow = 'hidden';
  });
  for (const b of triggers) b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') === 'true'; closeAll(b);
    b.setAttribute('aria-expanded', String(!open)); panelOf(b).hidden = open;
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.top')) closeAll(); });
  nav.addEventListener('focusout', (e) => { if (e.relatedTarget && !nav.contains(e.relatedTarget) && !nav.classList.contains('open')) closeAll(); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = triggers.find((b) => b.getAttribute('aria-expanded') === 'true');
    if (open) { closeAll(); open.focus(); } else if (nav.classList.contains('open')) { closeNav(); burger.focus(); }
  });
  matchMedia('(max-width:960px)').addEventListener('change', closeNav);

  /* Follow one call: the step pressed opens its words and its screen. */
  for (const trail of document.querySelectorAll('[data-trail]')) {
    const steps = [...trail.querySelectorAll('li > button')], screens = [...trail.querySelectorAll('.stage .screen')];
    steps.forEach((b, i) => b.addEventListener('click', () => steps.forEach((x, k) => {
      const on = k === i; x.setAttribute('aria-expanded', String(on));
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on; if (screens[k]) screens[k].hidden = !on;
    })));
  }
  /* One pressed button of a set shows one view of a set. */
  for (const set of document.querySelectorAll('[data-pick]')) {
    const buttons = [...set.querySelectorAll('button')], views = [...document.querySelectorAll(`[data-view-of="${set.dataset.pick}"]`)];
    buttons.forEach((b, i) => b.addEventListener('click', () => {
      buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); views.forEach((v, k) => { v.hidden = k !== i; });
    }));
  }
  /* The routing example: who can take a call from the state picked. */
  const router = document.querySelector('[data-router]');
  if (router) {
    const rows = [...router.querySelectorAll('tbody tr')], sum = router.querySelector('.sum');
    const names = { TN: 'Tennessee', FL: 'Florida', GA: 'Georgia', AL: 'Alabama', TX: 'Texas' };
    const pick = (state) => {
      const ring = [];
      for (const r of rows) {
        const ok = r.dataset.states.split(' ').includes(state), why = !ok ? 'Not licensed in ' + names[state] : r.dataset.busy;
        r.dataset.on = why ? 'no' : 'ring'; r.lastElementChild.textContent = why || 'Phone rings'; if (!why) ring.push(r.cells[0].textContent);
      }
      sum.textContent = ring.length ? `${ring.length} of ${rows.length} agents ring for a caller from ${names[state]}. NetEnroll skips everyone who can’t take it.` : `No agent can take a ${names[state]} call right now. NetEnroll shows you the gap, so you can fix the license, the schedule or the campaign.`;
      router.querySelectorAll('.opts-s button').forEach((b) => b.setAttribute('aria-pressed', String(b.value === state)));
    };
    router.querySelectorAll('.opts-s button').forEach((b) => b.addEventListener('click', () => pick(b.value)));
  }
}
