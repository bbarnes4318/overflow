import { demoNote, more, map } from '../components/ui.mjs';
import { closing } from '../components/layout.mjs';
import { AUDIENCES } from '../site.mjs';
import { queue, network } from '../visuals/ops.mjs';
import { scorecard } from '../visuals/proving-ground.mjs';
import { privateLabel } from '../visuals/ops.mjs';

export default {
  path: '/agencies', title: 'Who NetEnroll is for | Insurance agencies of every size',
  description: 'How NetEnroll helps growing agencies, established floors, multi-agency organizations and insurance contact centers find and fix the leak that matters at their size.',
  body: `
<section class="phead porc"><div class="wrap"><h1>Every size of agency leaks money in a different place.</h1><nav class="jump" aria-label="Agency types">${map(AUDIENCES, (a) => `<a href="#${a.key}"><b>${a.name}</b><span>${a.does}</span></a>`)}</nav></div></section>
<section class="sec" id="growing"><div class="wrap"><div class="two"><h2>Growing agencies: the leak is you.</h2><div><p class="lead">You sell, manage, chase paperwork and argue with vendors. Callbacks slip because there’s nobody whose job they are. Give the follow-up and the reporting to the platform, and get your own selling hours back before you hire for them.</p>${more('/callback-recovery', 'Start with Callback Recovery')}</div></div>${queue()}${demoNote()}</div></section>
<section class="sec porc" id="established"><div class="wrap"><div class="two"><h2>Established agencies: the leak is the middle of the floor.</h2><div><p class="lead">Your top three would sell anywhere. The money is in the agents behind them, on calls your manager will never have time to hear. Hold every agent to the same standard, coach what the calls show, and check that it took.</p>${more('/proving-ground', 'Start with Proving Ground')}</div></div>${scorecard()}${demoNote()}</div></section>
<section class="sec" id="multi-agency"><div class="wrap"><div class="two"><h2>Multi-agency organizations: the leak is what you can’t see.</h2><div><p class="lead">Every branch and downline reports its own way, a week late. Put them on one platform under your brand. Each owner runs their own agency, and you compare all of them on the same definitions.</p>${more('/private-label', 'Start with Private Label')}</div></div>${privateLabel()}${demoNote('Demonstration brands and data.')}</div></section>
<section class="sec night" id="contact-centers"><div class="wrap"><div class="two"><h2>Contact centers and call sellers: the leak is the overflow.</h2><div><p class="lead">At volume, the calls you can’t take are a second business. Give your own agents first pick, send the rest to buyers inside their caps, and settle with vendors on recorded talk time.</p>${more('/call-network', 'Start with Call Network')}</div></div>${network()}${demoNote()}</div></section>
${closing({ title: 'Tell us how you’re set up.', text: 'Agents, vendors, carriers and what’s keeping you up. The demonstration starts with your biggest leak.' })}`,
};
