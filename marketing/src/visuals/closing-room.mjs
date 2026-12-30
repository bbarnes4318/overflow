import { map, icon } from '../components/ui.mjs';
import { tag } from './app.mjs';

/* The agent's call screen. Carriers and plans are invented; the structure,
   stages and rating outcomes follow the product. */
const PLANS = [
  ['Cedar Life', 'Heritage Whole Life', 'Level', '58.12', 'Full benefit from day one'],
  ['Northfield Mutual', 'Promise Select', 'Level', '59.40', 'Full benefit from day one'],
  ['Lakeshore Life', 'Guardian Graded', 'Graded', '66.85', 'Waiting period applies'],
];
const plans = (note) => `<div class="plans"><p class="cap"><b>17 plans qualify</b> of 24 priced. ${note}</p>
  ${map(PLANS, ([c, p, b, m, d], i) => `<div class="plan${i === 0 ? ' on' : ''}"><div><b>${c}</b><span>${p}</span><small>${d}</small></div>${tag(b, b === 'Level' ? 'ok' : 'warn')}<p class="n"><b>$${m}</b><small>a month</small></p></div>`)}
  <p class="cap out">${icon('x')} 4 declined and 3 to review, each with the answer that caused it</p></div>`;

const STAGES = [
  { k: 'health', name: 'Health', say: 'Ruth, do you take anything for your heart, your breathing or your blood sugar?', then: 'One question. Let her finish.', side: `<div class="facts"><p class="cap"><b>Her answers</b>, priced as you enter them</p>${map([['High blood pressure', 'Controlled with one medication', 'ok'], ['Type 2 diabetes', 'No insulin', 'ok'], ['Oxygen use', 'No', 'ok'], ['Hospital stay, last 2 years', 'Still to ask', 'warn']], ([a, b, k]) => `<div class="fact"><b>${a}</b><span>${b}</span>${icon(k === 'ok' ? 'check' : 'warn', k)}</div>`)}</div>` },
  { k: 'price', name: 'Price', say: 'You told me you want Denise looked after, and that sixty dollars a month is comfortable. I have three options right around that. Which one feels right to you?', then: 'Then stop talking.', side: plans('Sorted by what Ruth can afford.') },
  { k: 'object', name: 'Objection', say: 'That makes sense, Ruth. Most people want to talk to family first. When you sit down with Denise, what’s the one thing you’d want her to know?', then: 'Agree, answer briefly, end with a question.', side: `<div class="objs"><p class="cap"><b>“I need to talk to my daughter”</b></p>${map(['It costs too much', 'I already have something', 'Call me next month', 'I don’t give my bank details out', 'Is this from the government?'], (o) => `<div class="fact"><span>${o}</span>${icon('arrow')}</div>`)}</div>` },
];
export const closingRoom = (start = 'price') => `
<figure class="shot v-close" aria-label="Closing Room screen: a live call with the customer’s details, the script for this step, and plans the customer qualifies for">
  <div class="app solo"><div class="work" data-tabs>
    <div class="callbar"><span class="who">RC</span><div><p class="t">Ruth Caldwell</p><p class="s n">On call 6:12, from your TV campaign</p></div>
      <div class="ctl" aria-hidden="true"><span>Mute</span><span>Hold</span><span>Add a person</span><span class="end">Hang up</span></div></div>
    <div class="steps" role="tablist" aria-label="Steps of the call"><i class="done">Opening</i><i class="done">Discovery</i>${map(STAGES, (s) => `<button type="button" role="tab" id="cr-${s.k}" aria-controls="crp-${s.k}" aria-selected="${s.k === start}">${s.name}</button>`)}<i>Application</i><i>Recap</i></div>
    <div class="trio">
      <dl class="cust"><div><dt>Age</dt><dd>70</dd></div><div><dt>State</dt><dd>Tennessee</dd></div><div><dt>Tobacco</dt><dd>No</dd></div><div><dt>For</dt><dd>Denise, daughter</dd></div><div><dt>Has now</dt><dd>No coverage</dd></div><div class="hot"><dt>Comfortable at</dt><dd class="n">$60 a month</dd></div></dl>
      ${map(STAGES, (s) => `<div class="stage" role="tabpanel" id="crp-${s.k}" aria-labelledby="cr-${s.k}"${s.k === start ? '' : ' hidden'}><div class="say"><p class="cap">Say</p><blockquote>${s.say}</blockquote><p class="then">${s.then}</p></div>${s.side}</div>`)}
    </div>
  </div></div>
</figure>`;
