import { button, demoNote } from '../components/ui.mjs';
import { closing } from '../components/layout.mjs';
import { DEMO } from '../site.mjs';
import { network, margin } from '../visuals/ops.mjs';

export default {
  path: '/call-network', title: 'Call Network | Vendors, campaigns, buyers and payouts | NetEnroll',
  description: 'Call Network manages the vendors who send you calls, the rules each call must pass, the buyers who take overflow and the money owed on both sides.',
  body: `
<section class="phead night"><div class="wrap"><h1>Buy calls on your terms. Sell the ones you can’t take.</h1>
  <div class="hero-row"><p class="lead">Your agents get first pick. When they’re full, the next call can go to a buyer instead of voicemail, at a price you set, with the vendor paid and the margin recorded.</p><div class="acts2">${button(DEMO.href, DEMO.long, 'gold')}</div></div>
  <div class="gap">${network()}${demoNote()}</div></div></section>
<section class="sec"><div class="wrap"><div class="side-head"><h2>One vendor on this list is costing you money.</h2><p class="lead">Cheap calls aren’t always cheap. Here’s a week of overflow with what each vendor was paid and what the calls sold for.</p></div>${margin()}${demoNote()}</div></section>
<section class="sec porc"><div class="wrap"><div class="dual"><div><h2>For the people who send you calls</h2><ul class="ticks"><li>Their own login, calls, earnings and payouts</li><li>Pay only past the talk time you agreed</li><li>An accepted return comes off their next payout</li><li>An API that tells them when an agent is really free</li></ul></div>
  <div><h2>For the people who buy them</h2><ul class="ticks"><li>Their own login, targeting, spend and billing</li><li>Daily and concurrent limits that hold, even when calls land together</li><li>A check that they’ll accept before their phone rings</li><li>A returns queue with the recording attached</li></ul></div></div></div></section>
<section class="sec night"><div class="wrap two"><h2>Rules that run before the call does.</h2><div><p class="lead">Do-not-call lists, known litigators, campaign hours, state licenses and consent records are checked as part of routing. Your counsel sets the policy. The platform applies it to every call.</p><p class="note">NetEnroll provides tools, not legal advice. Your agency remains responsible for its own compliance.</p></div></div></section>
${closing({ title: 'See where your overflow should go.', text: 'Bring a list of your vendors and what you pay each one. We’ll map how the calls would move.' })}`,
};
