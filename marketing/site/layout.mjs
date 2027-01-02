import { icon } from './icons.mjs';
import { SITE, PRODUCTS, SOLUTIONS, SERVICES, LEGAL } from './facts.mjs';
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const item = (x) => `<li><a href="${x.href}"><b>${x.name}</b><span>${x.does}</span></a></li>`;
const plain = (x) => `<li><a href="${x.href}">${x.name}</a></li>`;
const chev = '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const menu = (id, name, body) => `<li class="nx-has"><button type="button" aria-expanded="false" aria-controls="nx-${id}">${name}${chev}</button><div class="nx-panel nx-panel-${id}" id="nx-${id}">${body}</div></li>`;

export const header = () => `<header class="nx-header" data-nx-header>
<div class="nx-bar">
<a class="nx-brand" href="/" aria-label="NetEnroll home"><img src="/assets/netenroll-logo.svg" width="918" height="179" alt="NetEnroll"></a>
<button class="nx-burger" type="button" aria-expanded="false" aria-controls="nx-nav"><span class="nx-burger-open">Menu</span><span class="nx-burger-close">Close</span></button>
<nav class="nx-nav" id="nx-nav" aria-label="Main">
<ul class="nx-links">
${menu('platform', 'Platform', `<ul class="nx-grid">${PRODUCTS.map(item).join('')}</ul><a class="nx-all" href="/platform/">See everything in the platform</a>`)}
${menu('solutions', 'Who it’s for', `<ul>${SOLUTIONS.map(item).join('')}</ul>`)}
${menu('services', 'Services and tools', `<ul>${SERVICES.map(item).join('')}</ul>`)}
<li><a class="nx-top" href="/#film">Watch the film</a></li>
</ul>
<div class="nx-acts"><a class="nx-signin" href="${SITE.signIn}">Sign in</a><a class="nx-btn" href="/demo">Request a demo</a></div>
</nav>
</div>
</header>`;

export const footer = () => `<footer class="nx-footer">
<div class="nx-foot">
<div class="nx-foot-lead"><img src="/assets/netenroll-logo-light.svg" width="918" height="179" alt="NetEnroll"><p>Run your whole insurance agency from one place.</p>
<p><a href="${SITE.phoneHref}">${SITE.phone}</a></p><address>${SITE.address}</address></div>
<div><h2>Platform</h2><ul>${PRODUCTS.map(plain).join('')}<li><a href="/platform/">All features</a></li></ul></div>
<div><h2>Who it’s for</h2><ul>${SOLUTIONS.map(plain).join('')}</ul></div>
<div><h2>Services and tools</h2><ul>${SERVICES.map(plain).join('')}</ul></div>
<div><h2>Account</h2><ul><li><a href="/demo">Request a demo</a></li><li><a href="${SITE.signIn}">Sign in</a></li><li><a href="${SITE.create}">Create an agent account</a></li></ul></div>
</div>
<div class="nx-legal"><p>© 2027 PVN LLC. All rights reserved. NetEnroll is a service of PVN LLC.</p><ul>${LEGAL.map(plain).join('')}</ul></div>
<p class="nx-fine">Screens on this site show example people, calls and amounts. Carrier names and logos belong to their owners, and do not mean a carrier endorses NetEnroll. Film music: “Pursuit” by Scott Buckley, used under CC BY 4.0.</p>
</footer>`;

export const headLinks = `<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/inter-tight.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/chrome.css">`;

export function page(p) {
  const url = SITE.url + p.path;
  const data = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': SITE.url + '/#org', name: 'NetEnroll', legalName: 'PVN LLC', url: SITE.url + '/', telephone: '+1-904-512-8487', logo: SITE.url + '/assets/netenroll-logo.svg', address: { '@type': 'PostalAddress', streetAddress: '2800 N 6th Street, Suite 796', addressLocality: 'Saint Augustine', addressRegion: 'FL', postalCode: '32084', addressCountry: 'US' } },
    { '@type': 'WebPage', url, name: p.title, description: p.description, isPartOf: { '@type': 'WebSite', url: SITE.url + '/', name: 'NetEnroll' }, publisher: { '@id': SITE.url + '/#org' } },
    ...(p.faq ? [{ '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] : []),
  ] };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#FFFFFF">
<meta property="og:type" content="website"><meta property="og:site_name" content="NetEnroll">
<meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${SITE.url}/assets/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${SITE.url}/assets/og.jpg">
${headLinks}
<link rel="stylesheet" href="/assets/site.css">
<script>document.documentElement.classList.add('js')</script>
<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
</head>
<body${p.cls ? ` class="${p.cls}"` : ''}>
<a class="nx-skip" href="#main">Skip to content</a>
${header()}
<main id="main">
${p.body}
</main>
${footer()}
<dialog class="film-box" id="film" aria-label="NetEnroll film"><video src="/assets/media/netenroll-film.mp4" poster="/assets/media/film-poster.jpg" preload="none" playsinline controls width="1920" height="1080"></video><p class="film-err" role="alert" hidden>The film didn’t load. Close this and try again.</p><button type="button" class="film-x" aria-label="Close the film">${icon('x')}</button></dialog>
<script src="/assets/chrome.js" defer></script>
<script src="/assets/site.js" defer></script>
</body>
</html>
`;
}
