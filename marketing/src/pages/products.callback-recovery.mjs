import { button, map, demoNote, icon } from '../components/ui.mjs';
import { closing } from '../components/layout.mjs';
import { DEMO } from '../site.mjs';
import { recovery, queue } from '../visuals/ops.mjs';

const RECIPES = [['A new lead', 'Assigned, called and texted until someone answers'], ['A missed live call', 'Rung back while the caller still remembers why'], ['A callback request', 'Scheduled, confirmed and kept'], ['A quote that didn’t close', 'Followed up over days, then handed back to its agent'], ['An application with something missing', 'Chased until the carrier has what it needs']];
export default {
  path: '/callback-recovery', title: 'Callback Recovery | Missed calls and AI follow-up | NetEnroll',
  description: 'Callback Recovery returns missed calls, keeps promised callbacks and runs follow-up automatically, with AI voice agents that hand callers to a licensed agent.',
  body: `
<section class="phead porc"><div class="wrap"><h1>The next sale may be a call you already paid for.</h1>
  <div class="hero-row"><p class="lead">Before you raise the ad budget, work what it already bought: the missed calls, the promised callbacks, the quotes that went quiet and the applications waiting on a signature.</p><div class="acts2">${button(DEMO.href, DEMO.long, 'plum')}</div></div>
  <div class="gap">${recovery()}${demoNote()}</div></div></section>
<section class="sec night"><div class="wrap"><div class="two"><h2>An AI that knows when to hand over the phone.</h2><p class="lead">The goal is a qualified conversation with one of your agents, as quickly as possible. These limits are enforced by the system behind the voice, not left to a script.</p></div>
  <div class="dual"><div><h3>What it does</h3><ul class="ticks"><li>Answers when no agent can</li><li>Confirms who’s calling and that they’re interested</li><li>Asks only the questions you set</li><li>Transfers to an agent licensed in that state</li><li>Offers a callback when nobody is free</li></ul></div>
  <div><h3>What it won’t do</h3><ul class="ticks no"><li>Give insurance advice, or name a carrier or a price</li><li>Claim to be licensed</li><li>Take a Social Security, bank or card number</li><li>Call a number on your do-not-call list</li><li>Call outside the customer’s calling hours</li></ul></div></div></div></section>
<section class="sec"><div class="wrap"><div class="side-head"><h2>Agents open to a list, not a memory test.</h2><p class="lead">Everything owed to a customer lands in one queue, most urgent first, with the reason and the number to call.</p></div>${queue()}${demoNote()}</div></section>
<section class="sec porc"><div class="wrap two"><h2>Follow-up that starts by itself.</h2><ul class="recipes">${map(RECIPES, ([h, p]) => `<li>${icon('arrow')}<div><h3>${h}</h3><p>${p}</p></div></li>`)}</ul></div>
  <div class="wrap"><p class="note">Turn each sequence on or off and set the timing. Texts and emails respect consent, quiet hours and opt-outs. AI voice agents and the AI text assistant are add-ons.</p></div></section>
${closing({ title: 'Count the calls you never returned.', text: 'Bring last month’s missed calls. We’ll show you what would have happened to each one.' })}`,
};
