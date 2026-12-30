import { button, map } from '../components/ui.mjs';
import { closing } from '../components/layout.mjs';
import { DEMO, SITE, PRODUCTS } from '../site.mjs';
import { floor, review, owed, network, brands } from '../visuals/home.mjs';

const scene = (name, w, h, mw, mh, alt, eager = false) => `<picture><source media="(max-width:860px)" srcset="/assets/img/${name}-m.webp" width="${mw}" height="${mh}"><img src="/assets/img/${name}.webp" width="${w}" height="${h}" alt="${alt}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}></picture>`;
const head = (h, p) => `<div class="head"><h2>${h}</h2><p class="lead">${p}</p></div>`;

export default {
  path: '/',
  title: 'NetEnroll | Run a More Profitable Insurance Agency',
  description: 'Increase agency production, reduce operating costs and track revenue from customer acquisition to carrier commission. See the NetEnroll agency platform in action.',
  schema: { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': SITE.url + '/#org', name: 'NetEnroll', legalName: 'PVN LLC', url: SITE.url + '/', logo: SITE.url + '/assets/netenroll-logo.svg', telephone: '+1-904-512-8487', address: { '@type': 'PostalAddress', streetAddress: '2800 N 6th Street, Suite 796', addressLocality: 'Saint Augustine', addressRegion: 'FL', postalCode: '32084', addressCountry: 'US' } },
    { '@type': 'SoftwareApplication', name: 'NetEnroll', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', publisher: { '@id': SITE.url + '/#org' }, description: 'Insurance agency operating platform connecting acquisition, phone sales, agent performance, quoting, follow-up, commission reconciliation and agency management.' },
  ] },
  body: `
<section class="scene hero night" id="top"><div class="wrap"><div class="say">
  <h1>Sell more policies. Keep more profit.</h1>
  <p class="lead">From the first call to the carrier’s commission payment, NetEnroll connects your entire insurance operation so you can grow production, reduce operating costs and see what each sale actually earns.</p>
  ${button(DEMO.href, DEMO.long, 'gold')}
</div></div>${scene('hero', 2880, 1520, 1050, 850, 'A monitor showing an agency’s month in NetEnroll: premium written, call spend, commission received and the agents on calls.', true)}</section>

<nav class="covers" aria-label="Explore the NetEnroll platform"><div class="wrap"><ul>${map(PRODUCTS.slice(0, 6), (p) => `<li><a href="${p.at}"><b>${p.name}</b><span>${p.does}</span></a></li>`)}</ul></div></nav>

<section class="sec por call-offer" id="pricing"><div class="wrap">
  ${head('Acquire customers on your terms.', 'Choose how you acquire new business. Buy Final Expense CTV inbound calls or use our pay-per-application programs to align acquisition costs with submitted business.')}
  <div class="offer-grid">
    <article class="offer-panel"><h3>Final Expense CTV inbound calls</h3><p>Put your producers in conversations with consumers calling in response to Final Expense television advertising. Ask about current availability, call criteria and pricing.</p><a class="btn plum small" href="tel:+19045128487">Talk to us about CTV calls</a></article>
    <article class="offer-panel"><h3>Pay-per-application programs</h3><p>Only pay when a submitted application meets the program terms. Explore Final Expense, Medicare and ACA programs, published rates and producer account options.</p><a class="btn plum small" href="/insurance-calls#pricing">View insurance call programs</a></article>
  </div>
</div></section>

<section class="sec" id="live-floor"><div class="wrap">
  ${head('Make every paid conversation count.', 'Route opportunities to available, appropriately licensed producers. See who is on the phone, what each campaign costs, and intervene during a conversation when a sale needs help.')}
  ${floor()}<p class="note">Demonstration data</p>
</div></section>

<section class="scene bench por" id="closing-room"><div class="wrap"><div class="say">
  <h2>Give more producers the tools to close.</h2>
  <p class="lead">Put the script, prospect answers and eligible quotes in one workspace. Less searching, fewer interruptions and more time helping customers reach a decision.</p>
</div></div>${scene('closing', 2560, 1446, 840, 610, 'A laptop and headset. The screen shows the words to say next beside three plans the customer qualifies for, with monthly prices.')}</section>

<section class="sec night" id="proving-ground"><div class="wrap">
  ${head('Turn missed sales into stronger producers.', 'Find where conversations break down, coach to specific moments, and measure whether producers improve on later calls. Develop your team without relying on managers to review every recording manually.')}
  ${review()}<p class="note">Demonstration data</p>
</div></section>

<section class="sec" id="net-return"><div class="wrap">
  ${head('Protect the commissions you earned.', 'Match carrier statements to individual policies and identify short payments, outstanding commissions and chargebacks. Know what you earned, what you received and what still needs attention.')}
  ${owed()}<p class="note">Demonstration data</p>
</div></section>

<section class="scene after-hours night" id="callback-recovery"><div class="wrap"><div class="say">
  <h2>Give missed opportunities a second chance.</h2>
  <p class="lead">Keep working the demand you paid for, even when your producers are offline. AI answers, gathers information and arranges callbacks with licensed agents. It does not quote or provide insurance advice.</p>
</div></div>${scene('night', 2560, 1400, 660, 810, 'A phone showing an after-hours call answered by an AI voice agent, ending with a callback set for 10:15 the next morning.')}</section>

<section class="sec por"><div class="wrap pair">
  <div class="half" id="call-network"><div class="txt"><h2>Turn unused call volume into revenue.</h2><p>Keep opportunities flowing to your producers first. Route excess calls to approved buyers within their limits and track the margin you earn rather than letting demand go unused.</p></div><div class="pic">${network()}</div></div>
  <div class="half" id="private-label"><div class="txt"><h2>Grow under your own brand.</h2><p>Give your agents and downstream agencies a platform with your own identity. Expand your distribution network while maintaining a clear view of production and performance.</p></div><div class="pic">${brands()}</div></div>
</div></section>

<section class="sec" id="control"><div class="wrap control">
  <h2>Scale without losing control.</h2>
  <dl><div><dt>Control access</dt><dd>Give owners, managers, producers, vendors and buyers access only to the information appropriate for their role.</dd></div>
  <div><dt>Protect agency boundaries</dt><dd>Keep each agency’s customers, calls and financial records separate, with oversight for authorized parent-agency owners.</dd></div>
  <div><dt>Protect your distribution</dt><dd>Route calls according to producer availability and state licensing requirements.</dd></div>
  <div><dt>Manage with evidence</dt><dd>Review the conversation evidence behind a score so coaching is based on what actually happened.</dd></div></dl>
</div></section>
${closing({ title: 'See where your agency can make more money.', text: 'Bring your production goals, acquisition costs and operating challenges. See how NetEnroll could help you increase revenue, reduce waste and run a more profitable agency.' })}`,
};
