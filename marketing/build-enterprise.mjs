// The public marketing site. Existing service pages, forms, tools and legal
// documents are assembled by build-release.mjs and are not touched here.
import { cpSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import home from './site/pages/home.mjs';
import products from './site/pages/products.mjs';
import other from './site/pages/other.mjs';
import { render } from './site/layout.mjs';
import { RETAINED } from './src/site.mjs';
const here = dirname(fileURLToPath(import.meta.url));
export const pages = [home, ...products, ...other];
const file = (p) => (p === '/' ? 'index.html' : p.endsWith('/') ? p.slice(1) + 'index.html' : p.slice(1) + '.html');
export const enterprisePages = pages.map((p) => file(p.path));
export function buildEnterprise(out) {
  const assets = join(out, 'assets/ne6'), site = join(here, 'site');
  mkdirSync(assets, { recursive: true });
  for (const name of ['site.css', 'site.js', 'fonts', 'og']) cpSync(join(site, name), join(assets, name), { recursive: true });
  mkdirSync(join(assets, 'img'), { recursive: true });
  const html = pages.map(render), used = html.join('');
  // Only pictures a page asks for are published.
  for (const name of readdirSync(join(site, 'img'))) if (name.endsWith('.webp') && used.includes('/img/' + name)) cpSync(join(site, 'img', name), join(assets, 'img', name));
  cpSync(join(here, 'src/client/zdemo.js'), join(assets, 'demo.js'));
  pages.forEach((p, i) => { const dest = join(out, file(p.path)); mkdirSync(dirname(dest), { recursive: true }); writeFileSync(dest, html[i]); });
  writeFileSync(join(out, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + [...new Set([...pages.map((p) => p.path), ...RETAINED])].map((p) => '  <url><loc>https://netenroll.com' + p + '</loc></url>').join('\n') + '\n</urlset>\n');
  console.log('Marketing site: ' + pages.length + ' pages; existing demo request contract and service routes retained.');
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) throw Error('Pass a staged output directory');
  buildEnterprise(resolve(process.argv[2]));
}
