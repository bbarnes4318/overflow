import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
export const A = '/assets/ne6/';
const sizesFile = join(here, 'img/sizes.json');
const sizes = existsSync(sizesFile) ? JSON.parse(readFileSync(sizesFile, 'utf8')) : {};
export const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
export const map = (list, fn) => list.map(fn).join('');
export const btn = (href, text, kind = 'go') => `<a class="btn ${kind}" href="${href}">${text}</a>`;
export const more = (href, text) => `<a class="more" href="${href}">${text}</a>`;
/** A real product screen. `m` is the phone version of the same screen. */
export function shot(name, alt, { m, cls = '', eager = false, caption = '', sizes: s = '(max-width:900px) 100vw, 62vw' } = {}) {
  const d = sizes[name]; if (!d) throw Error('No image ' + name);
  const small = sizes[name + '-s'] ? `${A}img/${name}-s.webp ${sizes[name + '-s'][0]}w, ` : '';
  const img = `<img src="${A}img/${name}.webp" srcset="${small}${A}img/${name}.webp ${d[0]}w" sizes="${s}" width="${d[0]}" height="${d[1]}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
  const mm = m && sizes[m];
  if (m && !mm) throw Error('No image ' + m);
  const pic = mm ? `<picture><source media="(max-width:640px)" srcset="${A}img/${m}.webp" width="${mm[0]}" height="${mm[1]}">${img}</picture>` : img;
  return `<figure class="screen ${mm ? 'has-m ' : d[0] >= 1800 ? 'wide ' : ''}${cls}">${pic}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
}
export const SAMPLE = 'NetEnroll screen with sample data';
