// Product panels. Each one is drawn from a real screen of the NetEnroll
// platform (repo hoppwhistle), at the density that screen really has.
// Every name, number and company in them is made up. Totals add up on purpose:
// change a row and change its total.
const fig = (label, inner, cls = '') => `<figure class="panel ${cls}" role="img" aria-label="${label}. Sample data."><div aria-hidden="true">${inner}</div></figure>`;
const head = (title, right = '') => `<div class="p-head"><b>${title}</b><span>${right}</span></div>`;
const kpis = (list) => `<div class="p-kpis">${list.map(([l, v, s, c = '']) => `<div class="${c}"><span>${l}</span><b>${v}</b><small>${s}</small></div>`).join('')}</div>`;
const tag = (t, c = '') => `<i class="tag ${c}">${t}</i>`;
const table = (heads, rows, cls = '') => `<table class="p-table ${cls}"><thead><tr>${heads.map(([h, c = '']) => `<th class="${c}">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr class="${r.cls || ''}">${r.c.map((x, i) => `<td class="${heads[i][1] || ''}">${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

const funnel = (rows) => `<div class="funnel">${rows.map(([l, n, w]) => `<div><span>${l}</span><i><u style="width:${w}%"></u></i><b>${n}</b></div>`).join('')}</div>`;

const floorRows = [
  { c: ['Andre Coleman', tag('On call 8:14', 'gold'), 'Final Expense TV, Texas', '<em>Listen</em> <em>Whisper</em> <em>Join</em>', '9', '2'] },
  { c: ['Lauren Mitchell', tag('On call 3:41', 'gold'), 'Final Expense inbound, Ohio', '<em>Listen</em> <em>Whisper</em> <em>Join</em>', '11', '1'] },
  { c: ['Marcus Bell', tag('Available', 'ok'), 'Ready for a call', '', '8', '1'] },
  { c: ['Priya Nair', tag('Available', 'ok'), 'Ready for a call', '', '12', '3'] },
  { c: ['Keisha Grant', tag('Blocked', 'bad'), 'No licensed states recorded', '<em>Fix</em>', '0', '0'] },
  { c: ['Heather Lane', tag('Away'), 'Marked away for 12 minutes', '', '6', '1'] }];
export const routing = () => fig('How a call from Texas finds an agent: three agents are passed over for a stated reason and the call rings Marcus Bell', `
 ${head('Incoming call', '(214) 555-0160')}
 <div class="caller"><b>Texas</b><span>Final Expense TV campaign, 2:14 PM Central</span></div>
 <ul class="route"><li><b>Andre Coleman</b><span>On another call</span>${tag('Passed')}</li><li><b>Keisha Grant</b><span>Not licensed in Texas</span>${tag('Passed')}</li><li><b>Heather Lane</b><span>Shift starts at 3:00 PM</span>${tag('Passed')}</li><li class="win"><b>Marcus Bell</b><span>Licensed in Texas, on shift, phone connected, free</span>${tag('Ringing', 'ok')}</li></ul>
 <div class="p-foot">No one free? Send it to a menu, voicemail, an AI agent or an outside buyer.</div>`);

export const dialers = () => fig('Predictive dialer pacing: seven agents, two about to be free, dialing five numbers', `
 ${head('Predictive Dialer', 'Final expense callbacks')}
 ${kpis([['Agents', '7', 'on this campaign'], ['Talking', '5', 'right now'], ['Free soon', '2', 'in the next 20 seconds'], ['Dialing', '5', 'to reach 2 people', 'gold']])}
 <div class="lanes">${[['Priya Nair', 88, 'Talking 6:12'], ['Andre Coleman', 64, 'Talking 4:20'], ['Lauren Mitchell', 41, 'Talking 2:47'], ['Marcus Bell', 12, 'Wrapping up']].map(([n, w, s], i) => `<div><b>${n}</b><i><u style="width:${w}%" class="${i === 3 ? 'g' : ''}"></u></i><span>${s}</span></div>`).join('')}</div>`);

export const quote = () => fig('Final expense quote: plans ranked by monthly price with the benefit type, and the plans that declined with the reason', `
 ${head('Final expense quote', 'Age 70, Tennessee, $10,000')}
 <div class="chips"><i>Non-tobacco</i><i>COPD</i><i>Lisinopril, blood pressure</i></div>
 ${table([['Plan'], ['Benefit'], ['Monthly', 'n']], [
  { cls: 'win', c: ['<b>Sample Life, Plan A</b><small>Best level price</small>', tag('Level', 'ok'), '<b>$51.83</b>'] },
  { c: ['<b>Example Mutual, Select</b><small>Confirm oxygen use first</small>', tag('Level', 'ok'), '<b>$59.93</b>'] },
  { c: ['<b>Demo National, Easy Issue</b><small>Lowest price, waiting period applies</small>', tag('Graded', 'gold'), '<b>$46.94</b>'] },
  { cls: 'no', c: ['<b>Placeholder Life, Preferred</b><small>Declines COPD treated in the last 2 years</small>', tag('Declined', 'bad'), ''] }])}
 <div class="p-foot">Estimates. The carrier makes the final decision.</div>`);

export const followups = () => fig('Automatic follow-up sequences: new lead, missed live call, callback request, quote not closed and application pending requirements', `
 ${head('Follow-ups', 'Last 30 days')}
 <ul class="auto">${[
  ['New lead', 'Calls right away, texts if they agreed to texts, tries again, then emails.', '38 in progress'],
  ['Missed live call', 'Creates a callback task at once and texts the caller if they agreed.', '4 in progress'],
  ['Callback request', 'Puts it on the agent’s calendar and flags it if the time passes.', '11 in progress'],
  ['Quote not closed', 'Follows up the next day by call, text and email, and again that week.', '26 in progress'],
  ['Application pending requirements', 'Keeps the agent on what the carrier still needs.', '7 in progress'],
 ].map(([n, d, s]) => `<li><u class="sw"></u><div><b>${n}</b><span>${d}</span></div><small>${s}</small></li>`).join('')}</ul>`);

export const aiAgent = () => fig('An AI agent returns a missed call, qualifies the caller and transfers her to a licensed agent', `
 ${head('AI Callback Recovery', 'Missed at 6:52 PM, returned at 6:53 PM')}
 <ul class="chat"><li><b>AI agent</b><p>Hi, this is Alex with Your Agency. You called us a moment ago about final expense coverage. Is now still a good time?</p></li><li class="r"><b>Caller</b><p>Yes, it is.</p></li><li><b>AI agent</b><p>What state do you live in, and how old are you?</p></li><li class="r"><b>Caller</b><p>Georgia. I’m sixty-eight.</p></li><li><b>AI agent</b><p>Thank you. I have a licensed agent for Georgia free now. I’ll connect you.</p></li></ul>
 <div class="handoff"><span>Checked before dialing</span><b>Consent, do-not-call, calling hours</b><span>Transferred to</span><b>Priya Nair, licensed in Georgia</b></div>`);

export const review = () => fig('A graded sales call: a B minus, with the exact words that cost points and the coaching suggested', `
 ${head('Call review', 'Marcus Bell, 12:48')}
 <div class="grade"><b>B−</b><div>${funnel([['Opening', '92', 92], ['Discovery', '61', 61], ['Objections', '81', 81], ['Compliance', '100', 100]])}</div></div>
 <div class="moment"><small>2:16, discovery</small><p><b>Customer</b> “I don’t want my family to have to pay for everything.”</p><p><b>Agent</b> “Okay. So for ten thousand dollars you’re looking at…”</p><span>She told him why she called. He went to price. Ask who would be paying, and what happened that has her thinking about it.</span></div>
 <div class="p-foot">Next step: practice this moment, then check it on his next real calls.</div>`);

export const morgan = (src) => `<figure class="panel dark"><div class="vid"><img src="${src}" width="1000" height="563" loading="lazy" alt="Morgan, NetEnroll’s AI sales coach, on a video call"><div class="cap"><b>Morgan</b><span>AI sales coach</span></div></div><div class="vq" aria-hidden="true"><small>On this call, 2:16</small><p>“She said she didn’t want her family to pay for everything. What could you have asked her right there?”</p></div></figure>`;

export const reasons = () => fig('Why connected calls did not become applications, with what each reason cost', `
 ${head('Why calls didn’t sell', '544 calls, $17,136')}
 ${table([['Main reason'], ['Calls', 'n'], ['Cost', 'n']], [
  { c: ['<b>Price or budget</b><small>Mostly handling: price came before need</small>', '163', '$5,135'] },
  { c: ['<b>Wanted to think about it</b><small>Mostly handling: no callback set on 71</small>', '136', '$4,284'] },
  { c: ['<b>Didn’t qualify</b><small>Mostly the source: over the age limit</small>', '109', '$3,433'] },
  { c: ['<b>Didn’t know why they were calling</b><small>Mostly the source: one vendor sent 58</small>', '82', '$2,583'] },
  { c: ['<b>Everything else</b>', '54', '$1,701'] }])}`);

export const commissions = () => fig('Carrier commissions still owed to the agency, policy by policy', `
 ${head('Carrier commissions', 'Written in the last 90 days')}
 ${kpis([['Expected', '$22,791.10', 'on issued policies'], ['Received', '$18,522.89', 'from statements'], ['Still owed to you', '$4,268.21', '4 policies to chase', 'gold']])}
 ${table([['Policy'], ['What’s wrong', 'opt'], ['Expected', 'n opt'], ['Received', 'n opt'], ['Still owed', 'n']], [
  { c: ['<b>Barbara H.</b><small>Example Mutual</small>', tag('Nothing paid yet', 'bad'), '$1,457.94', '$0.00', '<b>$1,457.94</b>'] },
  { c: ['<b>Harold P.</b><small>Sample Life</small>', tag('Nothing paid yet', 'bad'), '$1,076.72', '$0.00', '<b>$1,076.72</b>'] },
  { c: ['<b>Linda S.</b><small>Example Mutual</small>', tag('Paid short', 'gold'), '$1,310.40', '$322.25', '<b>$988.15</b>'] },
  { c: ['<b>Raymond W.</b><small>Demo National</small>', tag('Nothing paid yet', 'bad'), '$745.40', '$0.00', '<b>$745.40</b>'] }])}`);

export const network = () => fig('Call vendors with what each one cost, what buyers paid and the margin left', `
 ${head('Call vendors', 'This month')}
 ${kpis([['Billed to buyers', '$45,320', '1,546 calls'], ['Cost of calls', '$29,009', 'vendor payouts'], ['Margin', '$16,311', '36.0% before phone costs', 'gold']])}
 ${table([['Vendor'], ['Calls', 'n'], ['Cost', 'n opt'], ['Billed', 'n opt'], ['Margin', 'n']], [
  { c: ['<b>TV Response Line</b>', '573', '$10,670', '$24,250', '<b class="up">$13,580</b>'] },
  { c: ['<b>Senior Direct Mail</b>', '505', '$10,100', '$13,530', '<b class="up">$3,430</b>'] },
  { c: ['<b>Digital Inbound</b><small>Costs more than it earns</small>', '468', '$8,239', '$7,540', '<b class="down">−$699</b>'] }])}`);

export const studio = () => fig('An owner describes a screen in plain English and gets a working preview to apply', `
 ${head('Agency Studio', 'Preview')}
 <div class="ask">“Give me a TV board for the floor: applications today by agent, and a countdown to the weekly bonus.”</div>
 <div class="tv"><div class="tv-h"><b>Applications today</b><span>Bonus closes in 1d 4h 12m</span></div>${[['Priya Nair', 3, 100], ['Andre Coleman', 2, 67], ['Marcus Bell', 1, 33], ['Lauren Mitchell', 1, 33]].map(([n, v, w]) => `<div class="tv-r"><span>${n}</span><i><u style="width:${w}%"></u></i><b>${v}</b></div>`).join('')}</div>
 <div class="next"><span>Undo any change later</span><u>Apply</u></div>`);

export const hiring = () => fig('Hiring pipeline from applied to onboarding', `
 ${head('Hiring', 'Licensed life agent, remote')}
 <div class="kan">${[['Applied', ['T. Alvarez, FL', 'J. Brooks, GA', 'M. Ellis, TX']], ['Screening', ['S. Okafor, NC', 'D. Reyes, TX']], ['Interview', ['C. Park, OH']], ['Onboarding', ['R. Tate, TN']]].map(([s, l]) => `<div><small>${s} <b>${l.length}</b></small>${l.map((x) => `<span>${x}</span>`).join('')}</div>`).join('')}</div>`);

/* Panels for the top of the inner pages. */
export const sources = () => fig('Cost per application by call source: TV costs more per call and less per application', `
 ${head('Cost per application', 'December')}
 ${table([['Call source'], ['Per call', 'n'], ['Closing', 'n'], ['Per application', 'n']], [
  { cls: 'win', c: ['<b>Final Expense TV</b><small>Highest price, best result</small>', '$45.00', '22.5%', '<b class="up">$200</b>'] },
  { c: ['<b>Live transfers</b>', '$30.00', '12.0%', '<b>$250</b>'] },
  { c: ['<b>Web leads</b>', '$22.00', '7.0%', '<b>$314</b>'] },
  { c: ['<b>Low-cost inbound</b><small>Lowest price, worst result</small>', '$15.00', '3.0%', '<b class="down">$500</b>'] }])}`);
export const liveFloor = () => fig('Live floor: each agent’s status, what they are doing and calls taken today', `
 ${head('Live floor', '46 calls today, 8 applications')}${table([['Agent'], ['Status'], ['Now', 'opt'], ['Calls', 'n']], floorRows.map((r) => ({ c: [`<b>${r.c[0]}</b>`, r.c[1], r.c[2], r.c[4]] })))}`);
export const agencyList = () => fig('Agencies in a network with calls, applications and cost per application for each', `
 ${head('Your agencies', 'This month')}
 ${table([['Agency'], ['Agents', 'n opt'], ['Calls', 'n'], ['Applications', 'n'], ['Per application', 'n opt']], [
  { c: ['<b>Cornerstone Benefits</b>', '24', '1,180', '177', '$207'] },
  { c: ['<b>Evergreen Life Agency</b>', '11', '520', '68', '$236'] },
  { c: ['<b>Heritage Senior Group</b>', '8', '390', '55', '$219'] },
  { c: ['<b>Summit Advisors</b><small>Joined this month</small>', '4', '96', '10', '$298'] }])}
 <div class="p-foot">Each agency sees only its own customers and numbers.</div>`);
export const arena = () => fig('Sales Arena standings for the week with applications and closing percentage', `
 ${head('Sales Arena', 'This week, 1 day left')}
 ${table([['Agent'], ['League'], ['Applications', 'n'], ['Closing', 'n']], [
  { cls: 'win', c: ['<b>1. Marcus Bell</b>', 'Champions', '23', '19.8%'] },
  { c: ['<b>2. Priya Nair</b><small>Up 4 places</small>', 'Champions', '21', '21.8%'] },
  { c: ['<b>3. Andre Coleman</b>', 'Champions', '17', '16.3%'] },
  { c: ['<b>4. Chloe Park</b><small>First month on the floor</small>', 'Rookie', '12', '14.1%'] }])}`);

/* The visitor types a name and picks a color; script.js paints it. */
export const brand = () => `<div class="brandbox" data-brand><div class="b-form"><label for="b-name">Your agency’s name</label><input id="b-name" type="text" maxlength="28" autocomplete="organization" placeholder="Cornerstone Life"><fieldset><legend>Your color</legend><div>${[['Navy', '#173a6b'], ['Green', '#17594a'], ['Burgundy', '#7a2036'], ['Purple', '#5b3a87'], ['Charcoal', '#33373f']].map(([n, c], i) => `<button type="button" data-c="${c}" aria-label="${n}" aria-pressed="${i === 0}" style="--c:${c}"></button>`).join('')}</div></fieldset><p>This stays in your browser.</p></div>
 <div class="b-out" style="--b:#173a6b" aria-live="polite"><div class="b-url">agents.<span data-url>cornerstonelife</span>.com</div><div class="b-app" ><div class="b-side"><b data-name>Cornerstone Life</b><span class="on">Today</span><span>Calls</span><span>CRM</span><span>Quote</span><span>Applications</span><span>Performance</span></div><div class="b-main"><b>Good morning, Marcus</b><div class="b-k"><div><span>Calls</span><b>8</b></div><div><span>Applications</span><b>2</b></div><div><span>Follow-ups due</span><b>5</b></div></div><ul><li><span>Call back Carol Simmons</span><u>Call</u></li><li><span>Finish Dan Ortiz’s application</span><u>Open</u></li><li><span>Quote saved for Ruth Bennett</span><u>Call</u></li></ul></div></div></div></div>`;
