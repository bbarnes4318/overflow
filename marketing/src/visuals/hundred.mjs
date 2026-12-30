import { map, usd, icon } from '../components/ui.mjs';

/* One hundred illustrative calls at $45. Each bar is one call and its height
   is talk time. Order matters: money that came back is on the left. */
const COST = 45;
const G = [
  { k: 'paid', n: 8, len: [62, 98], name: 'Became paying policies', head: 'Eight calls carry the other ninety-two.', text: 'Every owner knows this number. What’s harder to see is which source, which agent and which part of the call produced it, so you can get more of the same without buying more of everything.', to: ['net-return', 'Net Return ties each policy back to its call'] },
  { k: 'fell', n: 3, len: [60, 92], name: 'Applied, never issued', head: 'The agent did the work and nobody got paid.', text: 'A missing requirement, a draft date that didn’t match her deposit, a customer who changed her mind in week two. Each application stays in a work queue with its next step until the policy is in force.', to: ['callback-recovery', 'Callback Recovery works the application until it’s in force'] },
  { k: 'cb', n: 12, len: [30, 58], name: 'Wanted a callback', head: 'They said yes to later. Later never came.', text: 'The callback lived in an agent’s notebook. In NetEnroll it has an owner, a day and a time, and if nobody makes the call, an AI voice agent can.', to: ['callback-recovery', 'Callback Recovery keeps the appointment'] },
  { k: 'price', n: 19, len: [34, 70], name: 'Lost on price', head: 'Most price objections start before the price.', text: 'The agent quoted before asking what was comfortable. That’s a habit, and a habit can be found, practiced and checked on the calls that follow.', to: ['proving-ground', 'Proving Ground fixes the habit and checks that it stuck'] },
  { k: 'miss', n: 14, len: [5, 9], name: 'No licensed agent free', head: 'The ad worked and nobody could pick up.', text: 'Two agents weren’t licensed in Ohio, one was still wrapping up, and a third had been marked available with his phone off. Routing should know all of that before it accepts the call.', to: ['live-floor', 'Live Floor checks before it rings'] },
  { k: 'unq', n: 17, len: [10, 26], name: 'Didn’t qualify', head: 'The ad reached the wrong people.', text: 'Wrong age, wrong state, nursing home, no bank account. When every call keeps its source, its cost and its reason, you can change the ad, the hours or the vendor on evidence.', to: ['call-network', 'Call Network holds every source to your terms'] },
  { k: 'no', n: 27, len: [6, 34], name: 'Not interested', head: 'Some calls are only ever going to be a no.', text: 'The aim is to spend fewer agent minutes here and none twice. Do-not-call requests go on your list during the call, and the next campaign checks it before dialing.', to: ['live-floor', 'Live Floor protects your agents’ time'] },
];
const total = G.reduce((a, g) => a + g.n, 0);
if (total !== 100) throw new Error('the hundred calls add up to ' + total);

let seed = 7;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

export const hundred = (start = 'price') => `
<div class="hundred" data-hundred>
  <div class="field" aria-hidden="true">${map(G, (g) => `<div class="grp ${g.k}${g.k === start ? ' on' : ''}" data-k="${g.k}" style="--n:${g.n}">${Array.from({ length: g.n }, () => `<i style="--h:${Math.round(g.len[0] + rnd() * (g.len[1] - g.len[0]))}%"></i>`).join('')}</div>`)}</div>
  <div class="keys" role="tablist" aria-label="What happened to one hundred calls">${map(G, (g) => `<button type="button" role="tab" id="h-${g.k}" aria-controls="hp-${g.k}" aria-selected="${g.k === start}" class="${g.k}"><b class="n">${g.n}</b><span>${g.name}</span></button>`)}</div>
  <div class="tell">${map(G, (g) => `<div role="tabpanel" id="hp-${g.k}" aria-labelledby="h-${g.k}"${g.k === start ? '' : ' hidden'}><p class="cost n"><b>${usd(g.n * COST)}</b><span>of ${usd(100 * COST)}</span></p><div><h3>${g.head}</h3><p>${g.text}</p><a class="more" href="/${g.to[0]}">${g.to[1]}${icon('arrow')}</a></div></div>`)}</div>
</div>`;
