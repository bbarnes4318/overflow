/* The demo request form. It says "we have your request" only when the server
   has stored it and answered with a reference. Anything else is a failure and
   says so, with the visitor's answers left in place. */
{
  const f = document.getElementById('demo-form');
  if (f) {
    const by = (id) => document.getElementById(id), btn = f.querySelector('button[type=submit]'), label = btn.textContent;
    const productNames = JSON.parse(by('demo-products').textContent);
    const q = new URLSearchParams(location.search), source = q.get('product');
    const product = Object.hasOwn(productNames, source) ? productNames[source] : '';
    if (product && by('product-context')) {
      const context = by('product-context');
      context.textContent = 'You asked about: ' + product;
      context.hidden = false;
      const notes = f.elements.notes;
      notes.maxLength = 2000 - ('Product inquiry: ' + product + '\n\n').length;
    }
    /* An order built on the calls page arrives ready to send. */
    if (q.get('note')) f.elements.notes.value = q.get('note').slice(0, 600);
    const requestPayload = () => {
      const payload = Object.fromEntries(new FormData(f));
      if (product && by('product-context')) payload.notes = 'Product inquiry: ' + product + '\n\n' + (payload.notes || '');
      return payload;
    };
    const ask = { agents: 'Choose how many agents you have.', calls: 'Choose where most of your calls come from.', goal: 'Choose what you’d fix first.', when: 'Choose a time to reach you.', name: 'Enter your name.', agency: 'Enter your agency’s name.', email: 'Enter an email address we can reply to.', phone: 'Enter a phone number with its area code.' };
    const bad = (k, v) => !v || (k === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) || (k === 'phone' && v.replace(/\D/g, '').length < 10);
    const show = (k, on) => { const e = by('e-' + k); e.hidden = !on; e.textContent = on ? ask[k] : ''; f.querySelectorAll(`[name="${k}"]`).forEach((x) => x.setAttribute('aria-invalid', String(on))); };
    const check = (k) => { const on = bad(k, String(new FormData(f).get(k) || '').trim()); show(k, on); return !on; };
    /* Two short steps. Without this script the form is simply one page. */
    const first = ['name', 'agency', 'email', 'phone', 'when'], next = f.querySelector('[data-next]'), back = f.querySelector('[data-back]');
    const go = (n) => { f.classList.remove('step1', 'step2'); f.classList.add('step' + n); };
    next.hidden = back.hidden = false; go(1);
    const ahead = () => { const no = first.filter((k) => !check(k)); if (no.length) return f.querySelector(`[name="${no[0]}"]`).focus(); go(2); f.querySelector('[name=agents]').focus({ preventScroll: true }); f.scrollIntoView({ block: 'nearest' }); };
    next.addEventListener('click', ahead); back.addEventListener('click', () => go(1));
    /* On input, not change: a message that clears as the field loses focus moves the
       button out from under the click that is about to land on it. */
    f.addEventListener('input', (e) => { if (ask[e.target.name] && !by('e-' + e.target.name).hidden) check(e.target.name); });
    f.addEventListener('submit', async (e) => {
      e.preventDefault(); by('f-fail').hidden = true;
      if (f.classList.contains('step1')) return ahead();
      const wrong = Object.keys(ask).filter((k) => !check(k));
      if (wrong.length) { if (first.includes(wrong[0])) go(1); f.querySelector(`[name="${wrong[0]}"]`).focus(); return; }
      btn.disabled = true; btn.textContent = 'Sending';
      const fail = (why) => { by('f-why').textContent = why; by('f-fail').hidden = false; };
      try {
        const r = await fetch(f.getAttribute('action'), { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(requestPayload()) });
        const d = await r.json().catch(() => ({}));
        if (r.ok && d.ok && d.reference) { by('f-ref').textContent = d.reference; f.hidden = true; by('f-done').hidden = false; by('f-done').focus(); f.reset(); }
        else fail(d.error || 'The server couldn’t save your request.');
      } catch { fail('We couldn’t reach the server.'); }
      btn.disabled = false; btn.textContent = label;
    });
  }
}
