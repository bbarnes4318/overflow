import { button, map, demoNote, icon } from '../components/ui.mjs';
import { closing } from '../components/layout.mjs';
import { DEMO } from '../site.mjs';

const REC = [
  ['call-network', 'Call Network', 'Came from your TV campaign', '$49.00'],
  ['live-floor', 'Live Floor', 'Rang Nicole Barrett, licensed in Tennessee', '4 seconds'],
  ['closing-room', 'Closing Room', 'Quoted Heritage Whole Life, level benefit', '$58.12 a month'],
  ['proving-ground', 'Proving Ground', 'Graded against your script', 'B+'],
  ['callback-recovery', 'Callback Recovery', 'Signature chased, policy issued', '9 days'],
  ['net-return', 'Net Return', 'Commission paid by the carrier', '$767.18'],
];
const ALL = [
  ['live-floor', 'Live Floor', ['Browser phone, own numbers and voicemail', 'License, shift and availability routing', 'Listen, whisper and join', 'Call menus and shared numbers', 'Mobile calling for agents'], ['Phone carrier routing']],
  ['closing-room', 'Closing Room', ['Guided scripts by campaign', 'Final expense quoting and underwriting', 'Customer records', 'Application tracking to in force'], ['Power Dialer']],
  ['proving-ground', 'Proving Ground', ['Automatic call grading', 'Your own standard and weights', 'Coaching plans measured on real calls', 'AI video coach and AI practice customers', 'Sales Arena standings and contests'], []],
  ['callback-recovery', 'Callback Recovery', ['One follow-up queue', 'Automatic sequences', 'Two-way texting and text campaigns', 'Appointments and reminders'], ['AI voice agents', 'AI text assistant']],
  ['net-return', 'Net Return', ['Cost per application by source', 'Reasons calls didn’t sell', 'Commission statements and exceptions', 'Splits, overrides and agent statements', 'Saved reports and exports'], []],
  ['call-network', 'Call Network', ['Vendor and buyer logins', 'Campaign rules, caps and hours', 'Payouts, returns and disputes', 'Lead and availability API', 'Do-not-call and litigator checks'], []],
];
export default {
  path: '/platform', title: 'The NetEnroll platform | One record for every call',
  description: 'NetEnroll keeps one record of every insurance sales call: what it cost, who took it, what was quoted, how it was graded, what was issued and what the carrier paid.',
  body: `
<section class="phead night"><div class="wrap record-head"><div><h1>One call. <br>One record. <br>The whole story.</h1><p class="lead">Bolting a dialer to a CRM doesn’t join them up. NetEnroll starts from the call itself. Each part of the business adds a line to the same record, so the last line can explain the first.</p>${button(DEMO.href, DEMO.long, 'gold')}</div>
  <figure class="record n" aria-label="One call’s record, with a line added by each part of the platform"><figcaption><b>Ruth Caldwell</b><span>December 3, 2:14 PM</span></figcaption><ol>${map(REC, ([k, n, w, v]) => `<li><a href="/${k}"><span>${n}</span><p>${w}</p><b>${v}</b></a></li>`)}</ol></figure></div>
  <div class="wrap">${demoNote()}</div></section>
<section class="sec"><div class="wrap"><div class="stack"><h2>Six parts. Start where you’re losing the most.</h2><p class="lead">They work from the same customer, the same call and the same numbers. Nothing is synced overnight because nothing is kept twice.</p></div>
  <div class="parts">${map(ALL, ([k, n, inc, add]) => `<div class="part"><h3><a href="/${k}">${n}${icon('arrow')}</a></h3><ul>${map(inc, (x) => `<li>${x}</li>`)}</ul><p>${add.length ? `<b>Add-on:</b> ${add.join(', ')}` : ''}</p></div>`)}</div>
  <p class="note">Hiring is a separate add-on for agencies that recruit: a careers page, applicants, interviews, offers and onboarding.</p></div></section>
<section class="sec porc"><div class="wrap two"><h2>Everyone sees what their job needs. No more.</h2><dl class="roles"><div><dt>Agents</dt><dd>Their own customers, calls, grades and commission.</dd></div><div><dt>Managers</dt><dd>The whole floor, the coaching queue and every graded call.</dd></div><div><dt>Owners</dt><dd>All of that, and the money: spend, commission, margin and payouts.</dd></div><div><dt>Vendors and buyers</dt><dd>Their own calls and balances, in their own login.</dd></div></dl></div></section>
<section class="sec"><div class="wrap facts4"><div><h3>Your data stays yours</h3><p>Each agency’s customers, calls and money are kept apart from every other agency’s.</p></div><div><h3>Changes leave a trail</h3><p>Setting and permission changes are recorded with who made them and when.</p></div><div><h3>Two-step sign-in</h3><p>A password alone doesn’t open the account.</p></div><div><h3>It connects outward</h3><p>Webhooks and a lead API pass events to the other systems you keep.</p></div></div></section>
${closing({ title: 'Trace one of your own calls.', text: 'Pick a sale from last month. We’ll show you what this record would have told you about it.' })}`,
};
