// Assemble the complete public site in marketing/dist-release: the new pages,
// plus the service pages, legal documents and tools, which keep their own
// content, forms and scripts and get the shared header, footer and colours.
// Nothing private (backend files, .env, source maps, gated plaintext) is copied.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSite } from './build.mjs';
import { header, footer, headLinks } from './site/layout.mjs';

const here = dirname(fileURLToPath(import.meta.url)), repo = dirname(here), out = join(here, 'dist-release');
const read = (p) => readFileSync(join(repo, p), 'utf8'), write = (p, body) => writeFileSync(join(out, p), body);
const copy = (from, to = from) => cpSync(join(repo, from), join(out, to), { recursive: true });

// The older pages' brand colours, mapped to the current ones. Only these exact
// values change; colours that mean good or bad are left alone.
const palette = {
  '0c5c43': 'a6481f', '094a36': '8a3a17', '073b2c': '0f1f2e', '052a1f': '0f1f2e', '2ed18e': 'd97343', '10b981': '0e7490', '087f5b': '0e7490', '064e3b': '0b5a70', '34d399': '4fb6d0',
  'e6f3ec': 'edf4f7', 'cbe7d8': 'd5e1e8', 'ecfdf5': 'edf4f7', 'a7f3d0': 'bfe0e8', 'd1fae5': 'd9ecf2', 'f4f6f4': 'f4f8fa', 'f5f7f6': 'f4f8fa', 'f8faf9': 'f4f8fa', 'f6f4ee': 'f4f8fa', 'eeebe2': 'e5eef2',
  '0e1512': '0f1f2e', '2b342f': '2b4257', '5a6660': '475d6e', 'e1e6e2': 'd5e1e8', 'c9d1cc': 'b9cbd7', '101411': '0f1f2e', '2e332f': '2b4257', '626a64': '475d6e', 'd8d3c6': 'd5e1e8', 'c4beae': 'b9cbd7',
  '0f1412': '0f1f2e', '171e1a': '17303f', '0a0f1a': '0f1f2e', '111827': '0f1f2e', '0b1220': '0f1f2e', '1f2937': '2b4257', '667085': '475d6e', '5b6472': '475d6e', 'e6e9ed': 'd5e1e8', 'e4e7eb': 'd5e1e8', 'cbd1d8': 'b9cbd7',
  'c5ddd1': 'b9cbd7', '6f9c87': '8ba1b1', '24302a': '17303f',
};
const recolor = (s) => s.replace(/#([0-9a-f]{6})(?![0-9a-f])/gi, (m, k) => palette[k.toLowerCase()] ? '#' + palette[k.toLowerCase()] : m).replace(/16 185 129/g, '14 116 144');

// The old homepage's sections are gone; these are where their links now lead.
const oldHash = { pricing: '/insurance-calls#pricing', faq: '/insurance-calls#faq', 'how-it-works': '/insurance-calls#how-it-works' };
function dress(html, { legal = false, tool = false } = {}) {
  const main = html.match(/<main\b[\s\S]*?<\/main>/)?.[0];
  if (!main) throw Error('No <main> in a retained page');
  html = tool ? recolor(html) : html.replace(/<style\b[^>]*>[\s\S]*?<\/style>/g, recolor);
  const swap = (re, body, what) => { if (!re.test(html)) throw Error('Missing ' + what); html = html.replace(re, () => body); };
  swap(/<header\b[\s\S]*?<\/header>/, header(), 'header');
  swap(/<footer\b[\s\S]*?<\/footer>/, footer(), 'footer');
  html = html.replace(/\n<link[^>]*(?:rel="(?:icon|apple-touch-icon|preconnect)"|fontshare\.com|fonts\.googleapis\.com)[^>]*>/g, '')
    .replace('</head>', () => headLinks + '\n<link rel="stylesheet" href="/assets/retained.css">\n</head>')
    .replace('</body>', '<script src="/assets/chrome.js" defer></script>\n</body>')
    .replace(/https:\/\/netenroll\.com\/og-[a-z-]+\.png/g, 'https://netenroll.com/assets/og.jpg');
  // Legal text is a published agreement: it ships exactly as written.
  if (legal) return html.replace(/<main\b[\s\S]*?<\/main>/, () => main);
  return html.replace(/href="\/#([a-z-]+)"/g, (m, id) => oldHash[id] ? `href="${oldHash[id]}"` : m);
}

const planner = join(repo, 'apps/agency-planner/dist');
if (!existsSync(join(planner, 'index.html'))) throw Error('Build the agency planner first: npm --prefix apps/agency-planner ci && npm --prefix apps/agency-planner run build');
rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
buildSite(out);
for (const f of ['site.js', 'robots.txt']) copy(f);
cpSync(join(here, 'site/public/favicon.svg'), join(out, 'favicon.svg'));
for (const f of ['favicon.png', 'apple-touch-icon.png']) cpSync(join(here, 'site/public', f), join(out, f));
cpSync(join(here, 'site/retained.css'), join(out, 'assets/retained.css'));
write('site.css', recolor(read('site.css'))); write('legal.css', recolor(read('legal/legal.css')));
for (const n of ['aca-agent-recruiting', 'a2p-registration', 'licensing-value']) write(n + '.html', dress(read(n + '.html'), { tool: n === 'licensing-value' }));
for (const n of ['terms', 'privacy', 'tcpa-compliance']) write(n + '.html', dress(read('legal/' + n + '.html'), { legal: true }));
copy('src/data/licensing-fees.json', 'licensing-fees.json');
copy('protected/cpa-model.html', 'cpa-model.html');
copy('apps/agency-planner/dist', 'agency-planner');
console.log('Built ' + out);
