// Small pieces every page shares.
import { own, seal } from './engrave.mjs';
import { SITE, product } from './facts.mjs';
import data from './data.mjs';
import { ui } from './ui.mjs';
export { seal, data };
export const json = (id, x) => `<script type="application/json" id="${id}">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>`;
export const demo = (slug, label = 'Request a demo', cls = '') => `<a class="btn ${cls}" href="/demo${slug ? '?product=' + slug : ''}">${label}</a>`;
export const more = (href, label) => `<a class="more" href="${href}">${label}</a>`;
export const carrier = (k) => { const c = data.carriers[k]; return `<img class="carrier" src="/assets/carriers/${c.img}.webp" alt="${c.name}" loading="lazy" decoding="async">`; };
export const usd = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const map = (list, fn) => list.map(fn).join('');
/* A waveform taken from the example call, as one SVG path. */
export const wave = (from = 0, to = 200, h = 40, step = 4) => {
  const p = data.call.peaks.slice(from, to), d = p.map((v, i) => { const a = Math.max(.04, v) * h / 2; return `M${i * step + 1} ${(h / 2 - a).toFixed(1)}V${(h / 2 + a).toFixed(1)}`; }).join('');
  return `<svg class="wave" viewBox="0 0 ${p.length * step} ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;
};
/* Two products that pick up where this one stops. */
export const next = (h, list) => `<section class="next"><div class="w"><h2>${h}</h2><ul>${map(list, ([slug, why]) => { const p = product(slug); return `<li><a href="${p.href}"><b>${p.name}</b><span>${why}</span></a></li>`; })}</ul></div></section>`;
/* A page closes on its own object: a slip of paper, something said out loud, one number, or blocks. */
const END = {
  slip: ([t, rows, last]) => `<div class="e-slip paper"><p class="e-t">${t}</p>${map(rows, ([a, b]) => `<p><span>${a}</span><b>${b}</b></p>`)}<p class="e-l"><span>${last[0]}</span><b>${last[1]}</b></p></div>`,
  say: ([who, q]) => `<figure class="e-say"><blockquote>${q}</blockquote><figcaption>${who}</figcaption></figure>`,
  num: ([n, t]) => `<p class="e-num"><b>${n}</b><span>${t}</span></p>`,
  blocks: ([cols, list, key = []]) => `<div class="e-blk" style="--c:${cols}">${map(list, (c) => `<i class="${c}"></i>`)}</div><p class="e-key">${map(key, ([c, t]) => `<span><i class="${c}"></i>${t}</span>`)}</p>`,
};
export const ask = (h, p, slug = '', label = 'Request a demo', tone = 'dk', kind, ...art) => kind === 'scene' ? `<section class="scn ${tone}">${scene(...art)}<div class="w"><h2>${h}</h2><p class="lead">${p}</p><p class="acts">${demo(slug, label)}<button class="btn line" type="button" data-film>Watch the film</button></p></div></section>` : `<section class="ask ${tone}${kind ? '' : ' silk'}"><div class="w"><div><h2>${h}</h2><p class="lead">${p}</p><p class="acts">${demo(slug, label)}<button class="btn line" type="button" data-film>Watch the film</button><a class="tel" href="${SITE.phoneHref}">${SITE.phone}</a></p></div>${kind ? `<div class="e-art" aria-hidden="true">${END[kind](art)}</div>` : ''}</div></section>`;
export const faq = (list) => `<section class="faq" id="faq"><div class="w"><h2>Before you ask</h2><div>${map(list, ([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`)}</div></div></section>`;
/* A designed picture of NetEnroll at work (ui.mjs), with example data. */
export const screen = (name, alt, cls = '') => `<figure class="scr ${cls}"><div role="img" aria-label="${alt}">${ui(name)}</div><figcaption>Illustrated with example data</figcaption></figure>`;
/* A rendered room with the product on its screens. Phones get a closer crop (NAME-m). */
export const scene = (name, alt, m = [900, 1160], eager = '') => `<picture class="scene"><source media="(max-width:900px)" srcset="/assets/img/${name}-m.webp" width="${m[0]}" height="${m[1]}"><img src="/assets/img/${name}.webp" width="2000" height="1125" alt="${alt}" ${eager || 'loading="lazy" decoding="async"'}></picture>`;
/* full: the screen runs under the words. side: it runs off the right edge. */
export const shown = (kind, tone, h, p, name, alt) => `<section class="shown ${kind} ${tone}"><div class="w"><div class="sh-t"><h2>${h}</h2><p class="lead">${p}</p></div>${screen(name, alt)}</div></section>`;
export const note = (t) => `<p class="note">${t}</p>`;

/* A real customer. Add a result or a quote here only when they have given one. */
export const client = (c = '') => c ? `<p class="client ${c}"><b>Senior Solutions Insurance</b> in Denver, Colorado is a NetEnroll customer.</p>` : `<section class="client"><div class="w"><p>NetEnroll customer</p><p><b>Senior Solutions Insurance</b></p><p>Denver, Colorado</p></div></section>`;

/* The second, smaller step beside each product's demo button. */
const ALSO = { 'producer-desk': ['/products/quote/', 'Try a quote'], command: ['#step-in', 'Try whisper and barge'], connect: ['/handshake/', 'Hear a call answered'], crm: ['#follow-up', 'See a follow-up run'], 'policy-center': ['#lapse', 'See what a lapse costs'], production: ['/agency-planner/', 'Plan your numbers'], commissions: ['#statement', 'Check a statement'], recruit: ['/aca-agent-recruiting', 'Have us recruit for you'], studio: ['#try', 'Try it'], 'call-quality': ['/insurance-calls', 'See our TV calls'], owners: ['/agency-planner/', 'Plan your numbers'] };
export const also = (k) => ALSO[k] ? `<a class="btn line" href="${ALSO[k][0]}">${ALSO[k][1]}</a>` : '<button class="btn line" type="button" data-film>Watch the film</button>';
