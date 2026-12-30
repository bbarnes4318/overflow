import { button, demoNote } from '../components/ui.mjs';
import { closing } from '../components/layout.mjs';
import { DEMO } from '../site.mjs';
import { scorecard, loop } from '../visuals/proving-ground.mjs';

export default {
  path: '/proving-ground', title: 'Proving Ground | Call grading and AI sales coaching | NetEnroll',
  description: 'Proving Ground grades recorded sales calls against your standard, coaches agents with AI on video, and checks later calls to see whether the habit changed.',
  body: `
<section class="phead night"><div class="wrap split-head"><div><h1>Coaching you can prove.</h1><p class="lead">A manager has time to hear a handful of calls. Proving Ground grades the ones nobody got to, picks the moment that cost you the sale, and keeps checking until the agent stops doing it.</p>${button(DEMO.href, DEMO.long, 'gold')}</div>
  <blockquote>“So that one would run you eighty-four a month.”<cite>Said at 2:06. The agent hadn’t asked what Harold could afford.</cite></blockquote></div></section>
<section class="sec porc"><div class="wrap"><div class="two"><h2>A grade with the evidence attached.</h2><p class="lead">You set the standard: your script, your criteria, your weights. Each mark points to the words that earned it, so a review is about what was said and not about who’s in the mood to argue.</p></div>
  ${scorecard()}${demoNote('Demonstration data. Grading is automated and can be wrong, so every mark links back to the recording.')}</div></section>
<section class="sec night"><div class="wrap"><div class="two"><h2>From the lost sale to the changed habit.</h2><p class="lead">The agent hears the moment again, says what they’d do differently, then works it through with an AI coach on video. The change is measured on calls with real customers. If it doesn’t hold, the plan opens again.</p></div>${loop()}${demoNote('Demonstration data. The coach is an illustration. Owners switch video coaching on, agent by agent.')}</div></section>
<section class="sec"><div class="wrap practice"><div><h2>Let them lose the sale in here first.</h2><p class="lead">Agents can practice on AI customers who hesitate, push back and mention a daughter who doesn’t trust salespeople. Pushing harder doesn’t win them over. Settling the worry does.</p><p class="note">Owners switch practice on for their agency.</p></div>
  <ol class="talk"><li class="c"><b>AI customer</b>My daughter told me not to sign anything over the phone.</li><li><b>Agent</b>She sounds like she looks out for you. What would she want to know before you decided?</li><li class="c"><b>AI customer</b>Well. Whether it’s real, I suppose. And if it goes up.</li></ol></div></section>
<section class="sec porc"><div class="wrap facts4"><div><h3>New agents</h3><p>Practice an opening, a price or a whole call before the first paid one.</p></div><div><h3>Managers</h3><p>See who needs what this week, assign it from the call, and judge the result.</p></div><div><h3>The floor</h3><p>Sales Arena keeps standings, goals and team contests on applications and closing.</p></div><div><h3>Compliance</h3><p>A possible serious miss goes to a person first. It’s never put to the agent as fact.</p></div></div></section>
${closing({ title: 'Bring a call you should have won.', text: 'With the right permissions in place, we’ll grade it in the demonstration and show you what the agent would see.' })}`,
};
