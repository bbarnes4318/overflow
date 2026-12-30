'use strict';
/* ------------------------------------------------------------------
 * Demo requests: the form on netenroll.com/demo.
 *
 * Same shape as the recruiting inquiry in server.js: anonymous, reached
 * through nginx on the marketing vhost, and stored before the email is
 * attempted, so a mail outage never loses one. The page reads its choices
 * from DEMO_OPTIONS at build time, so the form and this file cannot differ.
 *
 * It never says a demo is scheduled. It returns a reference for the stored
 * request and a person arranges the time.
 * ------------------------------------------------------------------ */
const DEMO_OPTIONS = {
  agents: ['Just me', '2 to 10', '11 to 50', 'More than 50'],
  calls: ['TV or radio', 'Live transfers', 'Leads we dial', 'A mix', 'We sell calls'],
  goal: ['Closing rate', 'Cost per application', 'Missed calls and follow-up', 'Commission tracking', 'Too many systems', 'Running several agencies'],
  when: ['Mornings', 'Afternoons', 'Evenings', 'Any time'],
};
const REQUIRED = ['agents', 'calls', 'goal', 'when', 'name', 'agency', 'email', 'phone'];
const LIMITS = { agents: 40, calls: 40, goal: 60, when: 40, name: 200, agency: 200, email: 254, phone: 40, notes: 2000 };
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_IP = 5;

function validate(body) {
  const row = {};
  for (const [key, max] of Object.entries(LIMITS)) row[key] = typeof body[key] === 'string' ? body[key].trim().slice(0, max) : '';
  for (const key of REQUIRED) if (!row[key]) return { ok: false, error: `${key} is required` };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email)) return { ok: false, error: 'A valid email address is required' };
  if (row.phone.replace(/\D/g, '').length < 10) return { ok: false, error: 'A valid phone number is required' };
  for (const [key, allowed] of Object.entries(DEMO_OPTIONS)) if (!allowed.includes(row[key])) return { ok: false, error: `${key} is not one of the offered choices` };
  row.notes = row.notes || null;
  return { ok: true, row };
}

const reference = (id) => 'NE-' + String(1000 + Number(id));

/** Adds POST /api/demo-request. `deps` keeps this file free of server.js. */
function register(app, { db, mail, clientIp, fail }) {
  const times = new Map();
  app.post('/api/demo-request', (req, res) => {
    const ip = clientIp(req), now = Date.now(), body = req.body || {};
    const recent = (times.get(ip) || []).filter((t) => now - t < WINDOW_MS);
    if (recent.length >= MAX_PER_IP) return res.status(429).json({ error: 'Too many requests from this connection. Please call 904-512-8487.' });
    // A field no person can see. Refused, not silently accepted: a browser that
    // fills it for a real visitor must not be told the request was saved.
    if (typeof body.website === 'string' && body.website.trim()) return res.status(400).json({ error: 'This request looked automated. Please call 904-512-8487.' });
    const checked = validate(body);
    if (!checked.ok) return res.status(400).json({ error: checked.error });
    let id;
    try { id = db.insertDemoRequest({ ...checked.row, client_ip: ip }); }
    catch (err) { return fail(res, 500, 'The request could not be saved', err); }
    times.set(ip, [...recent, now]);
    res.json({ ok: true, reference: reference(id) });

    const to = process.env.DEMO_REQUEST_EMAIL || process.env.RECRUITING_INQUIRY_EMAIL;
    if (!to) { console.warn(`[demo] ${reference(id)} stored; DEMO_REQUEST_EMAIL is not set so no email was sent`); return; }
    const r = checked.row;
    const text = [`Agency: ${r.agency}`, `Name: ${r.name}`, `Email: ${r.email}`, `Phone: ${r.phone}`, `Agents: ${r.agents}`, `Calls from: ${r.calls}`, `Fix first: ${r.goal}`, `Reach them: ${r.when}`, '', r.notes || '(no notes)', '', `Reference ${reference(id)}`].join('\n');
    mail.sendMail({ to, subject: `Demo request from ${r.agency}`, text })
      .then(() => console.log(`[demo] ${reference(id)} emailed`))
      .catch((err) => console.error(`[demo] ${reference(id)} stored but the email failed:`, err.message));
  });
}

module.exports = { DEMO_OPTIONS, validate, reference, register };
