// Fails the build output on the mistakes that are easy to ship and hard to see.
//   node marketing/build.mjs && node marketing/check.mjs
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), dist = join(here, 'dist');
const files = readdirSync(dist).filter((f) => f.endsWith('.html'));
const html = Object.fromEntries(files.map((f) => [f, readFileSync(join(dist, f), 'utf8')]));
const LEGAL = ['/terms', '/privacy', '/tcpa-compliance'];
const words = (h) => h.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const BANNED = [/hop+whistle/i, /\bbooked\b/i, /\bdograh\b/i, /\bunlock\b/i, /supercharge/i, /\bempower/i, /revolutioni[sz]e/i, /seamless/i, /harness the/i, /\belevate\b/i, /work smarter/i, /future of insurance/i, /guaranteed results/i, /#1\b/, /best-in-class/i, /world-class/i, /\bSOC ?2\b/i, /\bHIPAA\b/i, /real-time (?:agent )?assist/i, /predictive dial/i];
const titles = new Set(), descs = new Set(); let links = 0;
for (const [f, h] of Object.entries(html)) {
  for (const b of BANNED) assert.ok(!b.test(words(h)), `${f}: contains ${b}`);
  assert.equal((h.match(/<h1[ >]/g) || []).length, 1, `${f}: needs exactly one h1`);
  assert.equal((h.match(/<main[ >]/g) || []).length, 1, `${f}: needs one main`);
  const t = h.match(/<title>([^<]{15,70})<\/title>/); assert.ok(t, `${f}: title missing or over 70 characters`); assert.ok(!titles.has(t[1]), `${f}: title repeats`); titles.add(t[1]);
  const d = h.match(/<meta name="description" content="([^"]{80,220})"/); assert.ok(d, `${f}: description missing or wrong length`); assert.ok(!descs.has(d[1])); descs.add(d[1]);
  for (const re of [/rel="canonical" href="https:\/\/netenroll\.com\//, /property="og:image"/, /application\/ld\+json/]) assert.match(h, re, `${f}: missing ${re}`);
  for (const [, j] of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(j);
  const ids = [...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]); assert.equal(new Set(ids).size, ids.length, `${f}: repeated id ${ids.find((x, i) => ids.indexOf(x) !== i)}`);
  for (const [, k] of h.matchAll(/aria-(?:controls|labelledby|describedby)="([^"]+)"/g)) assert.ok(ids.includes(k), `${f}: points to missing id ${k}`);
  for (const [, href] of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https:|tel:|mailto:)/.test(href)) continue; links++;
    const [p, hash] = href.split('#');
    if (p.startsWith('/assets/')) { assert.ok(existsSync(join(dist, p)), `${f}: missing ${p}`); continue; }
    if (LEGAL.includes(p)) { assert.ok(existsSync(join(here, '../legal', p + '.html'))); continue; }
    const target = p === '' ? f : p === '/' ? 'index.html' : p.slice(1) + '.html';
    assert.ok(html[target], `${f}: broken link ${href}`);
    if (hash) assert.ok(html[target].includes(`id="${hash}"`), `${f}: no #${hash} in ${target}`);
  }
}
console.log(`ok: ${files.length} pages, ${links} internal links and assets, no banned words, ids and structured data valid`);
