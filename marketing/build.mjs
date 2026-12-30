// Builds the NetEnroll marketing site. No dependencies.
//   node marketing/build.mjs             -> marketing/dist, addresses as nginx serves them (/net-return)
//   node marketing/build.mjs --relative  -> marketing/dist-preview, plain files that open anywhere
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SITE } from './src/site.mjs';
import { page } from './src/components/layout.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const relative = process.argv.includes('--relative');
const out = join(here, relative ? 'dist-preview' : 'dist');
const LIVE_ONLY = ['/terms', '/privacy', '/tcpa-compliance'];

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'assets'), { recursive: true });
cpSync(join(here, 'public'), join(out, 'assets'), { recursive: true });
const styles = readdirSync(join(here, 'src/styles')).sort();
writeFileSync(join(out, 'assets/site.css'), styles.map((f) => readFileSync(join(here, 'src/styles', f), 'utf8')).join('\n'));
const client = readdirSync(join(here, 'src/client')).sort();
writeFileSync(join(out, 'assets/site.js'), client.map((f) => readFileSync(join(here, 'src/client', f), 'utf8')).join('\n'));

const pages = [];
for (const f of readdirSync(join(here, 'src/pages')).sort()) pages.push((await import(pathToFileURL(join(here, 'src/pages', f)))).default);

const file = (path) => (path === '/' ? 'index' : path.slice(1)) + '.html';
const toRelative = (html) => html
  .replace(/(href|src|srcset)="\/assets\//g, '$1="assets/')
  .replace(/href="(\/[a-z-]*)(#[a-z-]+)?"/g, (_, p, h = '') => `href="${LIVE_ONLY.includes(p) ? SITE.url + p : file(p)}${h}"`);
for (const p of pages) {
  const html = page(p);
  writeFileSync(join(out, file(p.path)), relative ? toRelative(html) : html);
}
const listed = pages.filter((p) => !p.noindex).map((p) => p.path).concat(LIVE_ONLY);
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map((p) => `  <url><loc>${SITE.url}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
console.log(`built ${pages.length} pages -> ${out}`);
