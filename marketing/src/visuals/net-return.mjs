import { usd, num, map, icon } from '../components/ui.mjs';
import { app, pick } from './app.mjs';

/* One month at a made-up agency. The totals are summed from the rows, so the
   strip on top can never disagree with the table under it. */
export const SOURCES = [
  { key: 'tv', name: 'TV inbound calls', spend: 38220, calls: 780, apps: 94, premium: 75952,
    why: [['Price or budget', 168], ['Not interested', 151], ['Didn’t qualify', 142], ['Hung up early', 121], ['Wants a callback', 104]],
    head: '104 callers asked for a callback', text: 'You paid $5,096 for those calls. Until somebody rings back, they count as losses.', to: ['callback-recovery', 'Open in Callback Recovery'], hit: 4 },
  { key: 'transfer', name: 'Live transfers', spend: 17010, calls: 378, apps: 34, premium: 26350,
    why: [['Price or budget', 96], ['Not interested', 84], ['Didn’t qualify', 71], ['Wants a callback', 48], ['Hung up early', 45]],
    head: '96 calls ended on price', text: 'They cost you $4,320. On most, the agent quoted before asking what the customer could afford.', to: ['proving-ground', 'Open in Proving Ground'], hit: 0 },
  { key: 'aged', name: 'Aged leads, power dialer', spend: 4000, calls: 270, apps: 14, premium: 10220,
    why: [['Not interested', 118], ['Already covered', 52], ['Hung up early', 41], ['Price or budget', 25], ['Didn’t qualify', 20]],
    head: 'The leads are the problem here', text: '170 of 256 lost calls were not interested or already covered. That is the vendor, not your agents.', to: ['call-network', 'Open in Call Network'], hit: 0 },
  { key: 'callback', name: 'Purchased callbacks', spend: 2250, calls: 250, apps: 28, premium: 21700,
    why: [['Not interested', 71], ['Price or budget', 52], ['Already covered', 46], ['Didn’t qualify', 33], ['Hung up early', 20]],
    head: 'Your cheapest applications', text: 'Each one cost $80.36. Work all of these before you raise the TV budget.', to: ['callback-recovery', 'Open in Callback Recovery'], hit: -1 },
  { key: 'own', name: 'Calls to your own number', spend: 0, calls: 64, apps: 17, premium: 14790,
    why: [['Wants a callback', 16], ['Price or budget', 11], ['Didn’t qualify', 9], ['Not interested', 7], ['Already covered', 4]],
    head: 'You close these at 26.6%', text: 'They cost nothing to buy. Send them to your strongest closers first.', to: ['live-floor', 'Open in Live Floor'], hit: -1 },
];
const sum = (k) => SOURCES.reduce((a, s) => a + s[k], 0);
export const TOTAL = { spend: sum('spend'), calls: sum('calls'), apps: sum('apps'), premium: sum('premium'), issued: 151, paid: 138, carrierPaid: 123250, chargebacks: 4310 };
TOTAL.commission = TOTAL.carrierPaid - TOTAL.chargebacks;
TOTAL.net = TOTAL.commission - TOTAL.spend;
for (const s of SOURCES) {
  const lost = s.why.reduce((a, w) => a + w[1], 0);
  if (lost !== s.calls - s.apps) throw new Error(`${s.key}: reasons add to ${lost}, calls without an application are ${s.calls - s.apps}`);
}

const pct = (a, b) => ((a / b) * 100).toFixed(1) + '%';
const cell = (k, v, s, cls = '') => `<li class="${cls}"><span>${k}</span><b>${v}</b><small>${s}</small></li>`;

export const chain = () => `
<ol class="chain n">
  ${cell('Spend', usd(TOTAL.spend), 'calls and leads')}
  ${cell('Calls answered', num(TOTAL.calls), usd(TOTAL.spend / TOTAL.calls, 2) + ' each')}
  ${cell('Applications', num(TOTAL.apps), pct(TOTAL.apps, TOTAL.calls) + ' closing')}
  ${cell('Issued', num(TOTAL.issued), usd(TOTAL.spend / TOTAL.issued) + ' each')}
  ${cell('Commission', usd(TOTAL.commission), 'after ' + usd(TOTAL.chargebacks) + ' charged back')}
  ${cell('Net return', '+' + usd(TOTAL.net), usd(TOTAL.commission / TOTAL.spend, 2) + ' back per $1', 'net')}
</ol>`;

const why = (s, open) => {
  const lost = s.calls - s.apps, top = Math.max(...s.why.map((w) => w[1]));
  return `<div class="why" id="why-${s.key}" role="region" aria-labelledby="src-${s.key}"${open ? '' : ' hidden'}>
    <p class="cap">Why ${num(lost)} calls didn’t become applications</p>
    <ul class="whys">${map(s.why, ([l, n], i) => `<li class="${i === s.hit ? 'hit' : ''}"><span>${l}</span><i style="--w:${((n / top) * 100).toFixed(1)}%"></i><b>${n}</b></li>`)}</ul>
    <div class="find"><p class="h">${s.head}</p><p>${s.text}</p><a href="/${s.to[0]}">${s.to[1]}${icon('arrow')}</a></div>
  </div>`;
};

export const netReturn = (start = 'transfer', cls = '') => app({
  active: 'net-return', cls: 'v-net ' + cls, title: 'Net Return', sub: 'Business written in November, and what it became',
  tools: pick('November') + pick('All agents'),
  label: 'Net Return screen: spend, calls, applications, issued policies, commission and net return, with each lead source and the reasons its calls did not sell',
  body: `${chain()}
  <div class="split" data-tabs>
    <table class="src n"><caption class="sr">Results by source. Choose a source to see why its calls did not sell.</caption>
      <thead><tr><th scope="col">Source</th><th scope="col">Spend</th><th scope="col">Closing</th><th scope="col">Applications</th><th scope="col">Cost per application</th><th scope="col" class="opt">Annual premium</th></tr></thead>
      <tbody>${map(SOURCES, (s) => `<tr class="${s.key === start ? 'on' : ''}"><th scope="row"><button type="button" id="src-${s.key}" aria-controls="why-${s.key}" aria-pressed="${s.key === start}">${s.name}</button></th><td>${s.spend ? usd(s.spend) : '$0'}</td><td>${pct(s.apps, s.calls)}</td><td>${s.apps}</td><td class="big">${s.spend ? usd(s.spend / s.apps, 2) : '$0.00'}</td><td class="opt">${usd(s.premium)}</td></tr>`)}</tbody>
    </table>
    <div class="panel">${map(SOURCES, (s) => why(s, s.key === start))}</div>
  </div>`,
});

/* Carrier statement against what was owed. */
const LINES = [
  ['Ruth Caldwell', 'Nicole Barrett', 697.44, 767.18, 767.18, 0, 'Paid in full', 'ok'],
  ['Harold Meeks', 'Marcus Bell', 912, 1003.2, 501.6, 0, 'Paid short', 'bad'],
  ['Lorraine Pitts', 'Derek Owens', 648, 712.8, 0, 0, '41 days late', 'warn'],
  ['Walter Nance', 'Nicole Barrett', 1104, 1214.4, 1214.4, -910.8, 'Charged back', 'bad'],
  ['Delores Finch', 'Heather Lane', 780, 858, 858, 0, 'Paid in full', 'ok'],
];
export const commissions = () => app({
  active: 'net-return', cls: 'v-comm', title: 'Carrier commissions', sub: 'Cedar Life, December statement', tools: pick('December'),
  label: 'Carrier commissions screen: each policy with the commission expected, the commission paid and what is missing',
  body: `
  <ul class="tally n"><li><b>58</b><span>matched and ready to post</span></li><li><b>3</b><span>already posted, skipped</span></li><li class="bad"><b>2</b><span>no matching policy</span></li><li class="warn"><b>1</b><span>could be two policies</span></li></ul>
  <table class="ledger lines"><thead><tr><th scope="col">Policy</th><th scope="col">Sold by</th><th scope="col">Annual premium</th><th scope="col">Expected</th><th scope="col">Paid</th><th scope="col">Charged back</th><th scope="col">Where it stands</th></tr></thead>
  <tbody>${map(LINES, ([p, a, ap, e, paid, cb, st, k]) => `<tr><th scope="row">${p}</th><td>${a}</td><td>${usd(ap, 2)}</td><td data-l="Expected">${usd(e, 2)}</td><td data-l="Paid" class="${paid < e ? 'neg' : ''}">${paid ? usd(paid, 2) : '—'}</td><td class="${cb ? 'neg' : ''}">${cb ? usd(cb, 2) : '—'}</td><td><span class="tag ${k}">${st}</span></td></tr>`)}</tbody></table>`,
});
export const COMMISSION_LINES = LINES;
