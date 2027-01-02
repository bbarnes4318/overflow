// Checks the built site itself: every page, link, form and retained document.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { fileFor, sitePages } from './build.mjs';
import { LEGAL, MOVED, PRODUCTS, SERVICES, SITE, SOLUTIONS } from './site/facts.mjs';
const { DEMO_OPTIONS } = createRequire(import.meta.url)('../messaging/demo.js');

const here = dirname(fileURLToPath(import.meta.url)), root = dirname(here), dist = join(here, 'dist-release');
const read = (f) => readFileSync(join(dist, f), 'utf8'), source = (f) => readFileSync(join(root, f), 'utf8');
const exists = (f) => existsSync(join(dist, f)) && statSync(join(dist, f)).isFile();
const walk = (d, p = '') => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(join(d, e.name), p + e.name + '/') : [p + e.name]);

const retained = ['aca-agent-recruiting.html', 'a2p-registration.html', 'licensing-value.html', 'terms.html', 'privacy.html', 'tcpa-compliance.html'];
for (const f of ['index.html', 'demo.html', 'insurance-calls.html', ...retained, 'agency-planner/index.html', 'cpa-model.html', 'licensing-fees.json', 'site.js', 'site.css', 'legal.css', 'robots.txt', 'sitemap.xml', 'favicon.svg', 'assets/site.css', 'assets/site.js', 'assets/chrome.css', 'assets/chrome.js', 'assets/demo.js', 'assets/inter-tight.woff2', 'assets/og.jpg', 'assets/media/handshake.mp3', 'assets/media/morgan-coaching.mp4', 'assets/media/netenroll-film.mp4']) assert.ok(exists(f), 'missing ' + f);

const titles = new Set(), descriptions = new Set();
for (const { file, path } of sitePages) {
  const html = read(file), say = (m) => file + ': ' + m;
  for (const x of [...PRODUCTS, ...SOLUTIONS, ...SERVICES, ...LEGAL, { href: SITE.signIn }, { href: SITE.create }, { href: SITE.phoneHref }, { href: '/demo' }, { href: '/platform/' }]) assert.ok(html.includes(`href="${x.href}"`), say('no link to ' + x.href));
  for (const tag of ['h1', 'main', 'title']) assert.equal((html.match(new RegExp(`<${tag}[ >]`, 'g')) || []).length, 1, say(tag));
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(ids.length, new Set(ids).size, say('repeated id'));
  for (const [, id] of html.matchAll(/aria-(?:controls|labelledby|describedby)="([^"]+)"/g)) assert.ok(ids.includes(id), say('aria points at nothing: ' + id));
  for (const [img] of html.matchAll(/<img\b[^>]*>/g)) assert.match(img, / alt="[^"]/, say('image without alt'));
  const title = html.match(/<title>([^<]+)/)[1], desc = html.match(/name="description" content="([^"]+)"/)[1];
  assert.ok(!titles.has(title) && !descriptions.has(desc), say('repeated title or description')); titles.add(title); descriptions.add(desc);
  assert.ok(html.includes(`rel="canonical" href="${SITE.url}${path}"`), say('canonical'));
  JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.ok(!/hoppwhistle|dograh|guaranteed results|SOC ?2|HIPAA|\bbooked\b/i.test(html), say('internal name or claim we cannot support'));
}
// The demo form and the messaging app must agree on every choice.
const demo = read('demo.html');
assert.match(demo, /<form id="demo-form" action="\/api\/demo-request"/);
for (const [name, options] of Object.entries(DEMO_OPTIONS)) assert.deepEqual([...demo.matchAll(new RegExp(`name="${name}"[^>]*value="([^"]+)"`, 'g'))].map((m) => m[1]), options, 'demo choices: ' + name);
for (const name of ['name', 'agency', 'email', 'phone', 'notes', 'website']) assert.ok(demo.includes(`name="${name}"`), 'demo field ' + name);

// Legal text, the two service forms and every retained script ship unchanged.
const part = (s, re) => s.match(re)[0], scripts = (s) => [...s.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/g)].map((m) => m[0]);
for (const n of ['terms', 'privacy', 'tcpa-compliance']) assert.equal(part(read(n + '.html'), /<main\b[\s\S]*?<\/main>/), part(source('legal/' + n + '.html'), /<main\b[\s\S]*?<\/main>/), n + ' text changed');
for (const [n, api] of [['aca-agent-recruiting', 'recruiting-inquiry'], ['a2p-registration', 'a2p-registration']]) {
  const now = read(n + '.html'), was = source(n + '.html');
  assert.equal(part(now, /<form\b[\s\S]*?<\/form>/), part(was, /<form\b[\s\S]*?<\/form>/), n + ' form changed');
  assert.ok(now.includes(`action="/api/${api}"`));
  assert.deepEqual(scripts(now).filter((s) => !s.includes('/assets/chrome.js')), scripts(was), n + ' scripts changed');
}
for (const [f, src] of [['site.js', 'site.js'], ['licensing-fees.json', 'src/data/licensing-fees.json'], ['cpa-model.html', 'protected/cpa-model.html']]) assert.equal(read(f), source(src), f + ' changed');
for (const f of walk(dist)) assert.ok(!/(^|\/)\.env|\.map$|cpa-model\.src|server\.js$|sh$/.test(f), 'must not be published: ' + f);

// Every address the older sites used still works, and every link lands.
for (const [from, to] of Object.entries(MOVED)) assert.ok(read(fileFor(from)).includes(`url=${to}"`), from + ' does not forward');
let links = 0;
const find = (p) => p === '/' ? 'index.html' : [p.slice(1), p.slice(1) + '.html', p.slice(1).replace(/\/$/, '') + '/index.html'].find(exists);
for (const file of [...sitePages.map((p) => p.file), ...retained, ...Object.keys(MOVED).map(fileFor), 'agency-planner/index.html']) {
  const html = read(file);
  for (const [, raw] of html.matchAll(/(?:href|src|poster)="([^"]+)"/g)) {
    const url = raw.startsWith(SITE.url + '/') ? raw.slice(SITE.url.length) : raw;
    if (url.startsWith('#')) { if (url.length > 1) assert.ok(html.includes(`id="${url.slice(1)}"`), `${file}: ${raw}`); continue; }
    if (!url.startsWith('/') || url.startsWith('//') || url.includes('${') || url.startsWith('/api/')) continue;
    const [path, hash] = url.split('#'), to = find(path.split('?')[0]);
    assert.ok(to, `${file}: nothing at ${raw}`);
    if (hash && !(LEGAL.some((l) => fileFor(l.href) === file) && path === '/')) assert.ok(read(to).includes(`id="${hash}"`), `${file}: no such section ${raw}`);
    links++;
  }
}
for (const [, loc] of read('sitemap.xml').matchAll(/<loc>https:\/\/netenroll\.com([^<]+)</g)) assert.ok(find(loc), 'sitemap: ' + loc);
console.log(`Site checked: ${sitePages.length} pages, ${retained.length} retained pages, ${Object.keys(MOVED).length} forwarded addresses, ${links} links. Legal text, service forms and scripts unchanged.`);
