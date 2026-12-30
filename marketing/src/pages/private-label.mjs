import { button, demoNote } from '../components/ui.mjs';
import { closing } from '../components/layout.mjs';
import { DEMO } from '../site.mjs';
import { privateLabel } from '../visuals/ops.mjs';

export default {
  path: '/private-label', title: 'Private Label | Your brand on the NetEnroll platform',
  description: 'Private Label runs NetEnroll under your own agency name, logo, colors and web address, with separate logins for every agency in your organization.',
  body: `
<section class="phead left"><div class="wrap"><h1>Recruit agencies with a platform that has your name on it.</h1>
  <div class="hero-row"><p class="lead">Agencies stay where their systems are. Private Label gives every branch and downline the same tools under your logo, at your web address, while you see production across all of them.</p><div class="acts2">${button(DEMO.href, DEMO.long, 'plum')}</div></div>
  <div class="gap">${privateLabel()}${demoNote('Demonstration brands and data. Choose an agency to see it change.')}</div></div></section>
<section class="sec night"><div class="wrap two"><h2>Your organization in one view. Their business in their own.</h2><div><p class="lead">Each agency signs in to its own account and sees only its own customers, calls and money. You see all of them, side by side.</p><ul class="ticks"><li>Bring on an agency and invite its owner yourself</li><li>Decide which features each agency has</li><li>Compare calls, applications and closing by agency</li><li>Buyers and vendors get their own logins too</li></ul></div></div></section>
<section class="sec porc"><div class="wrap practice"><div><h2>Need a screen it doesn’t have? Describe it.</h2><p class="lead">Agency Studio builds lists, forms, boards, wallboards and simple automations from a plain-English request. You look at a live preview and decide whether to publish. Every change can be undone.</p></div>
  <ol class="talk"><li><b>You</b>I want a board on the office TV with today’s applications by team, and a shout-out in chat when somebody hits five.</li><li class="c"><b>Agency Studio</b>Here’s a preview. It uses your live standings, refreshes by itself, and posts to Team Chat at five. Publish it, or tell me what to change.</li></ol></div></section>
${closing({ title: 'Picture it with your name on it.', text: 'Tell us how many agencies you run and how they’re organized. We’ll walk through what each owner would see, and what you would.' })}`,
};
