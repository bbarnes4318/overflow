import { shot, btn, more, map, SAMPLE } from '../ui.mjs';
import { closing } from '../layout.mjs';
import { solutions, demoFor } from '../products.mjs';
const steps = [
  ['ring', 'm-ring', 'Carol’s call rings', 'She saw a TV commercial and dialed the number. NetEnroll rings agents who are licensed in her state and free right now, and shows who is calling before anyone says hello.', 'Incoming call card: Carol Simmons, calling from Tennessee on the TV campaign, with Answer and Decline buttons'],
  ['oncall', 'm-oncall', 'Your agent knows what to say', 'The script moves with the conversation. Answers go straight onto Carol’s record, and the reply to “I need to think about it” is one tap away.', 'Live call screen with the sales script in the middle, customer answers on the left and a list of objections on the right'],
  ['oncall-quote', 'm-quote', 'They quote her on the same call', 'Age, state, health and medications go in once. NetEnroll compares final expense plans and shows which ones she qualifies for, with the monthly price.', 'Quote tab open during a live call, with final expense plans ranked by monthly premium'],
  ['apps', 'm-apps', 'The application stays in sight', 'The application is recorded before the call is wrapped up. If the carrier asks for something, it moves to the top of the list with the agent’s name on it.', 'Applications list showing what each application needs next'],
  ['comm', 'm-comm', 'The commission gets checked', 'When the policy is issued, NetEnroll works out what the carrier should pay and compares it with what arrives. If it is short, you know which policy and by how much.', 'Carrier commissions screen showing the amount still owed and the policies to chase'],
];
const brands = [['NetEnroll', '#0bb27c', 'today'], ['Bluewater Senior', '#1459c4', 'wl-blue'], ['Cardinal Life Group', '#a81a30', 'wl-red'], ['Fairlawn Agency', '#16161a', 'wl-black']];
const swaps = [
  ['Business phones, dialer and call recording', '/products/connect/', 'Connect', 'Browser and mobile calling, power dialing, voicemail, call menus, texting'],
  ['A separate final expense quoting tool', '/products/quote/', 'Quote', 'Underwriting and pricing inside the call'],
  ['A general CRM that doesn’t know insurance', '/products/crm/', 'Insurance CRM', 'Prospects, policyholders, callbacks and imported leads'],
  ['Call tracking, routing and buyer invoices', '/products/call-network/', 'Call Network', 'Campaigns, tracking numbers, publishers, buyers and returns'],
  ['Call review and sales training', '/products/coaching/', 'Coaching', 'Graded calls, coaching plans and practice calls'],
  ['Commission spreadsheets', '/products/commissions/', 'Commissions', 'Expected, received, short paid and charged back'],
  ['Applicant tracking and onboarding', '/products/recruiting/', 'Recruiting', 'Careers page, screening, interviews, offers and checklists'],
  ['Leaderboards, contests and spreadsheets of results', '/performance/', 'Performance', 'Live floor, reports and the Sales Arena'],
];
export default {
  path: '/', og: 'home', title: 'NetEnroll | The Operating Platform for Insurance Agencies',
  description: 'NetEnroll brings insurance agencies live inbound calls and runs the phones, quoting, CRM, coaching and commissions, so owners see what every call cost and what it earned.',
  body: `
<section class="hero"><div class="wrap hero-in"><div><h1><span>Write more policies.</span> <span>Account for every dollar.</span></h1>
<p class="lead">NetEnroll is the operating platform for life and final expense agencies. It brings in live calls, runs your phones, quoting, CRM, coaching and commissions, and shows you what every call cost and what it earned.</p>
<div class="acts">${btn('/demo', 'Request a demo')}${more('#one-call', 'Follow one call through NetEnroll')}</div>
<p class="who">For agency owners, insurance call centers, IMOs, FMOs and independent agents.</p></div>
${shot('c-hero', 'NetEnroll’s owner screen: 157 inbound calls, 12.9% closing and cost per application across the top, with 22 agents below, six of them on a call', { m: 'm-today', eager: true, caption: 'The owner’s screen in NetEnroll, with sample data', sizes: '(max-width:640px) 310px, (max-width:960px) 96vw, 1080px' })}
</div></section>

<section class="sec" id="net-return"><div class="wrap"><div class="head two"><h2>See where the money is going while you can still change it.</h2><p>Every call in NetEnroll carries its cost, its source, its agent and its result. The platform adds them up and puts the expensive problems at the top of your screen.</p></div>
<div class="find"><div><p class="fig">$2,098<span>for one application, from one lead source</span></p><h3>Find the lead source that isn’t paying for itself</h3><p>Call Audit compares every source on what an application really costs you. When one falls behind, it says so and hands you the calls.</p>${more('/performance/', 'How performance works')}</div>${shot('c-findings', 'Call Audit finding: one lead source costs 13 times the average per application, with a button to review its calls', { m: 'm-audit' })}</div>
<div class="find"><div><p class="fig">$3,330<span>spent on calls long enough to sell that didn’t</span></p><h3>Learn why good calls didn’t become applications</h3><p>AI reads the transcripts of calls that ran long enough to sell, then sorts them by reason: price, health, already covered, wants a callback, or a step your agent missed.</p>${more('/products/coaching/', 'Turn the reasons into coaching')}</div>${shot('c-why', 'Chart of the reasons calls did not convert, led by price, not interested and didn’t qualify', { m: 'm-why' })}</div>
<div class="find" id="commission-check"><div><p class="fig">$15,108<span>owed by carriers on policies already issued</span></p><h3>Collect what carriers still owe you</h3><p>NetEnroll compares each issued policy with what the carrier paid. Missing and short payments are listed by policy, carrier and agent.</p>${more('/products/commissions/', 'See commission tracking')}</div>${shot('c-comm', 'Commission summary: $15,108 still owed on issued policies, with four policies to chase', { m: 'm-comm' })}</div>
<p class="note">Figures and screens show sample data for a fictional agency.</p></div></section>

<section class="sec deep" id="one-call"><span id="closing-room"></span><div class="wrap"><div class="head"><h2>One call, from the first ring to the commission.</h2><p>Most agencies lose track of a sale somewhere between the phone, the quoting tool, the carrier site and the spreadsheet. In NetEnroll it stays one record the whole way.</p></div>
<div class="trail" data-trail><ol>${map(steps, ([img, m, t, p, alt], i) => `<li><button type="button" aria-expanded="${i === 1}" aria-controls="step-${i}">${t}</button><div class="say" id="step-${i}"${i === 1 ? '' : ' hidden'}><p>${p}</p>${shot(img, alt, { m })}</div></li>`)}</ol>
<div class="stage">${map(steps, ([img, , , , alt], i) => shot(img, alt, { cls: img === 'ring' ? 'portrait' : '' }).replace('<figure class="screen ', `<figure${i === 1 ? '' : ' hidden'} class="screen `))}<p class="note">${SAMPLE}. Carol is not a real customer.</p></div></div></div></section>

<section class="sec green" id="pricing"><span id="live-floor"></span><div class="wrap airtime"><div><h2>Final Expense calls from people who saw the commercial and picked up the phone.</h2>
<p class="lead" style="margin-top:18px;max-width:600px">We sell Final Expense CTV inbound calls directly to licensed agents and agencies. The viewer decides to call, so your agents start with a person who wants to talk about coverage.</p>
<ol class="clock"><li><b>2:14 pm</b><span>A Final Expense commercial airs on connected TV</span></li><li><b>2:16 pm</b><span>A viewer in Tennessee dials the number on the screen</span></li><li><b>2:16 pm</b><span>NetEnroll rings an agent licensed in Tennessee</span></li><li><b>2:17 pm</b><span>Your agent is on the call</span></li></ol>
<div class="acts">${btn(demoFor('live-calls'), 'Ask about call availability', 'dark')}${more('/inbound-calls/', 'How the calls work')}</div><p class="note">Times show an example call. Volume depends on states, hours and campaign.</p></div>
${shot('ring', 'Incoming call card in NetEnroll showing the caller, her state and the TV campaign', { sizes: '(max-width:640px) 320px, 460px' })}</div></section>

<section class="sec" id="proving-ground"><div class="wrap split start"><div><h2>Coach every agent from their own calls.</h2><p>NetEnroll grades calls against your script and your rules, finds the step each agent misses most, and gives them a practice call to work on it. You walk into the one-on-one with the recording already open.</p><p>Owners can also turn on live video coaching with Morgan, the AI sales coach, who goes over a call with the agent right after it ends.</p><div class="acts">${more('/products/coaching/', 'See coaching')}</div></div>
${shot('c-coach', 'Coaching view for one agent: call quality, closing, the step he misses most and what to practice', { m: 'm-prio', caption: SAMPLE })}</div></section>

<section class="sec mist" id="private-label"><div class="wrap split"><div><h2>Run it under your own brand.</h2><p>Your logo, your colors and your web address. Your agents, call buyers and downline agencies sign in to your platform, and invitations and password emails link there too.</p>
<div class="swatches" data-pick="brand" role="group" aria-label="Show the platform in an example brand">${map(brands, ([n, c], i) => `<button type="button" aria-pressed="${i === 1}" style="--c:${c}"><i></i>${n}</button>`)}</div>
<div class="acts">${more('/solutions/networks/', 'White label for IMOs and networks')}</div></div>
<div>${map(brands, ([n, , img], i) => `<div data-view-of="brand"${i === 1 ? '' : ' hidden'}>${shot(img, `The same NetEnroll screen in the ${n} brand`)}</div>`)}<p class="note">Example brands. The agencies shown are fictional.</p></div></div></section>

<section class="sec"><span id="callback-recovery"></span><span id="call-network"></span><div class="wrap split start"><div><h2>Replace eight separate tools with one platform.</h2><p>Each extra system is another login, another bill and another place for a customer to get lost. NetEnroll keeps the work and the numbers together, so the report at the end of the month matches what happened on the phones.</p><div class="acts">${more('/platform/', 'See the whole platform')}</div></div>
<table class="swap"><caption class="sr">What NetEnroll covers</caption><thead><tr><th scope="col">What agencies buy separately</th><th scope="col">In NetEnroll</th></tr></thead><tbody>${map(swaps, ([a, h, b, c]) => `<tr><th scope="row">${a}</th><td><a href="${h}">${b}</a><span>${c}</span></td></tr>`)}</tbody></table></div></section>

<section class="sec tight" style="padding-top:0"><div class="wrap"><h2 style="margin-bottom:34px">Start with the way you work.</h2><div class="roles">${map(solutions, (s) => `<a href="/solutions/${s.slug}/"><h3>${s.name}</h3><p>${s.line}</p></a>`)}</div></div></section>
${closing()}`,
};
