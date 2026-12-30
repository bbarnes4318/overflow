import { button, map, icon } from '../components/ui.mjs';
import { closing } from '../components/layout.mjs';
import { DEMO } from '../site.mjs';

const slider = (id, key, label, min, max, step, value) => `<div class="sl"><label for="${id}">${label}</label><output class="n" for="${id}" data-out="${key}"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}"></div>`;
const GAPS = [
  ['A manager spends the morning in recordings', 'Calls are graded as the recordings come in. The manager starts with the ones that matter.'],
  ['An admin rebuilds the production report', 'The report was never separate from the calls and applications it describes.'],
  ['Agents retype what the customer already said', 'Answers from the call fill the quote, and the quote fills the application log.'],
  ['You hire two more agents to hit the number', 'You find out first whether the agents you have are losing sales they should win.'],
  ['A vendor argument takes a week', 'You send the calls, the reasons and the recordings.'],
];
const FAQ = [
  ['I already have a CRM and a dialer. Why change?', 'If they tell you which source, which agent and which part of the call made you money last month, you may not need to. If the answer comes from a spreadsheet two weeks later, that’s the gap NetEnroll closes.'],
  ['Is it only for final expense?', 'Final expense is the deepest. The quoting engine and the standard grading rules are written for it. Calls, customers, follow-up, coaching to your own standard, commissions and the call network work for other lines you sell by phone.'],
  ['Does the AI sell for us?', 'No. AI voice agents answer, ask your questions and hand over. Licensed agents do the selling. AI also grades calls and coaches agents, and a person can always go back to the recording.'],
  ['Will NetEnroll lower my cost per application?', 'It will show you what’s driving it and give you the tools to work on it. What happens next depends on your calls, your agents and what you do with the answer, so we don’t quote a percentage.'],
  ['What does it cost?', 'It depends on how many agents you have and which add-ons you want. You’ll get a figure for your agency at the demonstration.'],
];
export default {
  path: '/why-netenroll', title: 'Why NetEnroll | The economics of a phone sales agency',
  description: 'One more point of closing can be worth more than a cheaper lead vendor. Work out what it is worth to your insurance agency and see how NetEnroll goes after it.',
  schema: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  body: `
<section class="phead night"><div class="wrap"><h1>Your next raise is already on the phone.</h1>
  <p class="lead">You can grow by buying more calls, or by writing more from the ones you buy. Only one of those comes without another invoice. Put your own numbers in.</p>
  <div class="calc" data-calc><div class="in">
    ${slider('c-calls', 'calls', 'Calls answered a month', 200, 10000, 100, 1500)}
    ${slider('c-cost', 'cost', 'What you pay for each', 5, 120, 1, 45)}
    ${slider('c-close', 'close', 'Closing rate today', 2, 30, 1, 9)}
    ${slider('c-com', 'com', 'Commission you keep on an average application', 100, 1500, 10, 520)}
  </div><div class="outp" aria-live="polite">
    <p>One more point of closing is worth</p><p class="gain n" data-out="gain">$7,800</p><p>a month, on the same <span class="n" data-out="spend">$67,500</span> of calls.</p>
    <ul class="n"><li><b data-out="more">15</b><span>more applications</span></li><li><b><span data-out="from">$500</span> <i>to</i> <span data-out="to">$450</span></b><span>cost per application</span></li></ul>
    <p class="eq n">To get the same from a cheaper vendor, you’d have to cut your price by <b data-out="same">$5.20</b> a call, <span data-out="cheaper">to $39.80 a call</span>.</p>
  </div></div>
  <p class="note">Arithmetic on the numbers you enter. It isn’t a forecast of what NetEnroll will do for your agency.</p></div></section>
<section class="sec"><div class="wrap"><div class="stack"><h2>Overhead grows in the gaps between systems.</h2><p class="lead">Nobody plans to hire a person to move numbers from one screen to another. It happens a morning at a time.</p></div>
  <table class="asks"><thead><tr><th scope="col">What it looks like today</th><th scope="col">What happens on one record</th></tr></thead><tbody>${map(GAPS, ([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`)}</tbody></table></div></section>
<section class="sec porc"><div class="wrap two"><h2>It gets more useful as you grow, not more crowded.</h2><div><p class="lead">With five agents, you can hear the problems through the wall. With fifty, you’re reading about them in last month’s report. An agency that runs on one record keeps the five-agent view: who’s free, who’s stuck, what each source is worth and who hasn’t paid you.</p><p class="lead">It’s also what a buyer or a partner asks for first. An agency that can show its cost to acquire, its closing by agent and its commission by carrier is easier to value than one that can’t.</p></div></div></section>
<section class="sec"><div class="wrap two"><h2>Fair questions.</h2><div class="faq">${map(FAQ, ([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${q}${icon('chev')}</summary><p>${a}</p></details>`)}</div></div></section>
${closing({ title: 'Check our math against your books.', text: 'Bring the four numbers above for your own agency. We’ll start the demonstration there.' })}`,
};
