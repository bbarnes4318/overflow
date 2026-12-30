'use strict';
// POST /api/demo-request: the form on netenroll.com/demo. Boots the real server.
const test = require('node:test');
const assert = require('node:assert/strict');
const Database = require('better-sqlite3');
const { startServer } = require('../helpers/testserver');

const good = { agents: '11 to 50', calls: 'Live transfers', goal: 'Closing rate', when: 'Mornings', name: 'Test Owner', agency: 'Example Agency', email: 'owner@example.com', phone: '(904) 555-0142', notes: 'Two managers' };
const post = (s, body) => fetch(`${s.base || s.baseUrl || s.url || `http://127.0.0.1:${s.port}`}/api/demo-request`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

test('a demo request is stored without signing in, and never described as scheduled', async (t) => {
  const s = await startServer({ label: 'demo' });
  t.after(() => s.stop());
  const r = await post(s, good);
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.ok, true);
  assert.match(d.reference, /^NE-\d{4,}$/);
  assert.equal(Object.keys(d).sort().join(), 'ok,reference');
  const db = new Database(s.dbFile, { readonly: true });
  const row = db.prepare('SELECT * FROM demo_requests').get(); db.close();
  assert.equal(row.agency, 'Example Agency');
  assert.equal(row.reach_when, 'Mornings');
  assert.equal(row.goal, 'Closing rate');
});

test('missing, malformed, unoffered and automated requests are refused and store nothing', async (t) => {
  const s = await startServer({ label: 'demo-bad' });
  t.after(() => s.stop());
  for (const bad of [{ ...good, agency: ' ' }, { ...good, email: 'nope' }, { ...good, phone: '12' }, { ...good, goal: 'Free money' }, { ...good, website: 'http://spam.example' }]) {
    const r = await post(s, bad);
    assert.equal(r.status, 400);
    assert.ok((await r.json()).error);
  }
  const db = new Database(s.dbFile, { readonly: true });
  assert.equal(db.prepare('SELECT COUNT(*) n FROM demo_requests').get().n, 0); db.close();
});

test('the sixth request in an hour from one connection is turned away with a phone number', async (t) => {
  const s = await startServer({ label: 'demo-rate' });
  t.after(() => s.stop());
  for (let i = 0; i < 5; i++) assert.equal((await post(s, good)).status, 200);
  const r = await post(s, good);
  assert.equal(r.status, 429);
  assert.match((await r.json()).error, /904-512-8487/);
});
