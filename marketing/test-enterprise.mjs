// Pages, links and the release path, against a local copy of the web root.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { buildEnterprise } from './build-enterprise.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'site-')));
const built = path.join(tmp, 'built'); buildEnterprise(built);
const files = (d, p = '') => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? files(path.join(d, e.name), p + e.name + '/') : [p + e.name]);
const pages = files(built).filter((f) => f.endsWith('.html'));
const urlOf = (f) => f === 'demo.html' ? '/demo' : '/' + f.replace('index.html', '');
const service = ['/insurance-calls', '/aca-agent-recruiting', '/licensing-value', '/agency-planner', '/a2p-registration', '/terms', '/privacy', '/tcpa-compliance'];

test('every page has one h1, a title, a description and working links', () => {
  const ids = Object.fromEntries(pages.map((f) => [urlOf(f), new Set([...fs.readFileSync(path.join(built, f), 'utf8').matchAll(/ id="([^"]+)"/g)].map((m) => m[1]))]));
  for (const f of pages) {
    const html = fs.readFileSync(path.join(built, f), 'utf8'), url = urlOf(f);
    assert.equal(html.match(/<h1/g).length, 1, f); assert.match(html, /<meta name="description" content="[^"]{60,}"/, f);
    const all = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]); assert.equal(all.length, new Set(all).size, f + ' repeats an id');
    for (const [, href] of html.matchAll(/href="([#/][^"]*)"/g)) {
      if (href.startsWith('/assets/')) { assert.ok(fs.existsSync(path.join(built, href.split('?')[0])), href); continue; }
      const [p, hash] = href.split('#'), to = p || url;
      if (service.includes(to)) continue;
      assert.ok(ids[to], `${f} links to ${href}`); if (hash) assert.ok(ids[to].has(hash), `${f} links to ${href}`);
    }
  }
});

test('words the owner has ruled out stay out', () => {
  for (const f of pages) assert.doesNotMatch(fs.readFileSync(path.join(built, f), 'utf8').replace(/<[^>]+>/g, ' '), /\bbooked\b|\bdesk\b|only takes a few minutes|undefined|\[object/i, f);
});

const web = path.join(tmp, 'web'), known = path.join(tmp, 'known'), backups = path.join(tmp, 'backups');
let broken = '';
const server = http.createServer((q, r) => {
  const p = new URL(q.url, 'http://x').pathname;
  if (p === '/api/demo-request') { r.statusCode = 400; return r.end('{"error":"agents is required"}'); }
  if (service.includes(p.replace(/\/$/, ''))) return r.end('service ' + p);
  const f = [p, p + '.html', p + 'index.html'].map((x) => path.join(web, x)).find((x) => fs.existsSync(x) && fs.statSync(x).isFile());
  if (!f) { r.statusCode = 404; return r.end(); }
  r.end(p === broken ? 'broken' : fs.readFileSync(f));
});
const publish = () => new Promise((ok) => { const c = spawn(process.execPath, [path.join(here, '../deploy/publish-enterprise.mjs'), built, web, backups, known], { env: { ...process.env, SITE_TEST_ORIGIN: `http://127.0.0.1:${server.address().port}` } }); let out = ''; c.stdout.on('data', (d) => out += d); c.stderr.on('data', (d) => out += d); c.on('close', (code) => ok({ code, out })); });
const reset = () => { for (const d of [web, known]) { fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(path.join(d, 'assets/enterprise'), { recursive: true }); for (const f of ['index.html', 'demo.html', 'sitemap.xml', 'assets/enterprise/styles.css']) fs.writeFileSync(path.join(d, f), 'old ' + f); } fs.writeFileSync(path.join(web, 'other.html'), 'not ours'); };

test('release: publishes, repeats safely, rolls back, and refuses unknown files', async () => {
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  try {
    reset(); let r = await publish(); assert.equal(r.code, 0, r.out);
    for (const f of files(built)) assert.ok(fs.readFileSync(path.join(web, f)).equals(fs.readFileSync(path.join(built, f))), f);
    assert.equal(fs.readFileSync(path.join(web, 'other.html'), 'utf8'), 'not ours');
    r = await publish(); assert.equal(r.code, 0); assert.match(r.out, /no changes/);
    reset(); broken = '/platform/'; r = await publish(); broken = ''; assert.notEqual(r.code, 0);
    assert.equal(fs.readFileSync(path.join(web, 'index.html'), 'utf8'), 'old index.html'); assert.ok(!fs.existsSync(path.join(web, 'platform/index.html')));
    reset(); fs.writeFileSync(path.join(web, 'index.html'), 'edited by someone'); r = await publish(); assert.notEqual(r.code, 0);
    assert.equal(fs.readFileSync(path.join(web, 'index.html'), 'utf8'), 'edited by someone');
  } finally { server.close(); fs.rmSync(tmp, { recursive: true, force: true }); }
});
