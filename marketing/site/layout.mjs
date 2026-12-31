import { SITE, SERVICES, LEGAL } from '../src/site.mjs';
import { groups, products, solutions, hrefOf } from './products.mjs';
import { A, esc, map, btn } from './ui.mjs';
const services = SERVICES.map((s) => ({ ...s, href: s.href === '/#pricing' ? '/insurance-calls#pricing' : s.href }));
const logo = (light) => `<img src="/assets/netenroll-logo${light ? '-light' : ''}.svg" width="235" height="50" alt="NetEnroll">`;
const cur = (path, href) => (path === href ? ' aria-current="page"' : '');
function header(path) {
  return `<a class="skip" href="#main">Skip to content</a>
<header class="top" id="top"><div class="wrap bar"><a class="brand" href="/" aria-label="NetEnroll home">${logo()}</a>
<button class="burger" type="button" aria-expanded="false" aria-controls="nav"><span class="b-open">Menu</span><span class="b-close">Close</span></button>
<nav id="nav" aria-label="Main">
 <div class="has-panel"><button type="button" class="nav-t" aria-expanded="false" aria-controls="p-platform">Platform</button>
  <div class="panel wide" id="p-platform" hidden><div class="wrap panel-in"><div class="panel-lead"><p>From the first ring to the commission check, in one system.</p><a href="/platform/"${cur(path, '/platform/')}>See the whole platform</a></div>${map(groups, (g) => `<div><h2>${g.label}</h2><ul>${map(g.products, (p) => `<li><a href="${hrefOf(p)}"${cur(path, hrefOf(p))}><b>${p.name}</b><span>${p.line}</span></a></li>`)}</ul></div>`)}</div></div></div>
 <a class="nav-t" href="/inbound-calls/"${cur(path, '/inbound-calls/')}>Inbound calls</a>
 <div class="has-panel"><button type="button" class="nav-t" aria-expanded="false" aria-controls="p-solutions">Who it’s for</button>
  <div class="panel" id="p-solutions" hidden><ul>${map(solutions, (s) => `<li><a href="/solutions/${s.slug}/"${cur(path, `/solutions/${s.slug}/`)}><b>${s.name}</b><span>${s.line}</span></a></li>`)}</ul></div></div>
 <div class="has-panel"><button type="button" class="nav-t" aria-expanded="false" aria-controls="p-tools">Tools</button>
  <div class="panel" id="p-tools" hidden><ul>${map(services.filter((s) => !s.href.startsWith('/insurance-calls')), (s) => `<li><a href="${s.href}"><b>${s.name}</b><span>${s.does}</span></a></li>`)}</ul></div></div>
 <span class="gap"></span>
 <a class="nav-t quiet" href="${SITE.signIn}">Sign in</a>${btn('/demo', 'Request a demo')}
</nav></div></header>`;
}
const col = (title, items) => `<div><h2>${title}</h2><ul>${map(items, ([href, text]) => `<li><a href="${href}">${esc(text)}</a></li>`)}</ul></div>`;
function footer() {
  return `<footer class="foot"><div class="wrap"><div class="foot-grid"><div class="foot-brand"><a href="/" aria-label="NetEnroll home">${logo(true)}</a><p>The operating platform for insurance agencies.</p><p><a class="tel" href="${SITE.phoneHref}">${SITE.phone}</a></p><p>${SITE.address}</p></div>
${col('Platform', [['/platform/', 'Platform overview'], ...products.map((p) => [hrefOf(p), p.name]), ['/performance/', 'Performance']])}
${col('Who it’s for', [...solutions.map((s) => [`/solutions/${s.slug}/`, s.name]), ['/inbound-calls/', 'Final Expense CTV inbound calls'], ['/ctv-preview', 'TV commercials']])}
${col('Tools and services', services.map((s) => [s.href, s.name]))}
${col('Account', [[SITE.signIn, 'Agent sign in'], [SITE.producerAccount, 'Open a producer account'], ['/demo', 'Request a demo'], ...LEGAL.map((l) => [l.href, l.name])])}</div>
<div class="foot-end"><p>© 2026 NetEnroll, a trading name of PVN LLC.</p><p>NetEnroll provides software and call services to licensed insurance professionals. It is not an insurance carrier. Product screens show sample data for fictional people and agencies. Carrier names and logos belong to their owners and do not imply an endorsement.</p></div></div></footer>`;
}
export const closing = (title = 'See NetEnroll with your agency in mind.', text = 'Tell us how many agents you have, where your calls come from and what you want to fix first. The demonstration covers those things and leaves out what doesn’t apply.', slug = '') => `<section class="close"><div class="wrap close-in"><h2>${title}</h2><div><p>${text}</p><div class="acts">${btn(slug ? '/demo?product=' + slug : '/demo', 'Request a demo')}<a class="btn ghost" href="${SITE.phoneHref}">Call ${SITE.phone}</a></div></div></div></section>`;
export function render(p) {
  const url = SITE.url + p.path, og = 'https://netenroll.com' + A + 'og/' + (p.og || 'home') + '.jpg';
  const org = { '@context': 'https://schema.org', '@type': 'Organization', name: 'NetEnroll', url: SITE.url, logo: SITE.url + '/assets/netenroll-logo.svg', telephone: '+19045128487' };
  const data = p.path === '/' ? [org, { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'NetEnroll', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', description: p.description, url }]
    : [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'NetEnroll', item: SITE.url + '/' }, { '@type': 'ListItem', position: 2, name: p.title.split(' | ')[0], item: url }] }];
  if (p.faq) data.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(p.title)}</title><meta name="description" content="${esc(p.description)}"><link rel="canonical" href="${url}"><meta name="theme-color" content="#ffffff"><meta property="og:type" content="website"><meta property="og:site_name" content="NetEnroll"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(data.length === 1 ? data[0] : data)}</script><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="preload" as="font" type="font/woff2" href="${A}fonts/MonaSans.woff2" crossorigin><link rel="stylesheet" href="${A}site.css"><script src="${A}site.js" defer></script>${p.demo ? `<script src="${A}demo.js" defer></script>` : ''}</head><body class="${p.cls || ''}">${header(p.path)}<main id="main">${p.body}</main>${footer()}</body></html>`;
}
