// Product panels. Each one is drawn from a real screen of the NetEnroll
// platform (repo hoppwhistle), at the density that screen really has.
// Every name, number and company in them is made up. Totals add up on purpose:
// change a row and change its total.
const fig = (label, inner, cls = '') => `<figure class="panel ${cls}" role="img" aria-label="${label}. Sample data."><div aria-hidden="true">${inner}</div></figure>`;
const head = (title, right = '') => `<div class="p-head"><b>${title}</b><span>${right}</span></div>`;
const kpis = (list) => `<div class="p-kpis">${list.map(([l, v, s, c = '']) => `<div class="${c}"><span>${l}</span><b>${v}</b><small>${s}</small></div>`).join('')}</div>`;
const tag = (t, c = '') => `<i class="tag ${c}">${t}</i>`;
const table = (heads, rows, cls = '') => `<table class="p-table ${cls}"><thead><tr>${heads.map(([h, c = '']) => `<th class="${c}">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr class="${r.cls || ''}">${r.c.map((x, i) => `<td class="${heads[i][1] || ''}">${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

const NAV = { owner: ['Today', 'Reports', 'Calls', 'Call Audit', 'CRM', 'Applications', 'Carrier Commissions', 'Team', 'Call Network', 'Agencies', 'Hiring', 'Studio'], manager: ['Today', 'Live Floor', 'Calls', 'Call Audit', 'CRM', 'Follow-ups', 'Automations', 'AI Agents', 'Sales Playbook', 'Performance', 'Live Coaching', 'Sales Arena'], agent: ['Work', 'Customers', 'Calls', 'Performance'] };
const shell = (role, on, title, body) => `<div class="app"><div class="a-side"><div class="a-brand">Your Agency</div>${NAV[role].map((n) => `<span class="${n === on ? 'on' : ''}">${n}</span>`).join('')}</div><div class="a-main"><div class="a-top"><b>${title}</b><span class="a-search">Search customers, calls, policies</span></div><div class="a-body">${body}</div></div></div>`;

const bars = [[3,3],[4,5],[4,4],[5,6],[4,6],[6,6],[4,5],[6,8],[6,7],[7,9],[6,9],[7,7],[8,10],[8,11]];
const chart = `<div class="chart">${bars.map(([a, b]) => `<i style="--a:${a / 12 * 100}%;--b:${b / 12 * 100}%"></i>`).join('')}</div><div class="axis"><span>Dec 1</span><span>Dec 7</span><span>Dec 14</span><span>Dec 21</span><span>Dec 28</span></div>`;
const funnel = (rows) => `<div class="funnel">${rows.map(([l, n, w]) => `<div><span>${l}</span><i><u style="width:${w}%"></u></i><b>${n}</b></div>`).join('')}</div>`;

const reports = () => shell('owner', 'Reports', 'Reports and analytics', `
 ${kpis([['Applications', '96', '78 the period before'], ['Annual premium submitted', '$118,560', '$1,235 per application'], ['Inbound closing', '15.0%', '96 of 640 answered'], ['Call spend', '$20,160', '640 answered calls'], ['Cost per application', '$210', '$252 the period before', 'gold']])}
 <div class="a-two"><div class="box">${head('Submitted applications', 'Solid: this period')}${chart}</div><div class="box">${head('From call to application')}${funnel([['Offered', '960', 100], ['Answered', '640', 66.7], ['Quoted', '224', 23.3], ['Submitted', '96', 10]])}</div></div>
 <div class="box">${table([['Where the calls came from'], ['Answered', 'n opt'], ['Applications', 'n'], ['Closing', 'n opt'], ['Spend', 'n opt'], ['Cost per application', 'n']], [
  { c: ['Final Expense TV', '300', '48', '16.0%', '$9,120', '<b>$190</b>'] },
  { c: ['Final Expense inbound', '200', '30', '15.0%', '$6,480', '<b>$216</b>'] },
  { c: ['Final Expense Spanish', '140', '18', '12.9%', '$4,560', '<b>$253</b>'] }])}</div>`);

const floorRows = [
  { c: ['Andre Coleman', tag('On call 8:14', 'gold'), 'Final Expense TV, Texas', '<em>Listen</em> <em>Whisper</em> <em>Join</em>', '9', '2'] },
  { c: ['Lauren Mitchell', tag('On call 3:41', 'gold'), 'Final Expense inbound, Ohio', '<em>Listen</em> <em>Whisper</em> <em>Join</em>', '11', '1'] },
  { c: ['Marcus Bell', tag('Available', 'ok'), 'Ready for a call', '', '8', '1'] },
  { c: ['Priya Nair', tag('Available', 'ok'), 'Ready for a call', '', '12', '3'] },
  { c: ['Keisha Grant', tag('Blocked', 'bad'), 'No licensed states recorded', '<em>Fix</em>', '0', '0'] },
  { c: ['Heather Lane', tag('Away'), 'Marked away for 12 minutes', '', '6', '1'] }];
const floor = () => shell('manager', 'Live Floor', 'Live floor', `
 ${kpis([['Agents', '6', 'signed in'], ['On a call', '2', 'right now'], ['Available', '2', 'can take a call'], ['Calls taken', '46', 'today'], ['Applications', '8', '17.4% of calls today', 'gold']])}
 <div class="box">${table([['Agent'], ['Status'], ['Now', 'opt'], ['', 'opt'], ['Calls', 'n'], ['Applications', 'n']], floorRows)}</div>`);

const agentCall = () => shell('agent', 'Work', 'Live call', `
 <div class="callbar"><b>Ruth Bennett</b>${tag('On call 4:38', 'ok')}<span class="opt">Final Expense TV, Tennessee</span><span class="ctl"><em>Mute</em><em>Hold</em><em class="opt">Keypad</em><em class="opt">Add person</em><em class="end">Hang up</em></span></div>
 <ol class="steps"><li class="done">Greeting</li><li class="done">Discovery</li><li class="on">Health</li><li>Options</li><li>Close</li><li>Application</li></ol>
 <div class="a-two wide"><div class="box pad"><small>Say this</small><p class="say">“I want to find you something you’ll qualify for, so I have a few health questions. Are you taking any prescription medications?”</p><div class="fields"><div><span>Medications</span><b>Lisinopril</b></div><div><span>Taken for</span><b>Blood pressure</b></div><div><span>Tobacco, last 12 months</span><b>No</b></div><div><span>Coverage wanted</span><b>$10,000</b></div></div><div class="next"><span>Answers saved</span><u>Compare plans</u></div></div>
 <div class="box pad"><small>Customer</small><dl class="rec"><div><dt>Age</dt><dd>70</dd></div><div><dt>Monthly budget</dt><dd>$50 to $75</dd></div><div><dt>Beneficiary</dt><dd>Daughter</dd></div><div><dt>Last contact</dt><dd>Dec 18, missed</dd></div></dl><small>If they say</small><ul class="obj"><li>“I need to think about it”</li><li>“I already have coverage”</li><li>“That’s more than I expected”</li></ul></div></div>`);

export const hero = { owner: reports, manager: floor, agent: agentCall };

export const routing = () => fig('How a call from Texas finds an agent: three agents are passed over for a stated reason and the call rings Marcus Bell', `
 ${head('Incoming call', '(214) 555-0160')}
 <div class="caller"><b>Texas</b><span>Final Expense TV campaign, 2:14 PM Central</span></div>
 <ul class="route"><li><b>Andre Coleman</b><span>On another call</span>${tag('Passed')}</li><li><b>Keisha Grant</b><span>Not licensed in Texas</span>${tag('Passed')}</li><li><b>Heather Lane</b><span>Shift starts at 3:00 PM</span>${tag('Passed')}</li><li class="win"><b>Marcus Bell</b><span>Licensed in Texas, on shift, phone connected, free</span>${tag('Ringing', 'ok')}</li></ul>
 <div class="p-foot">No one free? Send it to a menu, voicemail, an AI agent or an outside buyer.</div>`);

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
 <div class="handoff"><span>Checked before dialing</span><b>Consent, do-not-call, litigator list, calling hours</b><span>Transferred to</span><b>Priya Nair, licensed in Georgia</b></div>`);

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
