import { SITE, PRODUCTS } from './facts.mjs';
import { call, steps, assist, quoter, wall, ledger, morgan, calc, floor, brands, film, ask, faq, tick, objections } from './modules.mjs';

const more = (href, t) => `<p class="more"><a href="${href}">${t}</a></p>`;
/* Everything the platform does, in the order an agency meets it. */
export const FEATURES = [
  { id: 'calls', name: 'Win the call', lead: 'Calls get answered, qualified and sent to the right agent.', list: [
    ['The Handshake', 'Our AI qualifies the caller, gets a yes and introduces your licensed agent.', '/handshake/'],
    ['Final Expense calls', 'People who saw a television ad and called about coverage.', '/insurance-calls'],
    ['Call routing', 'Calls go to an agent who is licensed in the caller’s state, signed in and free.'],
    ['Live floor', 'See who is talking, who is ready and who is away. Listen in on any call.'],
    ['Missed calls', 'Calls nobody could take go on a callback list with everything you need to return them.'],
    ['AI voice agents', 'Answer, qualify and pass calls to your team, day or night.']] },
  { id: 'phones', name: 'Phones and texting', lead: 'Your phone system is part of the same screen.', list: [
    ['Business phone', 'Make and take calls in the browser, with your own numbers and caller ID.'],
    ['Power dialer', 'Work a list without dialing by hand.'],
    ['Texting', 'Send and read texts next to the customer’s record.'],
    ['Voicemail', 'Greetings and messages for each agent and each shared number.'],
    ['Call menus and shared numbers', 'Send callers to the right team when they ring your main line.'],
    ['Do not call lists', 'Keep blocked numbers off your dialer.']] },
  { id: 'close', name: 'Close the sale', lead: 'Everything an agent needs while the customer is on the line.', list: [
    ['Agent Assist', 'The form fills in from the conversation, and answers to objections appear on screen.', '/agent-assist/'],
    ['Quoting', 'Carriers and prices side by side, matched to the customer’s health.', '/quoting/'],
    ['Sales playbook', 'Your scripts and answers, open during the call.'],
    ['Agreements', 'Send documents and collect signatures.']] },
  { id: 'customers', name: 'Keep the customer', lead: 'Nobody gets forgotten after the first call.', list: [
    ['Customer records', 'Calls, notes, quotes and applications in one history.'],
    ['Follow-ups', 'A list of who to call today, and who is overdue.'],
    ['Automations', 'Reminders and messages that go out on their own.'],
    ['Team chat', 'Ask a manager without leaving the call.']] },
  { id: 'applications', name: 'Track the business', lead: 'Know what was written and what still needs work.', list: [
    ['Applications', 'Every application, its carrier and where it stands.'],
    ['Policy center', 'What is waiting on a signature, a requirement or a decision.'],
    ['Commissions', 'What each agent has earned.'],
    ['Payroll', 'Pay your team from the same numbers.']] },
  { id: 'people', name: 'Make agents better', lead: 'Training that happens every week, for everyone.', list: [
    ['Morgan, your AI sales coach', 'Agents practice on Morgan, and Morgan coaches them.', '/coaching/'],
    ['Graded calls', 'Every recorded call gets a score and the reason for it.'],
    ['Recordings', 'Listen back, read the transcript and share the good ones.'],
    ['Sales Arena', 'Leaderboards and contests your team will want to win.'],
    ['Quotas', 'Set the goal and see who is on pace.'],
    ['Hiring', 'Move new agents from application to first call.']] },
  { id: 'network', name: 'Spend better on calls', lead: 'Know which publishers are worth your money.', list: [
    ['Call quality', 'Get your money back on bad calls, and see which publishers are worth it.', '/call-quality/'],
    ['Campaigns', 'Set states, hours, ages and how many calls you want.'],
    ['Publishers and buyers', 'Each one gets its own sign-in, calls and statement.'],
    ['Settlements', 'Who owes whom, call by call.'],
    ['Cost for each sale', 'What you spent to write every application.']] },
  { id: 'agency', name: 'Run the agency', lead: 'One place for your people, your numbers and your name.', list: [
    ['Your brand', 'Your logo, your colors and your web address.', '/solutions/networks/'],
    ['Teams and sub-agencies', 'Give each person the access their job needs.'],
    ['Reports', 'Agents, campaigns, states and carriers, ready to export.'],
    ['Connections', 'Send data to the other tools you use.']] },
];
const index = () => `<div class="index">${FEATURES.map((g) => `<div><h3><a href="/platform/#${g.id}">${g.name}</a></h3><ul>${g.list.map(([n, , h]) => `<li>${h ? `<a href="${h}">${n}</a>` : n}</li>`).join('')}</ul></div>`).join('')}</div>`;

const home = { path: '/', title: 'NetEnroll | AI that wins the call for your insurance agents', cls: 'home',
  description: 'NetEnroll’s AI answers and qualifies the caller, then introduces your licensed agent. Agent Assist, quoting, call quality and sales coaching in one insurance platform.',
  body: `<section class="hero"><div class="wrap"><div class="hero-copy"><h1><span>Our AI wins</span> <span>the first 30 seconds.</span> <span>Your agent closes the sale.</span></h1>
<p>It answers the call, qualifies the caller and introduces your licensed agent by name. Then NetEnroll helps your agent quote, apply and sell more every week.</p><p class="acts"><a class="btn" href="/demo">Request a demo</a><button class="btn ghost" type="button" data-film>Watch the film</button></p></div>
${call()}</div></section>
<section class="sec sky" id="handshake"><div class="wrap"><div class="head"><h2>We call&nbsp;it The&nbsp;Handshake</h2><p>Agents lose calls in the opening. They rush it, they fumble it, or they spend it finding out the caller was never a fit. So we took the opening off their hands.</p></div>${steps()}${more('/handshake/', 'How The Handshake works')}</div></section>
<section class="sec" id="assist"><div class="wrap"><div class="head"><h2>Your agent talks. The form fills itself in.</h2><p>Agent Assist listens to the call, writes down what the customer says and puts the right answer on screen when they hesitate.</p></div>${assist()}${more('/agent-assist/', 'More about Agent Assist')}</div></section>
<section class="sec sky" id="quote"><div class="wrap"><div class="head"><h2>The quote changes with her health</h2><p>Add a condition and watch the carriers move. Your agent sees who will cover her, from which day and for how much.</p></div>${quoter()}${more('/quoting/', 'More about quoting')}</div></section>
<section class="sec" id="carriers"><div class="wrap"><div class="head"><h2>All your carriers, side by side</h2><p>Quote the carriers your agency is appointed with from one screen.</p></div>${wall()}</div></section>
<section class="sec sky" id="quality"><div class="wrap"><div class="head"><h2>Stop paying for bad calls</h2><p>We check every call from your publishers against your qualification criteria and find the ones that don’t meet it, so you can get refunded. Then you spend that money on calls that sell.</p></div>${ledger()}${more('/call-quality/', 'More about call quality')}</div></section>
<section class="sec" id="coaching"><div class="wrap"><div class="head"><h2>Then we make your agents better at selling</h2><p>Morgan, your AI sales coach, shows your agent the sale they missed, tells them what to ask instead, then plays the customer until they get it right.</p></div>${morgan()}${more('/coaching/', 'More about coaching')}</div></section>
<section class="sec sky" id="worth"><div class="wrap"><div class="head"><h2>What is a better close rate worth to you?</h2><p>Put in your own numbers. You already paid for these calls.</p></div>${calc()}</div></section>
<section class="sec" id="everything"><div class="wrap"><div class="head"><h2>Run your whole agency from one place</h2><p>The phones, the quotes, the customers, the team and the money are in the same system, so nothing has to be typed twice.</p></div>${index()}${more('/platform/', 'See what each one does')}</div></section>
${film()}
${ask('Hear it on a call like yours', 'Tell us how many agents you have and where your calls come from. We’ll show you The Handshake with your own agency’s name in it.')}` };

const hero = (h, p, product = '') => `<section class="top"><div class="wrap"><h1>${h}</h1><div><p>${p}</p><p class="acts"><a class="btn" href="/demo${product ? '?product=' + product : ''}">Request a demo</a></p></div></div></section>`;
const facts = (h, list) => `<section class="sec"><div class="wrap split"><h2>${h}</h2><dl class="facts">${list.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div></section>`;
const next = (href) => { const i = PRODUCTS.findIndex((p) => p.href === href), n = PRODUCTS[(i + 1) % PRODUCTS.length]; return `<section class="next"><a class="wrap" href="${n.href}"><span>Next</span><b>${n.name}</b><em>${n.does}</em></a></section>`; };

const fHand = [['Does the caller know they are talking to AI?', 'Alex can say so at the start of the call, and some states require it. You approve the wording before Alex takes a single call.'], ['What happens if the caller doesn’t qualify?', 'The call ends politely and never reaches your agent. You still get the recording and the reason.'], ['What if nobody is free?', 'The caller goes on your callback list with everything Alex learned, or to another team you choose.'], ['Can Alex sell insurance?', 'No. Alex qualifies and introduces. Quotes, recommendations and applications are handled by your licensed agent.']];
const handshake = { path: '/handshake/', title: 'The Handshake: AI that introduces your agent | NetEnroll', description: 'Our AI answers the call, qualifies the caller, asks for 15 minutes and introduces your licensed agent, so the first 30 seconds are already won.', faq: fHand,
  body: `${hero('Your agent gets a proper introduction on every call', 'The Handshake is a live introduction. Our AI talks to the caller first, makes sure they are a fit, gets a yes and presents your agent the way a good receptionist presents a specialist.', 'handshake')}
<section class="sec sky tight"><div class="wrap">${call()}</div></section>
<section class="sec sky"><div class="wrap"><div class="head"><h2>Three things happen before your agent says hello</h2></div>${steps()}</div></section>
${facts('What you control', [['Who counts as qualified', 'States, ages, living situation and anything else you need to know before a call is worth an agent’s time.'], ['What Alex says', 'The name of your agency, the questions, the order they come in and the words used to introduce each agent.'], ['Who gets the call', 'An agent who is licensed in that state, signed in and free. You set who comes first.'], ['What the agent sees', 'The caller’s name, age, state and answers are on screen before the introduction is over.']])}
${faq(fHand)}${ask('Hear it say your agency’s name', 'On the demo, we’ll show you an introduction using one of your agents and the questions you would want asked.', 'handshake')}${next('/handshake/')}` };

const agentAssist = { path: '/agent-assist/', title: 'Agent Assist: help during the sales call | NetEnroll', description: 'Agent Assist fills in the application from the conversation and shows your agent what to say when a customer objects.',
  body: `${hero('Your agents should be listening, not typing', 'Agent Assist follows the conversation and does the paperwork. When the customer hesitates, it puts the next thing to say on the screen.', 'agent-assist')}
<section class="sec sky tight"><div class="wrap">${assist()}</div></section>
${facts('On every call', [['The form fills in', 'Names, dates, health conditions, medications and beneficiaries go into the right boxes. Your agent checks them and moves on.'], ['Objections get an answer', 'The answers are yours. Write them once in the sales playbook and they show up when a customer needs to hear them.'], ['The quote starts itself', 'Age, state and health carry over to quoting, so nobody types them again.'], ['The notes are written', 'When the call ends, the summary is already on the customer’s record.']])}
<section class="sec sky"><div class="wrap"><div class="head"><h2>When they hesitate, your agent has an answer</h2><p>These are examples. Yours come from your own playbook.</p></div>${objections()}</div></section>
${ask('Watch it work on a real sale', 'Bring your toughest objection. We’ll show you how it looks on your agent’s screen.', 'agent-assist')}${next('/agent-assist/')}` };

const fQuote = [['Which carriers can I quote?', 'The carriers your agency is appointed with. Tell us which ones you write and we’ll confirm what is available.'], ['Does this approve the customer?', 'No. It shows which plans fit the health answers your agent entered. The carrier sets the final price and makes the decision.'], ['What does “waiting period” mean?', 'The policy pays less than the full amount if the customer dies of natural causes in the first years. Your agent can see that before they recommend it.']];
const quoting = { path: '/quoting/', title: 'Final expense quoting that follows the customer’s health | NetEnroll', description: 'Compare final expense carriers side by side. Add a health condition or medication and see the carriers, prices and waiting periods change.', faq: fQuote,
  body: `${hero('Write it with the right carrier the first time', 'The cheapest carrier for a healthy person is often the wrong one for someone with diabetes. NetEnroll checks conditions and medications against each carrier’s rules while your agent is still on the phone.', 'quote')}
<section class="sec sky tight"><div class="wrap">${quoter()}</div></section>
<section class="sec"><div class="wrap"><div class="head"><h2>All your carriers, side by side</h2><p>No more opening one website after another while the customer waits.</p></div>${wall()}</div></section>
${facts('What your agent sees', [['The price', 'Monthly cost for the amount of coverage the customer asked about, lowest first.'], ['When coverage starts', 'Whether the full amount pays from day one or after a waiting period.'], ['What medications mean', 'Enter the medication and NetEnroll asks what it is for, because the reason is what the carrier cares about.'], ['What to ask next', 'If an answer is missing, your agent gets the question to ask.']])}
${faq(fQuote)}${ask('Try it on your hardest case', 'Bring a real health history, without the name. We’ll quote it together.', 'quote')}${next('/quoting/')}` };

const fQual = [['Who asks the publisher for the refund?', 'You do, or your account manager does. NetEnroll gives you the list, the reason for each call and the recording to send with it.'], ['Can I change what counts as a bad call?', 'Yes. The rules are the ones you agreed with each publisher: length, state, age, duplicates and hours.'], ['Do publishers see this?', 'Each publisher can have a sign-in that shows their own calls and results, and nobody else’s.']];
const quality = { path: '/call-quality/', title: 'Get your money back on bad calls | NetEnroll', description: 'NetEnroll finds the publisher calls that don’t meet your qualification criteria, so you can get refunded and spend that money on calls that sell.', faq: fQual,
  body: `${hero('Get your money back on bad calls', 'NetEnroll checks every call from your publishers against your qualification criteria. You see the ones that don’t meet it, with the reason and the recording, so you can get refunded and spend the money on calls that sell.', 'call-quality')}
<section class="sec tight"><div class="wrap">${ledger()}</div></section>
${facts('Calls that don’t meet your criteria', [['Too short', 'The caller hung up before anything happened.'], ['Outside your states', 'Nobody on your team is licensed where the caller lives.'], ['The same caller again', 'You already paid for this person.'], ['Wrong person', 'They are outside the ages you asked for, or they called about something else.'], ['After hours', 'The call came in when you said you were closed.']])}
<section class="sec sky"><div class="wrap split"><h2>Then you know where to spend</h2><div class="prose"><p>Call volume tells you who sends the most. It doesn’t tell you who sends calls that turn into applications.</p><p>NetEnroll follows each call through to the sale, so you can see what every publisher really costs you for each application. Give more to the ones that work. Cut the rest before the next invoice.</p></div></div></section>
${faq(fQual)}${ask('Find out what bad calls cost you', 'Tell us who you buy from and what you agreed on. We’ll show you what you could be getting back.', 'call-quality')}${next('/call-quality/')}` };

const fCoach = [['Is Morgan a real person?', 'No. Morgan is an AI coach you talk to on video, out loud, the way you would with a manager.'], ['What do agents practice?', 'Openings, objections, health questions, closing and the calls they have been losing.'], ['Can managers see how it’s going?', 'Yes. You can see who practiced, how they scored and what to work on with them.']];
const coaching = { path: '/coaching/', title: 'AI sales coaching for insurance agents | NetEnroll', description: 'Morgan, NetEnroll’s AI sales coach, plays the customer, then coaches your agent. Every recorded call is graded so training starts where sales are lost.', faq: fCoach,
  body: `${hero('Every agent gets a sales coach', 'Most agents get trained once and then learn by losing calls. Morgan practices with them every week and tells them exactly what to do differently.', 'coaching')}
<section class="sec sky tight"><div class="wrap">${morgan()}</div></section>
<section class="sec"><div class="wrap"><div class="head"><h2>How an agent gets better</h2></div><ol class="loop"><li><h3>Their calls are graded</h3><p>Every recorded call gets a score, so you know who is losing sales and where in the call it happens.</p></li><li><h3>Morgan plays the customer</h3><p>The agent practices that exact moment out loud, with a customer who pushes back.</p></li><li><h3>Morgan coaches</h3><p>What worked, what didn’t and the words to try next time.</p></li><li><h3>They try it on a real call</h3><p>The next calls are graded too. You can see whether it stuck.</p></li></ol></div></section>
<section class="sec sky"><div class="wrap"><div class="head"><h2>What that is worth</h2></div>${calc()}</div></section>
${faq(fCoach)}${ask('Practice with Morgan yourself', 'Get on a demo and sell to Morgan. You’ll know in five minutes whether your team needs this.', 'coaching')}${next('/coaching/')}` };

const fCalls = [['Are these web leads?', 'No. These are phone calls. Someone saw a television ad about final expense coverage and picked up the phone.'], ['Can I choose my states and hours?', 'Yes. Tell us where you are licensed, when your agents are working and how many calls you can handle.'], ['What does a call cost?', 'It depends on how many calls you want, your states and what counts as a good call. You’ll have the price and the rules in writing before you start.'], ['What if a call is bad?', 'It is checked against the rules you agreed to. Calls that break them are flagged for a refund.'], ['Can calls go to the phone system I already have?', 'Yes. Calls can go to your own numbers or straight into NetEnroll.']];
const calls = { path: '/insurance-calls', title: 'Final Expense inbound calls from TV ads | NetEnroll', description: 'Buy inbound Final Expense calls from people who saw a television ad. Choose your states, hours and volume, with The Handshake on every call.', faq: fCalls,
  body: `${hero('They saw the ad. They picked up the phone.', 'Final Expense calls from people who watched a television commercial and dialed in to ask about coverage. You choose the states, the hours and how many you can handle.', 'live-calls')}
<section class="sec sky" id="how-it-works"><div class="wrap"><div class="head"><h2>From the living room to your agent</h2></div><ol class="path"><li><h3>The ad runs on TV</h3><p>A Final Expense commercial plays on streaming television.</p></li><li><h3>They call the number</h3><p>Nobody filled in a form and nobody called them first.</p></li><li><h3>Alex picks up</h3><p>Our AI qualifies the caller and gets a yes.</p></li><li><h3>Your agent is introduced</h3><p>A licensed agent who is free and covers that state takes it from there.</p></li></ol></div></section>
<section class="sec sky tight"><div class="wrap">${call()}</div></section>
<section class="sec" id="pricing"><div class="wrap split"><h2>You set the order</h2><dl class="facts"><div><dt>States</dt><dd>Only the ones your agents are licensed in.</dd></div><div><dt>Hours</dt><dd>Only when your agents are at their phones.</dd></div><div><dt>Volume</dt><dd>As many as your team can answer. Turn it up or down.</dd></div><div><dt>What counts</dt><dd>The length, age and other rules a call has to meet before you pay for it.</dd></div><div><dt>Price</dt><dd>Agreed in writing before the first call. <a href="/demo?product=live-calls">Ask for current pricing</a>.</dd></div></dl></div></section>
${faq(fCalls).replace('class="sec faq"', 'class="sec faq" id="faq"')}${ask('Tell us how many calls you can take', 'Give us your states, your hours and your team size. We’ll tell you what is available now.', 'live-calls')}${next('/insurance-calls')}` };

const platform = { path: '/platform/', title: 'The NetEnroll platform: everything an insurance agency runs on', description: 'Every part of NetEnroll: calls, phones, Agent Assist, quoting, customers, applications, coaching, publishers, commissions and your own brand.',
  body: `${hero('Everything an insurance agency runs on', 'One sign-in for your agents, your managers and your partners. Use all of it, or start with the part that is costing you the most.')}
<section class="sec sky tight"><div class="wrap plat"><nav aria-label="On this page"><ul>${FEATURES.map((g) => `<li><a href="#${g.id}">${g.name}</a></li>`).join('')}</ul></nav>
<div>${FEATURES.map((g) => `<section id="${g.id}"><h2>${g.name}</h2><p class="plat-lead">${g.lead}</p><dl>${g.list.map(([n, d, h]) => `<div><dt>${h ? `<a href="${h}">${n}</a>` : n}</dt><dd>${d}</dd></div>`).join('')}</dl></section>`).join('')}</div></div></section>
${ask('Start with your biggest problem', 'Tell us what you would fix first and we’ll show you that part, not a tour of everything.')}` };

const sol = (slug, title, description, h, p, rest, askH, askP) => ({ path: `/solutions/${slug}/`, title, description, body: hero(h, p) + rest + ask(askH, askP) });
const agencies = sol('agencies', 'For insurance agency owners | NetEnroll', 'Turn more of the calls you already buy into sales, get refunds on the bad ones and keep training every agent.', 'More sales from the calls you already buy', 'You don’t need more calls until you are closing the ones you have. NetEnroll fixes the opening, the quote, the follow-up and the training, and tells you which publishers are wasting your money.',
  `<section class="sec sky tight"><div class="wrap">${calc()}</div></section>
${facts('Where the money goes, and how to get it back', [['In the first 30 seconds', '<a href="/handshake/">The Handshake</a> qualifies the caller and introduces your agent, so nobody fumbles the opening.'], ['On the wrong carrier', '<a href="/quoting/">Quoting</a> follows the customer’s health, so applications don’t come back declined for something you could have asked.'], ['On bad calls', '<a href="/call-quality/">Get your money back</a> when a publisher’s call doesn’t meet your criteria.'], ['On agents who stopped improving', '<a href="/coaching/">Morgan</a> practices with every agent, every week.']])}
<section class="sec"><div class="wrap"><div class="head"><h2>Know which publishers to keep</h2></div>${ledger()}</div></section>`, 'See it with your numbers', 'Bring your call volume, your close rate and what you pay. We’ll work through it with you.');
const agents = sol('agents', 'For licensed insurance agents | NetEnroll', 'Calls that are already qualified, forms that fill themselves in, quotes that match the customer’s health and a coach who helps you close.', 'Pick up calls that are ready for you', 'The caller is qualified, they said yes and they already know your name. Everything you need for the next 15 minutes is on one screen.',
  `<section class="sec sky tight"><div class="wrap">${assist()}</div></section>
${facts('After the call', [['Your callbacks are waiting', 'Everyone you promised to call, in order, with the notes from last time.'], ['Your applications are tracked', 'You can see what is approved, what is pending and what needs a signature.'], ['Your coach is ready', 'Lost one you should have closed? Practice it with Morgan before the next call.']])}
<section class="sec sky"><div class="wrap"><div class="head"><h2>Quote every carrier without putting her on hold</h2></div>${quoter()}</div></section>
<section class="sec sky"><div class="wrap split"><h2>Ready to take calls?</h2><div class="prose"><p>Create an agent account to get started, or sign in if your agency already uses NetEnroll.</p><p class="acts"><a class="btn" href="${SITE.create}">Create an agent account</a><a class="btn ghost" href="${SITE.signIn}">Sign in</a></p></div></div></section>`, 'Run a team of agents?', 'We’ll show you what it looks like from both sides, yours and theirs.');
const centers = sol('call-centers', 'For insurance call centers | NetEnroll', 'See every agent and every call as it happens, send callers to licensed agents who are free and measure sales, not just minutes.', 'See every seat while it’s happening', 'Who is talking, who is ready and who needs help. NetEnroll puts the whole floor on one screen and sends each call to an agent who can take it.',
  `<section class="sec sky tight"><div class="wrap">${floor()}</div></section>
${facts('On your floor', [['Calls go to someone who can take them', 'Licensed in the state, signed in and free. Nobody else’s phone rings.'], ['Agents start with a yes', '<a href="/handshake/">The Handshake</a> opens every call, so a new agent sounds as good as your best one.'], ['Managers can listen in', 'Join any live call without the customer hearing you.'], ['Calls you miss come back', 'They go on a callback list in order, with the number and the reason they called.'], ['You measure sales', 'Cost for each application by campaign, by agent and by publisher.']])}
<section class="sec sky"><div class="wrap"><div class="head"><h2>Train the whole floor at once</h2><p>Morgan can practice with every agent on the same afternoon.</p></div>${morgan()}</div></section>`, 'Show us your floor', 'Tell us how many seats you run and which campaigns they work.');
const networks = sol('networks', 'For IMOs, FMOs and insurance networks | NetEnroll', 'Give every agency under you the same platform with your brand on it, and see production across your whole network.', 'Give every agency under you an edge, with your name on it', 'Your agencies sign in to your brand, at your web address. You see production across all of them.',
  `<section class="sec sky tight"><div class="wrap">${brands()}</div></section>
${facts('What your network gets', [['A reason to stay', 'The Handshake, Agent Assist, quoting and Morgan, offered by you.'], ['Separate agencies', 'Each agency sees its own people, customers and numbers. You see all of them.'], ['Calls for everyone', 'Buy calls once and share them across agencies by state, hours and capacity.'], ['Help getting started', 'We set up your brand and bring your agencies on with you.']])}`, 'Talk about your network', 'Tell us how many agencies and agents you support, and how you want it to look.');

const radios = (name, legend, opts) => `<fieldset><legend>${legend}</legend><div class="opts">${opts.map((o) => `<label><input type="radio" name="${name}" value="${o}"><span>${o}</span></label>`).join('')}</div><p class="err" id="e-${name}" hidden></p></fieldset>`;
const field = (name, label, type, auto, extra = '') => `<p class="fld"><label for="d-${name}">${label}</label><input id="d-${name}" name="${name}" type="${type}" autocomplete="${auto}" aria-describedby="e-${name}"${extra}><span class="err" id="e-${name}" hidden></span></p>`;
const demo = { path: '/demo', title: 'Request a NetEnroll demo', cls: 'demo', description: 'See NetEnroll with your own agency in mind. Tell us about your agents and your calls and we’ll set up a live demo.',
  body: `<section class="demo-sec"><div class="wrap demo-grid"><div class="demo-copy"><h1>See it with your agency in mind</h1><p>Answer a few questions and we’ll call to set a time. The demo is live and built around how your agency works.</p>
<h2>What you’ll see</h2><ul class="ticks"><li>${tick}The Handshake, introducing one of your agents by name</li><li>${tick}A quote for the customers you sell to</li><li>${tick}Which of your calls you could get refunded</li><li>${tick}Morgan, coaching in real time</li></ul>
<p class="demo-tel">Rather talk now? <a href="${SITE.phoneHref}">${SITE.phone}</a></p></div>
<div class="demo-card"><p class="ctx" id="product-context" hidden></p><form id="demo-form" action="/api/demo-request" method="post" novalidate>
<div class="d-cols"><div>${radios('agents', 'How many agents do you have?', ['Just me', '2 to 10', '11 to 50', 'More than 50'])}
${radios('calls', 'Where do most of your calls come from?', ['TV or radio', 'Live transfers', 'Leads we dial', 'A mix', 'We sell calls'])}
${radios('goal', 'What would you fix first?', ['Closing rate', 'Cost per application', 'Missed calls and follow-up', 'Commission tracking', 'Too many systems', 'Running several agencies'])}</div>
<div><div class="two">${field('name', 'Your name', 'text', 'name')}${field('agency', 'Agency name', 'text', 'organization')}${field('email', 'Email', 'email', 'email')}${field('phone', 'Phone', 'tel', 'tel')}</div>
${radios('when', 'When should we call?', ['Mornings', 'Afternoons', 'Evenings', 'Any time'])}
<p class="fld"><label for="d-notes">Anything else we should know? (optional)</label><textarea id="d-notes" name="notes" rows="2" maxlength="2000"></textarea></p></div></div>
<p class="hp" aria-hidden="true"><label>Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label></p>
<div class="fail" id="f-fail" role="alert" hidden><b>Your request was not sent.</b> <span id="f-why"></span> Your answers are still here. Try again, or call <a href="${SITE.phoneHref}">${SITE.phone}</a>.</div>
<button class="btn wide" type="submit">Request a demo</button>
<p class="small">We use this to contact you about your request. See our <a href="/privacy">privacy policy</a>.</p></form>
<div class="done" id="f-done" tabindex="-1" hidden>${tick}<h2>We have your request</h2><p>Someone from NetEnroll will contact you to set a time.</p><p>Your reference is <b id="f-ref"></b>.</p></div></div></div></section>` };

export const pages = [home, platform, handshake, agentAssist, quoting, quality, coaching, calls, agencies, agents, centers, networks, demo];
