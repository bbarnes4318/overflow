// Assemble a complete public-site release from V2 and the existing live routes.
// The original root sources remain intact for audit/rollback. No backend files,
// .env, source maps or private plaintext are copied into the web root.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { buildEnterprise } from './build-enterprise.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const repo = dirname(here);
const out = join(here, 'dist-release');
const read = (path) => readFileSync(join(repo, path), 'utf8');
const write = (path, body) => writeFileSync(join(out, path), body);
const copy = (source, target = source) => cpSync(join(repo, source), join(out, target), { recursive: true });

// Exact existing brand colors, not application data or arbitrary color
// replacement. Positive/negative status colors outside this palette are kept.
const palette = {
  '0c5c43':'5b2e8c','094a36':'47216f','073b2c':'281a35','052a1f':'1b1024',
  '2ed18e':'e2bc74','10b981':'8c6bb5','087f5b':'5b2e8c','064e3b':'47216f','34d399':'d3a552',
  'e6f3ec':'f3edf9','cbe7d8':'d9cbe7','ecfdf5':'f3edf9','a7f3d0':'d9cbe7','d1fae5':'e8d9f4',
  'f4f6f4':'f7f2ef','f5f7f6':'f7f2ef','f8faf9':'f7f2ef','f6f4ee':'f7f2ef','eeebe2':'eee7e2',
  '0e1512':'1a141f','2b342f':'443b4c','5a6660':'6a6172','e1e6e2':'e7e0e8','c9d1cc':'cfc5d3',
  '101411':'1a141f','2e332f':'443b4c','626a64':'6a6172','d8d3c6':'e7e0e8','c4beae':'cfc5d3',
  '0f1412':'1b1024','171e1a':'281a35','0a0f1a':'1b1024','111827':'1a141f','0b1220':'1a141f',
  '1f2937':'443b4c','667085':'6a6172','5b6472':'6a6172','e6e9ed':'e7e0e8','e4e7eb':'e7e0e8',
  'cbd1d8':'cfc5d3','c5ddd1':'cfc4d9','6f9c87':'b8a5c9','24302a':'281a35',
};
const recolor = (s) => s.replace(/#([0-9a-f]{6})(?![0-9a-f])/gi, (m, k) => palette[k.toLowerCase()] ? '#' + palette[k.toLowerCase()] : m)
  .replace(/16 185 129/g, '140 107 181');

const logo = (s, light = false) => s.replace(/(<img\b[^>]*\bsrc=")\/(?:net-?enroll-logo(?:-tagline|-dark|-dark-mode)?)\.png"([^>]*>)/gi,
  (_, prefix, suffix) => prefix + '/assets/netenroll-logo' + (light ? '-light' : '') + '.svg"' + suffix.replace(/\bwidth="\d+"/g, 'width="235"').replace(/\bheight="\d+"/g, 'height="50"').replace(/alt="NetEnroll[^"]*"/g, 'alt="NetEnroll"'));
const oldHashes = ['how-it-works','difference','why','in-writing','economics','agencies','faq','final'];
const redirectOldLinks = (html) => html.replace(/href="\/#([a-z-]+)"/g, (m, id) => oldHashes.includes(id) ? 'href="/insurance-calls#' + id + '"' : m);
function brand(html, { calls = false, legal = false, tool = false } = {}) {
  // Keep all legal body text byte-for-byte (including any body links).
  const main = legal ? html.match(/<main\b[\s\S]*?<\/main>/)?.[0] : null;
  if (legal && !main) throw new Error('Legal main not found');
  html = html.replace(/<style\b[^>]*>[\s\S]*?<\/style>/g, recolor);
  // The state tool has a visual-only Tailwind theme plus JSX swatch literals.
  if (tool) html = recolor(html);
  html = logo(html);
  html = html.replace(/<footer\b[\s\S]*?<\/footer>/g, footer => footer.replace(/\/assets\/netenroll-logo\.svg/g, '/assets/netenroll-logo-light.svg'));
  html = redirectOldLinks(html);
  html = html.replace(/<a href="\/">Insurance calls<\/a>/g, '<a href="/#pricing">Insurance calls</a>');
  html = html.replace(/<\/head>/, '<link rel="stylesheet" href="/assets/retained-brand.css">\n</head>');
  // Preserve old icon filenames as compatibility assets; switch the HTML
  // to the V2 icon so there is no mixed branding in the tab.
  html = html.replace(/<link rel="icon" href="\/favicon\.svg" type="image\/svg\+xml">/g, '<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">')
    .replace(/\n<link rel="icon" href="\/favicon\.png"[^>]*>/g, '')
    .replace(/\n<link rel="apple-touch-icon" href="\/apple-touch-icon\.png">/g, '');
  if (calls) {
    // The old homepage becomes a live service detail route, not a second
    // canonical homepage. Original program descriptions/prices stay intact.
    html = html.replace(/<link rel="canonical" href="https:\/\/netenroll\.com\/?">/, '<link rel="canonical" href="https://netenroll.com/insurance-calls">')
      .replace(/<meta property="og:url" content="https:\/\/netenroll\.com\/?">/, '<meta property="og:url" content="https://netenroll.com/insurance-calls">')
      .replace(/<a href="\/#pricing">Insurance calls<\/a>/, '<a href="#pricing">Insurance calls</a>');
  }
  if (legal) html = html.replace(/<main\b[\s\S]*?<\/main>/, () => main);
  return html;
}

execFileSync(process.execPath, [join(here, 'build.mjs')], { stdio: 'inherit' });
execFileSync(process.execPath, [join(here, 'check.mjs')], { stdio: 'inherit' });
const planner = join(repo, 'apps/agency-planner/dist');
if (!existsSync(join(planner, 'index.html'))) throw new Error('Build the agency planner first: npm --prefix apps/agency-planner ci && npm --prefix apps/agency-planner run build');
rmSync(out, { recursive:true, force:true });
mkdirSync(out, { recursive:true });
copy('marketing/dist', '.');
for (const file of ['site.js','favicon.svg','favicon.png','apple-touch-icon.png','og-home.png','og-final-expense.png','og-recruiting.png','netenroll-logo.png','netenroll-logo-dark.png','netenroll-logo-tagline.png','net-enroll-logo.png','net-enroll-logo-dark-mode.png']) copy(file);
write('site.css', recolor(read('site.css')));
write('legal.css', recolor(read('legal/legal.css')));
write('insurance-calls.html', brand(read('index.html'), { calls:true }));
for (const name of ['aca-agent-recruiting','a2p-registration','licensing-value']) write(name + '.html', brand(read(name + '.html'), {tool: name === 'licensing-value'}));
for (const name of ['terms','privacy','tcpa-compliance']) write(name + '.html', brand(read('legal/' + name + '.html'), {legal:true}));
copy('src/data/licensing-fees.json', 'licensing-fees.json');
copy('apps/agency-planner/dist', 'agency-planner');
copy('protected/cpa-model.html', 'cpa-model.html');
buildEnterprise(out); // Restore approved enterprise release after legacy generation.
console.log('Complete public release: ' + out);

