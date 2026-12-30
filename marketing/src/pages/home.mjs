import { button, more, icon, demoNote, map } from '../components/ui.mjs';
import { closing } from '../components/layout.mjs';
import { DEMO, SITE } from '../site.mjs';
import { netReturn, commissions } from '../visuals/net-return.mjs';
import { hundred } from '../visuals/hundred.mjs';
import { closingRoom } from '../visuals/closing-room.mjs';
import { loop } from '../visuals/proving-ground.mjs';
import { recovery, stateMap } from '../visuals/ops.mjs';

const ASKS = [
  ['Which lead source do I cut this week?', 'Vendor invoices, a dialer export and the application list', 'Cost per application by source, with the reasons its calls didn’t sell', 'net-return', 'Net Return'],
  ['Is Marcus closing badly, or getting bad calls?', 'A few recordings and a feeling', 'Each lost call marked as lead fit or agent handling', 'net-return', 'Net Return'],
  ['Did last month’s training do anything?', 'Nobody checks', 'The same skill, graded on real calls before and after', 'proving-ground', 'Proving Ground'],
  ['Why did Ohio callers hear nothing but ringing?', 'The phone company, then the schedule, then the license list', 'Who could take a call, by state, right now', 'live-floor', 'Live Floor'],
  ['Which carrier owes me money?', 'Every carrier portal, one at a time', 'Expected against paid, policy by policy', 'net-return', 'Net Return'],
];

export default {
  path: '/',
  title: 'NetEnroll | The operating platform for insurance agencies',
  description: 'NetEnroll ties every call an insurance agency pays for to the agent who took it, the policy it became and the commission that came back, so owners can grow premium faster than overhead.',
  schema: { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': SITE.url + '/#org', name: 'NetEnroll', legalName: 'PVN LLC', url: SITE.url + '/', logo: SITE.url + '/assets/netenroll-logo.svg', telephone: '+1-904-512-8487', address: { '@type': 'PostalAddress', streetAddress: '2800 N 6th Street, Suite 796', addressLocality: 'Saint Augustine', addressRegion: 'FL', postalCode: '32084', addressCountry: 'US' } },
    { '@type': 'SoftwareApplication', name: 'NetEnroll', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', publisher: { '@id': SITE.url + '/#org' }, description: 'Operating platform for insurance agencies that sell by phone: calls, scripts, quoting, coaching, follow-up and commissions on one record.' },
  ] },
  body: `
<section class="hero night"><div class="wrap">
  <h1>Grow premium <br>faster than overhead.</h1>
  <div class="hero-row">
    <p class="lead">NetEnroll is the operating platform for insurance agencies that sell by phone. It ties every call you pay for to the agent, the policy and the commission that came back, so you can fix the leak instead of hiring around it.</p>
    <div class="acts2">${button(DEMO.href, DEMO.long, 'gold')}<a class="more" href="#hundred">Follow one hundred calls${icon('arrow')}</a></div>
  </div>
</div></section>
<section class="hero-shot"><div class="wrap">${netReturn('transfer')}${demoNote('Demonstration data. Choose a source to see why its calls didn’t sell.')}</div></section>

<section class="sec porc" id="hundred"><div class="wrap">
  <div class="stack wide"><h2>You know what your calls cost. <br class="lg">Do you know what they bought?</h2>
  <p class="lead">Take one hundred calls from a TV campaign that works out to $45 a ring. Every bar is a call, and its height is how long the conversation lasted. Choose a group to see where the money went.</p></div>
  ${hundred('price')}
  ${demoNote('An illustrative mix, not an industry average or a forecast.')}
</div></section>

<section class="sec"><div class="wrap">
  <div class="stack"><h2>Put your best closer’s call in front of every agent.</h2>
  <p class="lead">When the phone rings, the customer, your script and the plans she can qualify for are already on one screen. Nobody is digging through a rater and a carrier PDF while a seventy-year-old waits. Less hunting, more time on the question that decides the sale.</p></div>
  ${closingRoom('price')}
  <div class="under">${demoNote('Demonstration data. Carriers and plans are made up. Try the Health and Objection steps.')}${more('/closing-room', 'See the Closing Room')}</div>
</div></section>

<section class="sec night"><div class="wrap">
  <div class="two"><h2>Every lost call should make the next one cheaper.</h2>
  <div><p class="lead">NetEnroll grades recorded calls against your script and shows the agent the moment the sale turned. An AI coach works through it with them on video. Then the platform watches their real calls to see whether the habit changed, so you stop paying for the same mistake twice.</p>${more('/proving-ground', 'See the Proving Ground')}</div></div>
  ${loop()}
  ${demoNote('Demonstration data. The coach is an illustration. Owners switch video coaching on, agent by agent.')}
</div></section>

<section class="sec"><div class="wrap">
  <div class="side-head"><div><h2>Get paid for everything you write.</h2></div>
  <div><p class="lead">An issued policy isn’t income until the carrier pays it. Load the carrier’s statement and NetEnroll matches each line to a policy, then shows what was paid short, what never arrived and what was charged back. You call the carrier with a list.</p>${more('/net-return', 'See Net Return')}</div></div>
  ${commissions()}
  ${demoNote()}
</div></section>

<section class="sec porc"><div class="wrap">
  <div class="two"><h2>Your ad ran at 9:47 at night. Somebody should answer.</h2>
  <div><p class="lead">An AI voice agent picks up when nobody is on shift and rings back the callers you missed. It asks your questions, then hands the customer to an agent who is licensed and free. It never quotes, never gives advice and never claims to hold a license.</p>${more('/callback-recovery', 'See Callback Recovery')}</div></div>
  ${recovery()}
  ${demoNote()}
</div></section>

<section class="sec"><div class="wrap">
  <div class="stack"><h2>Five good tools still can’t answer one good question.</h2>
  <p class="lead">The dialer knows the call. The rater knows the price. The vendor knows the invoice and the carrier knows the commission. On Sunday night you’re the one joining them in a spreadsheet.</p></div>
  <table class="asks"><thead><tr><th scope="col">What you want to know</th><th scope="col">Where you look today</th><th scope="col">What NetEnroll shows you</th></tr></thead>
  <tbody>${map(ASKS, ([q, now, ne, href, name]) => `<tr><th scope="row">${q}</th><td data-l="Today">${now}</td><td data-l="NetEnroll">${ne}<a href="/${href}">${name}</a></td></tr>`)}</tbody></table>
</div></section>

<section class="sec night rest"><div class="wrap">
  <div class="mapbox">${stateMap()}<p class="note">Who could take a call right now, by state. Demonstration data.</p></div>
  <div><h2>The rest of the floor.</h2>
    <ul class="rows"><li><a href="/live-floor"><h3>Live Floor</h3><p>A call only rings an agent who is licensed in that state, connected and free. Listen in, whisper to the agent, or join the call.</p>${icon('arrow')}</a></li>
    <li><a href="/call-network"><h3>Call Network</h3><p>Hold vendors to your terms, send overflow to buyers inside their caps, and see the margin on every call.</p>${icon('arrow')}</a></li>
    <li><a href="/private-label"><h3>Private Label</h3><p>Your name, logo, colors and web address, for your own agents and every agency under you.</p>${icon('arrow')}</a></li></ul></div>
</div></section>
${closing({ title: 'Bring last month’s numbers.', text: 'What you spent on calls, how many agents you have, how many applications they wrote. We’ll set the demonstration up around them, so you’re looking at your agency and not ours.' })}`,
};
