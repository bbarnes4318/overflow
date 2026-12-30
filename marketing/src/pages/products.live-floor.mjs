import { button, map, demoNote, icon } from '../components/ui.mjs';
import { closing } from '../components/layout.mjs';
import { DEMO } from '../site.mjs';
import { liveFloor } from '../visuals/ops.mjs';

const CHECKS = [['Licensed there', 'The caller’s state is on the agent’s license list.'], ['Really available', 'On shift, switched on, and the phone is connected.'], ['Not on a call', 'Checked against the phone system itself, not a status light.'], ['Finished the last one', 'The outcome is recorded before another call can ring.'], ['Held for the transfer', 'Once an agent is confirmed for a transfer, nobody else can take them.']];
export default {
  path: '/live-floor', title: 'Live Floor | Phones, routing and agents, live | NetEnroll',
  description: 'Live Floor checks license, availability and phone status before a call rings, shows every agent as it happens, and lets managers listen, whisper or join a call.',
  body: `
<section class="phead night over"><div class="wrap"><h1>Stop paying for calls nobody can take.</h1>
  <div class="hero-row"><p class="lead">The most expensive call on your floor is the one that rings out. Live Floor knows who is licensed, connected and free before the phone rings, and shows you the problem while you can still fix it.</p><div class="acts2">${button(DEMO.href, DEMO.long, 'gold')}</div></div></div></section>
<section class="hero-shot"><div class="wrap">${liveFloor()}${demoNote()}</div></section>
<section class="sec porc"><div class="wrap"><div class="stack"><h2>Five checks before the first ring.</h2><p class="lead">An agent who looks available and isn’t costs you twice: once for the call, and again for the customer who won’t try a second time.</p></div>
  <ol class="checks">${map(CHECKS, ([h, p]) => `<li>${icon('check')}<h3>${h}</h3><p>${p}</p></li>`)}</ol></div></section>
<section class="sec"><div class="wrap listen"><h2>Hear the call while it can still be saved.</h2>
  <dl><div><dt>Listen</dt><dd>Hear both sides. Neither of them hears you.</dd></div><div><dt>Whisper</dt><dd>Talk to your agent. The customer doesn’t hear a word.</dd></div><div><dt>Join</dt><dd>Step in and speak to both when the sale needs you.</dd></div></dl>
  <p class="note">Whisper and Join stay off until the agency turns them on. Follow your state’s call-monitoring rules.</p></div></section>
<section class="sec porc"><div class="wrap facts4"><div><h3>An agent’s own number</h3><p>Customers can call back the person they spoke to. It rings their cell, then goes to their voicemail.</p></div><div><h3>Menus that ring the right people</h3><p>Choose what callers hear on each number and which agents every key reaches.</p></div><div><h3>A second route out</h3><p>If the main phone carrier can’t place an agent’s call, it goes out on a backup.</p></div><div><h3>Updates wait for your calls</h3><p>The phone system doesn’t restart while a customer is on the line.</p></div></div></section>
${closing({ title: 'Find out what ringing out costs you.', text: 'Bring a week of missed calls and what the campaign cost. We’ll walk through how each one would have been routed.' })}`,
};
