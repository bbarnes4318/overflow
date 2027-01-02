// Writes the site's own pages and their assets. build-release.mjs adds the
// service pages, legal documents and tools around them.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages, sheets } from './site/pages.mjs';
import base from './site/site.css.mjs';
import { page } from './site/layout.mjs';
import { MOVED, SERVICES, LEGAL, SITE } from './site/facts.mjs';

const here = join(dirname(fileURLToPath(import.meta.url)), 'site');
export const fileFor = (p) => p === '/' ? 'index.html' : p.endsWith('/') ? p.slice(1) + 'index.html' : p.slice(1) + '.html';
export const sitePages = pages.map((p) => ({ file: fileFor(p.path), path: p.path }));
const tight = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').trim() + '\n';
export function buildSite(out) {
  const put = (file, body) => { const to = join(out, file); mkdirSync(dirname(to), { recursive: true }); writeFileSync(to, body); };
  cpSync(join(here, 'public'), join(out, 'assets'), { recursive: true });
  cpSync(join(here, 'media'), join(out, 'assets/media'), { recursive: true, filter: (s) => !s.endsWith('carriers') });
  cpSync(join(here, 'media/carriers'), join(out, 'assets/carriers'), { recursive: true });
  for (const f of ['chrome.css', 'chrome.js', 'site.js']) cpSync(join(here, f), join(out, 'assets', f));
  put('assets/site.css', tight(base));
  for (const [name, css] of Object.entries(sheets)) put(`assets/${name}.css`, tight(css));
  for (const name of new Set(pages.map((p) => p.js).filter(Boolean))) cpSync(join(here, 'p', name + '.js'), join(out, 'assets', name + '.js'));
  for (const p of pages) put(fileFor(p.path), page(p));
  for (const [from, to] of Object.entries(MOVED)) put(fileFor(from), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>This page has moved | NetEnroll</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE.url}${to.split('#')[0]}"><meta http-equiv="refresh" content="0;url=${to}"></head><body><p>This page has moved. <a href="${to}">Go to the new page</a>.</p></body></html>
`);
  const map = [...pages.map((p) => p.path), ...SERVICES.map((s) => s.href), ...LEGAL.map((l) => l.href)];
  put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${map.map((p) => `  <url><loc>${SITE.url}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
}
