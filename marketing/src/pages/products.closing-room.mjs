import { button, map, demoNote } from '../components/ui.mjs';
import { closing } from '../components/layout.mjs';
import { DEMO } from '../site.mjs';
import { closingRoom } from '../visuals/closing-room.mjs';

export default {
  path: '/closing-room', title: 'Closing Room | Script, quote and application on one call | NetEnroll',
  description: 'Closing Room puts the customer, your sales script and ranked final expense plans on one screen, so agents spend the call selling instead of searching.',
  body: `
<section class="phead porc left"><div class="wrap"><h1>Give the agent one screen and the customer all the attention.</h1>
  <div class="hero-row"><p class="lead">Customers hear it when an agent is hunting for a price. Closing Room keeps the script, the health questions and the plans in one place, so the silence on your calls is the kind that closes.</p><div class="acts2">${button(DEMO.href, DEMO.long, 'plum')}</div></div>
  ${closingRoom('health')}${demoNote('Demonstration data. Carriers and plans are made up. Choose Price or Objection to move through the call.')}</div></section>
<section class="sec night"><div class="wrap two"><h2>A decline should come with a reason.</h2><div><p class="lead">The quote engine prices final expense plans against the customer’s age, state, build, conditions and medications. It ranks what she qualifies for, and for every plan she doesn’t, it names the answer that ruled it out.</p>
  <ul class="ticks"><li>Level, graded and guaranteed-issue plans side by side</li><li>Three options at three monthly prices, ready to read out</li><li>A rate that needs checking with the carrier says so</li><li>The quote is saved, so a callback starts where the call ended</li></ul></div></div></section>
<section class="sec"><div class="wrap"><div class="stack"><h2>Your script, not a suggestion.</h2><p class="lead">You decide what gets said and in what order. Each campaign can carry its own script, and calls on that campaign are graded against it.</p></div>
  <ol class="path">${map([['Opening', 'Who’s calling, why, and what happens next'], ['Discovery', 'Who the coverage protects and who would pay without it'], ['Health', 'Conditions and medications, priced as they’re entered'], ['Price', 'Three options, then silence'], ['Objection', 'Agree, answer briefly, ask'], ['Application', 'Carrier, plan and premium, filled in from the quote'], ['Recap', 'What was bought, when it drafts, who to call']], ([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`)}</ol></div></section>
<section class="sec porc"><div class="wrap facts4"><div><h3>The call can’t end without an outcome</h3><p>Application, callback, not interested, wrong number. The next call waits until one is chosen.</p></div><div><h3>The application isn’t lost at submission</h3><p>It moves into a work queue with its next step until the policy is in force.</p></div><div><h3>Every customer has a record</h3><p>Agents see their own customers. You see everyone’s.</p></div><div><h3>The carrier still decides</h3><p>Agents submit through the carrier’s own process. NetEnroll records what was sent and follows it.</p></div></div></section>
${closing({ title: 'Watch it handle your hardest customer.', text: 'Bring the health history your agents struggle to place. We’ll price it in front of you.' })}`,
};
