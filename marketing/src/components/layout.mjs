import { SITE, PRODUCTS, DEMO, SERVICES, LEGAL } from '../site.mjs';
import { esc, icon, map } from './ui.mjs';

const logo = (light) => `<img src="/assets/netenroll-logo${light ? '-light' : ''}.svg" alt="NetEnroll" width="235" height="50">`;

const header = (path) => `
<header class="top">
  <div class="wrap">
    <a class="logo" href="/" aria-label="NetEnroll home">${logo()}</a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="nav"><span class="bars" aria-hidden="true"></span><span class="sr">Menu</span></button>
    <nav id="nav" aria-label="Main">
      <div class="drop">
        <button type="button" class="tl" aria-expanded="false" aria-controls="m-platform">Platform${icon('chev')}</button>
        <div class="menu" id="m-platform"><div class="menu-in"><ul>${map(PRODUCTS, (p) => `<li><a href="${p.at}"><b>${p.name}</b><span>${p.does}</span></a></li>`)}</ul></div></div>
      </div>
      <a class="tl" href="/#net-return">Commissions</a>
      <a class="tl" href="/#private-label">Private Label</a>
      <div class="drop">
        <button type="button" class="tl" aria-expanded="false" aria-controls="m-services">Services${icon('chev')}</button>
        <div class="menu" id="m-services"><div class="menu-in"><ul>${map(SERVICES, (p) => `<li><a href="${p.href}"><b>${p.name}</b><span>${p.does}</span></a></li>`)}</ul></div></div>
      </div>
      <a class="tl only-small" href="${SITE.signIn}">Sign in</a>
      <a class="btn plum only-small" href="${DEMO.href}">${DEMO.short}</a>
    </nav>
    <div class="ends"><a class="tl" href="${SITE.signIn}">Sign in</a><a class="btn plum small" href="${DEMO.href}"${path === DEMO.href ? ' aria-current="page"' : ''}>${DEMO.short}</a></div>
  </div>
</header>`;

const footer = () => `
<footer class="foot">
  <div class="wrap">
    <div class="cols">
      <div class="who"><a href="/" aria-label="NetEnroll home">${logo(true)}</a>
        <p>The operating platform for insurance agencies focused on production and profitability.</p>
        </div>
      <div><h2>Platform</h2><ul>${map(PRODUCTS, (p) => `<li><a href="${p.at}">${p.name}</a></li>`)}</ul></div>
      <div><h2>Services</h2><ul>${map(SERVICES, s => `<li><a href="${s.href}">${s.name}</a></li>`)}</ul></div>
      <div><h2>Account</h2><ul><li><a href="${SITE.signIn}">Agent portal</a></li><li><a href="${SITE.producerAccount}">Open a producer account</a></li><li><a href="${SITE.phoneHref}">${SITE.phone}</a></li><li><a href="/demo">Request a demo</a></li></ul></div>
      <div><h2>Legal</h2><ul>${map(LEGAL, l => `<li><a href="${l.href}">${esc(l.name)}</a></li>`)}</ul></div>
    </div>
    <p class="legal">© 2026 NetEnroll, a trading name of PVN LLC. ${SITE.address}. Product pictures show demonstration data. Names, companies and figures are made up. NetEnroll is software for licensed insurance agencies; it is not an insurance carrier and does not guarantee results.</p>
  </div>
</footer>`;

/* A page's own closing call to action, or none. */
export const closing = ({ title, text, label = DEMO.long }) => `
<section class="close"><div class="wrap"><h2>${title}</h2><p>${text}</p><a class="btn gold" href="${DEMO.href}">${label}</a></div></section>`;

export function page({ path, title, description, body, bodyClass = '', schema = null, noindex = false }) {
  const url = SITE.url + path;
  const crumbs = path === '/' ? null : { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'NetEnroll', item: SITE.url + '/' }, { '@type': 'ListItem', position: 2, name: title.split(' | ')[0], item: url }] };
  const ld = [schema, crumbs].filter(Boolean).map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
${noindex ? '<meta name="robots" content="noindex">\n' : ''}<meta property="og:type" content="website">
<meta property="og:site_name" content="NetEnroll">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}/assets/og.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1B1024">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/SchibstedGrotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
${ld}
</head>
<body class="${bodyClass}">
<a class="skip" href="#main">Skip to content</a>
${header(path)}
<main id="main">${body}</main>
${footer()}
<script src="/assets/site.js" defer></script>
</body>
</html>`;
}
