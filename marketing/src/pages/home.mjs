import { button, map } from '../components/ui.mjs';
import { closing } from '../components/layout.mjs';
import { DEMO, SITE, PRODUCTS } from '../site.mjs';
import { floor, review, owed, network, brands } from '../visuals/home.mjs';

const scene = (name, w, h, mw, mh, alt, eager = false) => `<picture><source media="(max-width:860px)" srcset="/assets/img/${name}-m.webp" width="${mw}" height="${mh}"><img src="/assets/img/${name}.webp" width="${w}" height="${h}" alt="${alt}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}></picture>`;
const head = (h, p) => `<div class="head"><h2>${h}</h2><p class="lead">${p}</p></div>`;

export default {
  path: '/',
  title: 'NetEnroll | The platform for insurance agencies that sell by phone',
  description: 'NetEnroll is the phone system, agent workspace, quoting, coaching and commission tracking for insurance agencies, in one platform. See it set up around your agency.',
  schema: { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': SITE.url + '/#org', name: 'NetEnroll', legalName: 'PVN LLC', url: SITE.url + '/', logo: SITE.url + '/assets/netenroll-logo.svg', telephone: '+1-904-512-8487', address: { '@type': 'PostalAddress', streetAddress: '2800 N 6th Street, Suite 796', addressLocality: 'Saint Augustine', addressRegion: 'FL', postalCode: '32084', addressCountry: 'US' } },
    { '@type': 'SoftwareApplication', name: 'NetEnroll', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', publisher: { '@id': SITE.url + '/#org' }, description: 'Operating platform for insurance agencies that sell by phone: calls, scripts, quoting, coaching, follow-up and commissions on one record.' },
  ] },
  body: `
<section class="scene hero night" id="top"><div class="wrap"><div class="say">
  <h1>Write more policies from the calls you already buy.</h1>
  <p class="lead">NetEnroll is the phone system, agent workspace, quoting, coaching and commission tracking for insurance agencies. All in one platform.</p>
  ${button(DEMO.href, DEMO.long, 'gold')}
</div></div>${scene('hero', 2880, 1520, 1050, 850, 'A monitor showing an agency’s month in NetEnroll: premium written, call spend, commission received and the agents on calls.', true)}</section>

<nav class="covers" aria-label="What NetEnroll covers"><div class="wrap"><ul>${map(PRODUCTS.slice(0, 6), (p) => `<li><a href="${p.at}"><b>${p.name}</b><span>${p.does}</span></a></li>`)}</ul></div></nav>

<section class="sec por call-offer" id="pricing"><div class="wrap">
  ${head('Give your producers more opportunities to sell.', 'Purchase inbound insurance calls from NetEnroll or explore our pay-per-application programs. Choose the acquisition model that fits your agency.')}
  <div class="offer-grid">
    <article class="offer-panel"><h3>Final Expense CTV inbound calls</h3><p>Connect with consumers who call in response to connected-TV final expense advertising. Ask us about current availability, call criteria and pricing for your agency.</p><a class="btn plum small" href="tel:+19045128487">Talk to us about CTV calls</a></article>
    <article class="offer-panel"><h3>Pay-per-application programs</h3><p>Explore the existing live-call programs, application-based pricing and producer account options for Final Expense, Medicare and ACA.</p><a class="btn plum small" href="/insurance-calls#pricing">View insurance call programs</a></article>
  </div>
</div></section>

<section class="sec" id="live-floor"><div class="wrap">
  ${head('See every call while you can still save it.', 'Calls ring only agents who are free and licensed in the caller’s state. You see who’s talking, for how long and which campaign paid for it. Listen in, coach the agent privately, or join the call.')}
  ${floor()}<p class="note">Demonstration data</p>
</div></section>

<section class="scene bench por" id="closing-room"><div class="wrap"><div class="say">
  <h2>Give every agent your best closer’s call.</h2>
  <p class="lead">Your script, the customer’s answers and the plans they qualify for sit on one screen. Agents stop hunting through carrier PDFs and stay in the conversation.</p>
</div></div>${scene('closing', 2560, 1446, 840, 610, 'A laptop and headset. The screen shows the words to say next beside three plans the customer qualifies for, with monthly prices.')}</section>

<section class="sec night" id="proving-ground"><div class="wrap">
  ${head('Find the moment the sale was lost.', 'NetEnroll grades recorded calls against your script and takes you to the line that cost you the sale. Then it checks the agent’s later calls to see if coaching worked.')}
  ${review()}<p class="note">Demonstration data</p>
</div></section>

<section class="sec" id="net-return"><div class="wrap">
  ${head('Collect every dollar the carrier owes you.', 'Load the carrier’s statement. NetEnroll matches each payment to a policy and shows what was paid short, what’s late and what was charged back.')}
  ${owed()}<p class="note">Demonstration data</p>
</div></section>

<section class="scene after-hours night" id="callback-recovery"><div class="wrap"><div class="say">
  <h2>Your ad runs at night. Now somebody answers.</h2>
  <p class="lead">An AI voice agent picks up when your agents are off, asks your questions and sets a callback with someone licensed in that state. It never quotes, gives advice or claims to hold a license.</p>
</div></div>${scene('night', 2560, 1400, 660, 810, 'A phone showing an after-hours call answered by an AI voice agent, ending with a callback set for 10:15 the next morning.')}</section>

<section class="sec por"><div class="wrap pair">
  <div class="half" id="call-network"><div class="txt"><h2>Sell the calls you can’t take.</h2><p>Your agents come first. Overflow goes to approved buyers at your price and within their caps, and you see the margin on every call.</p></div><div class="pic">${network()}</div></div>
  <div class="half" id="private-label"><div class="txt"><h2>Put your own name on it.</h2><p>Your logo, colors and web address for your agents and every agency under you. You see across all of them.</p></div><div class="pic">${brands()}</div></div>
</div></section>

<section class="sec" id="control"><div class="wrap control">
  <h2>You decide who sees what.</h2>
  <dl><div><dt>Access by role</dt><dd>Owners, managers, agents, vendors and buyers each get their own login and see only their part.</dd></div>
  <div><dt>Agencies kept apart</dt><dd>Every agency’s customers, calls and money stay separate, even under one parent.</dd></div>
  <div><dt>Licenses checked first</dt><dd>A call won’t ring an agent who isn’t licensed in the caller’s state.</dd></div>
  <div><dt>Grades with evidence</dt><dd>Every score points to the words on the recording, so an agent can check it.</dd></div></dl>
</div></section>
${closing({ title: 'See it set up around your agency.', text: 'Tell us how many agents you have and where your calls come from. We’ll build the demonstration on that.' })}`,
};
