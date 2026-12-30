// Build the public marketing site: seven pages plus their own assets.
//   node marketing/build-enterprise.mjs <empty output directory>
// Words and layout: enterprise/source/site.mjs. Product pictures: panels.mjs.
// The service pages (/insurance-calls, /aca-agent-recruiting, legal, tools)
// are separate files on the server and are not built or touched here.
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from './enterprise/source/site.mjs';
const here = dirname(fileURLToPath(import.meta.url)), source = join(here, 'enterprise');
const { DEMO_OPTIONS } = createRequire(import.meta.url)('../messaging/demo.js');
const urls = ['/', '/platform/', '/performance/', '/solutions/agencies/', '/solutions/call-centers/', '/solutions/networks/', '/demo', '/insurance-calls', '/aca-agent-recruiting', '/licensing-value', '/agency-planner/', '/a2p-registration', '/terms', '/privacy', '/tcpa-compliance'];
export function buildEnterprise(out) {
  const assets = join(out, 'assets/enterprise');
  mkdirSync(assets, { recursive: true });
  for (const f of ['favicon.png', 'morgan.webp', 'SchibstedGrotesk.woff2', 'SchibstedGrotesk-LICENSE.txt']) cpSync(join(source, 'assets', f), join(assets, f));
  // A changed stylesheet or script gets a new address, so no visitor sees new
  // words in an old layout.
  const version = {};
  for (const f of ['styles.css', 'script.js']) {
    const body = readFileSync(join(source, f)); writeFileSync(join(assets, f), body);
    version[f] = f + '?v=' + createHash('sha256').update(body).digest('hex').slice(0, 10);
  }
  const list = pages(DEMO_OPTIONS);
  for (const [file, html] of list) {
    const dest = join(out, file); mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, html.replace('/styles.css"', '/' + version['styles.css'] + '"').replace('/script.js"', '/' + version['script.js'] + '"'));
  }
  writeFileSync(join(out, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map((p) => '  <url><loc>https://netenroll.com' + p + '</loc></url>').join('\n') + '\n</urlset>\n');
  console.log(`Built ${list.length} pages -> ${out}`);
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) throw Error('Pass a staged output directory');
  buildEnterprise(resolve(process.argv[2]));
}
