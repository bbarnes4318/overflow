import { SITE, PRODUCTS, AUDIENCES, DEMO } from '../site.mjs';
import { esc, icon, map } from './ui.mjs';

const logo = (light) => `<img src="/assets/netenroll-logo${light ? '-light' : ''}.svg" alt="NetEnroll" width="237" height="50">`;

const header = (path) => {
  const on = (p) => (path === p ? ' aria-current="page"' : '');
  const isProduct = path === '/platform' || PRODUCTS.some((p) => path === '/' + p.key);
  return `
<header class="top">
  <div class="wrap">
    <a class="logo" href="/" aria-label="NetEnroll home">${logo()}</a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="nav"><span class="bars" aria-hidden="true"></span><span class="sr">Menu</span></button>
    <nav id="nav" aria-label="Main">
      <div class="drop">
        <button type="button" class="tl${isProduct ? ' on' : ''}" aria-expanded="false" aria-controls="m-platform">Platform${icon('chev')}</button>
        <div class="menu wide" id="m-platform">
          <div class="menu-in">
            <a class="menu-lead" href="/platform"${on('/platform')}><b>The whole platform</b><span>One record of every call, from what it cost to what the carrier paid.</span>${icon('arrow')}</a>
            <ul>${map(PRODUCTS, (p) => `<li><a href="/${p.key}"${on('/' + p.key)}><b>${p.name}</b><span>${p.does}</span></a></li>`)}</ul>
          </div>
        </div>
      </div>
      <div class="drop">
        <button type="button" class="tl${path === '/agencies' ? ' on' : ''}" aria-expanded="false" aria-controls="m-who">Who it’s for${icon('chev')}</button>
        <div class="menu" id="m-who"><div class="menu-in"><ul class="one">${map(AUDIENCES, (a) => `<li><a href="/agencies#${a.key}"><b>${a.name}</b><span>${a.does}</span></a></li>`)}</ul></div></div>
      </div>
      <a class="tl" href="/why-netenroll"${on('/why-netenroll')}>Why NetEnroll</a>
      <a class="tl" href="/private-label"${on('/private-label')}>Private Label</a>
      <a class="tl only-small" href="${SITE.signIn}">Sign in</a>
      <a class="btn plum only-small" href="${DEMO.href}">${DEMO.short}</a>
    </nav>
    <div class="ends"><a class="tl" href="${SITE.signIn}">Sign in</a><a class="btn plum small" href="${DEMO.href}"${on(DEMO.href)}>${DEMO.short}</a></div>
  </div>
</header>`;
};

const footer = () => `
<footer class="foot">
  <div class="wrap">
    <div class="cols">
      <div class="who"><a href="/" aria-label="NetEnroll home">${logo(true)}</a>
        <p>The operating platform for insurance agencies that sell by phone.</p>
        <p><a href="${SITE.phoneHref}">${SITE.phone}</a></p></div>
      <div><h2>Platform</h2><ul><li><a href="/platform">Overview</a></li>${map(PRODUCTS, (p) => `<li><a href="/${p.key}">${p.name}</a></li>`)}<li><a href="/private-label">Private Label</a></li></ul></div>
      <div><h2>Who it’s for</h2><ul>${map(AUDIENCES, (a) => `<li><a href="/agencies#${a.key}">${a.name}</a></li>`)}<li><a href="/why-netenroll">Why NetEnroll</a></li></ul></div>
      <div><h2>Company</h2><ul><li><a href="/demo">Get a demo</a></li><li><a href="${SITE.signIn}">Sign in</a></li><li><a href="/terms">Terms</a></li><li><a href="/privacy">Privacy</a></li><li><a href="/tcpa-compliance">TCPA compliance</a></li></ul></div>
    </div>
    <p class="legal">© 2026 NetEnroll, a trading name of PVN LLC. ${SITE.address}. Product pictures show demonstration data. NetEnroll is software for licensed insurance agencies; it is not an insurance carrier and does not guarantee results.</p>
  </div>
</footer>`;

/* A page's own closing call to action, or none. */
export const closing = ({ title, text, label = DEMO.long }) => `
<section class="close"><div class="wrap"><h2>${title}</h2><div><p>${text}</p><a class="btn gold" href="${DEMO.href}">${label}</a></div></div></section>`;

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
<meta name="claude:search" content="NetEnroll enterprise marketing website for insurance agency owners. A dark aubergine, purple and gold site with large product pictures, product pages, an illustrative calculator and a demo request form.">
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
<meta name="theme-color" content="#1A1023">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/MonaSans.woff2" as="font" type="font/woff2" crossorigin>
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
