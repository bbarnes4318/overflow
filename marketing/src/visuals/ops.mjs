import { map, icon, usd, num } from '../components/ui.mjs';
import { app, tag, pick } from './app.mjs';

/* ── Live Floor ───────────────────────────────────────────────────────── */
const AGENTS = [
  ['Nicole Barrett', 'call', '15:33', 'TV inbound, Tennessee', 7, 2],
  ['Marcus Bell', 'call', '8:41', 'TV inbound, Georgia', 6, 0],
  ['Derek Owens', 'call', '2:19', 'Callback, Alabama', 5, 1],
  ['Heather Lane', 'free', '0:48', 'Licensed in 11 states', 6, 1],
  ['Brandon Hayes', 'free', '3:05', 'Licensed in 24 states', 4, 1],
  ['Keisha Grant', 'wrapup', '1:12', 'Choosing an outcome. No new call until she does.', 6, 1],
  ['Travis Cole', 'stop', '26:40', 'Says he’s available, but his phone is off', 2, 0],
];
const ST = { call: 'On call', free: 'Available', wrapup: 'Wrap-up', stop: 'Can’t take calls' };
/* Tile positions for the fifty states and DC: column, row. */
const TILES = 'ME11,0 VT10,1 NH11,1 WA1,2 ID2,2 MT3,2 ND4,2 MN5,2 IL6,2 WI7,2 MI8,2 NY9,2 RI10,2 MA11,2 OR1,3 NV2,3 WY3,3 SD4,3 IA5,3 IN6,3 OH7,3 PA8,3 NJ9,3 CT10,3 CA1,4 UT2,4 CO3,4 NE4,4 MO5,4 KY6,4 WV7,4 VA8,4 MD9,4 DE10,4 AZ2,5 NM3,5 KS4,5 AR5,5 TN6,5 NC7,5 SC8,5 DC9,5 OK4,6 LA5,6 MS6,6 AL7,6 GA8,6 HI0,7 AK0,0 TX4,7 FL9,7'.split(' ').map((t) => { const [x, y] = t.slice(2).split(','); return [t.slice(0, 2), +x, +y]; });
const COVER = { TN: 3, GA: 2, AL: 2, FL: 3, TX: 2, NC: 2, SC: 2, MS: 2, KY: 2, VA: 1, LA: 1, AR: 2, MO: 1, IN: 1, IL: 1, PA: 1, MI: 1, OK: 1, AZ: 1, KS: 1, NE: 1, IA: 1, CO: 1, NV: 1, WV: 1 };
const GAP = ['OH'];
export const stateMap = () => `<svg class="states" viewBox="0 0 ${12 * 46} ${8 * 46}" role="img" aria-label="Map of states by how many licensed agents could take a call right now. Ohio has callers and nobody free.">${map(TILES, ([s, x, y]) => { const c = COVER[s] || 0, gap = GAP.includes(s); return `<g transform="translate(${x * 46} ${y * 46})"><rect class="${gap ? 'gap' : 'c' + c}" width="42" height="42" rx="3"/><text x="21" y="26" class="${gap ? 'tgap' : 't' + c}">${s}</text></g>`; })}</svg>`;

export const liveFloor = () => app({
  active: 'live-floor', cls: 'v-floor', title: 'Live Floor', sub: 'Tuesday, 2:51 PM Eastern', tools: tag('3 on call') + tag('2 available', 'ok') + tag('1 can’t take calls', 'bad'),
  label: 'Live Floor screen: each agent’s status and current call, beside a map of where a licensed agent is free',
  body: `<div class="floor"><ul class="agents n">${map(AGENTS, ([n, s, t, d, calls, apps]) => `<li class="${s}"><b>${n}</b><span class="st ${s}">${ST[s]}<em>${t}</em></span><p>${d}</p><small>${calls} calls, ${apps} ${apps === 1 ? 'app' : 'apps'}</small><span class="acts" aria-hidden="true">${s === 'call' ? `<i>${icon('ear')}Listen</i><i>${icon('mic')}Whisper</i>` : s === 'stop' ? '<i class="fix">Show him how to fix it</i>' : ''}</span></li>`)}</ul>
  <div class="cover"><p class="cap"><b>Who could take a call right now</b></p>${stateMap()}<p class="alert">${icon('warn')}<span><b>Ohio: 2 callers in the last hour, nobody free.</b> Pause Ohio on this campaign, or put an Ohio agent on.</span></p></div></div>`,
});

/* ── Callback Recovery ────────────────────────────────────────────────── */
const NIGHT = [
  ['9:47 PM', 'Loretta calls from your TV ad', 'Nobody is on shift. The call cost you $49.', 'miss'],
  ['9:47 PM', 'The AI voice agent answers', 'It confirms her name, her state and that she’s asking about final expense coverage.', 'ai'],
  ['9:49 PM', 'She asks for tomorrow morning', 'The callback is set for 10:15 her time, with the notes attached.', 'ai'],
  ['10:15 AM', 'It calls, and she picks up', 'It checks who is licensed in Alabama, available and free, then transfers.', 'ai'],
  ['10:16 AM', 'Derek takes over', 'Her answers are already on his screen.', 'agent'],
  ['10:38 AM', 'Application submitted', '$10,000 of coverage at $54.20 a month.', 'won'],
];
export const recovery = () => `<ol class="nightline n">${map(NIGHT, ([t, h, d, k]) => `<li class="${k}"><time>${t}</time><div><b>${h}</b><p>${d}</p></div></li>`)}</ol>`;

const QUEUE = [
  ['Loretta Simms', 'Callback you promised', 'Today, 10:15 AM', 'Call', 'hot'],
  ['James Whitlock', 'Quoted $61.30, not closed', 'Text sent yesterday, no reply', 'Call', ''],
  ['Ada Pruitt', 'Application needs a signed form', 'Waiting 4 days', 'Text the link', 'hot'],
  ['Calvin Moss', 'First draft returned', 'Policy at risk', 'Call today', 'hot'],
  ['Bernice Tolliver', 'New lead, not reached', 'Third attempt due at 2:00 PM', 'Call', ''],
  ['Otis Randle', 'Policy issued', 'Welcome call due', 'Call', ''],
];
export const queue = () => app({
  active: 'callback-recovery', cls: 'v-queue', title: 'Who to call next', sub: 'Derek Owens, 6 waiting', tools: pick('Everything due'),
  label: 'Work queue screen: the customers an agent should contact next and why',
  body: `<ul class="q n">${map(QUEUE, ([n, w, s, a, k]) => `<li class="${k}"><b>${n}</b><p>${w}</p><small>${s}</small><span aria-hidden="true">${a}</span></li>`)}</ul>`,
});

/* ── Call Network ─────────────────────────────────────────────────────── */
const VENDORS = [['Meridian Media', 312, 49, 38], ['Bright Path Calls', 188, 45, 17], ['Tri-State Leads', 96, 38, 5]];
const TAKERS = [['Your agents', 412, 'First, while anyone licensed is free', 100], ['Hillcrest Insurance', 118, '118 of 120 today', 98], ['Oak & Main Agency', 66, '66 of 150 today', 44]];
export const network = () => `
<figure class="lanes n" aria-label="Call Network: calls arrive from three vendors, pass your rules, and go to your own agents first and then to two buyers">
  <div class="side"><p class="cap">Who sends you calls</p>${map(VENDORS, ([v, c, p, a]) => `<div class="node"><b>${v}</b><p>${c} calls at ${usd(p)}</p><small>${usd((c * p) / a, 0)} per application</small></div>`)}</div>
  <svg class="wires" viewBox="0 0 120 420" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70C70 70 50 210 120 210M0 210H120M0 350C70 350 50 210 120 210"/></svg>
  <div class="gate"><p class="t">Your rules</p><ul>${map(['Licensed in the caller’s state', 'Not on your do-not-call list', 'Not a known litigator', 'Inside campaign hours', 'Buyer has room under its cap', 'Buyer confirms before it rings'], (r) => `<li>${icon('check')}${r}</li>`)}</ul></div>
  <svg class="wires gold" viewBox="0 0 120 420" preserveAspectRatio="none" aria-hidden="true"><path class="main" d="M0 210C70 210 50 70 120 70"/><path d="M0 210H120M0 210C70 210 50 350 120 350"/></svg>
  <div class="side"><p class="cap">Who takes them</p>${map(TAKERS, ([v, c, s, w], i) => `<div class="node${i === 0 ? ' own' : ''}"><b>${v}</b><p>${num(c)} calls</p><i style="--w:${w}%"></i><small>${s}</small></div>`)}</div>
</figure>`;
if (VENDORS.reduce((a, v) => a + v[1], 0) !== TAKERS.reduce((a, t) => a + t[1], 0)) throw new Error('calls in and calls out differ');

/* The calls that went to buyers: 118 and 66, by the vendor who sent them. */
const MARGIN = [['Meridian Media', 96, 4, 4704, 6240], ['Bright Path Calls', 58, 3, 2610, 3480], ['Tri-State Leads', 30, 11, 1140, 1050]];
if (MARGIN.reduce((a, m) => a + m[1], 0) !== TAKERS[1][1] + TAKERS[2][1]) throw new Error('calls sold and calls taken by buyers differ');
export const margin = () => `<figure class="shot v-margin" aria-label="Revenue and margin screen: what each vendor’s calls cost and sold for"><div class="app solo"><div class="work">
  <div class="bar"><div><p class="t">Revenue and margin</p><p class="s">Overflow sold to buyers this week, by vendor</p></div><div class="tools">${pick('By vendor')}</div></div>
  <table class="ledger wide n"><thead><tr><th scope="col">Vendor</th><th scope="col">Calls sold</th><th scope="col">Returned</th><th scope="col">You paid</th><th scope="col">Sold for</th><th scope="col">Margin</th></tr></thead><tbody>${map(MARGIN, ([v, c, r, a, b]) => `<tr><th scope="row">${v}</th><td>${c}</td><td class="${r / c > 0.2 ? 'neg' : ''}">${r}</td><td>${usd(a)}</td><td>${usd(b)}</td><td class="${b < a ? 'neg' : 'pos'}">${b > a ? '+' : ''}${usd(b - a)}</td></tr>`)}</tbody></table></div></div></figure>`;

/* ── Private Label ────────────────────────────────────────────────────── */
const BRANDS = [
  { k: 'summit', name: 'Summit Ridge Insurance', short: 'Summit Ridge', host: 'agents.summitridge.example', rail: '#17324A', act: '#1F6E8C', tint: '#E6F0F4', mark: '<path d="M2 26 14 6l7 11 4-6 9 15z" fill="#fff"/><path d="m14 6 4.500 7-4.500 3-4-3z" fill="#8CC7DA"/>' },
  { k: 'harvest', name: 'Harvest Family Life', short: 'Harvest', host: 'agents.harvestfamily.example', rail: '#2D3A25', act: '#51702F', tint: '#EBF1E3', mark: '<path d="M18 28V10M18 18c-8 0-11-5-11-10 7 0 11 4 11 10zM18 14c0-6 4-10 11-10 0 6-4 10-11 10z" fill="#D7E2A8" stroke="#D7E2A8" stroke-width="1.500"/>' },
  { k: 'beacon', name: 'Beacon Senior Benefits', short: 'Beacon', host: 'agents.beaconsenior.example', rail: '#5A1F2B', act: '#A33A4A', tint: '#F8E9EA', mark: '<path d="M12 28h12L21 10h-6z" fill="#fff"/><path d="M18 2v5M6 8l6 2M30 8l-6 2" stroke="#F1B9A2" stroke-width="2.500" stroke-linecap="round"/>' },
];
export const privateLabel = () => `
<div class="pl" data-brands style="--r:${BRANDS[0].rail};--a:${BRANDS[0].act};--t:${BRANDS[0].tint}">
  <div class="swatch" role="group" aria-label="Show the platform as a different agency">${map(BRANDS, (b, i) => `<button type="button" aria-pressed="${i === 0}" data-r="${b.rail}" data-a="${b.act}" data-t="${b.tint}" data-k="${b.k}"><i style="background:${b.rail}"></i>${b.name}</button>`)}</div>
  <figure class="shot v-pl" aria-label="The agency portal shown in a partner’s own name, logo and colors">
    <div class="browser" aria-hidden="true">${map(BRANDS, (b, i) => `<span data-for="${b.k}"${i ? ' hidden' : ''}>https://${b.host}</span>`)}</div>
    <div class="app"><div class="rail" aria-hidden="true"><div class="mark">${map(BRANDS, (b, i) => `<span class="bm" data-for="${b.k}"${i ? ' hidden' : ''}><svg viewBox="0 0 36 32" width="34" height="30">${b.mark}</svg>${b.short}</span>`)}</div><span class="on">Today</span><span>Calls</span><span>Customers</span><span>Applications</span><span>Quote</span><span>Coaching</span><span>Commissions</span></div>
    <div class="work"><div class="bar"><div><p class="t">Good morning, Angela</p><p class="s">Three agencies, 41 agents, 26 on calls</p></div><div class="tools"><span class="act">Bring on an agency</span></div></div>
      <ul class="kp n"><li><span>Applications today</span><b>38</b></li><li><span>Closing</span><b>10.9%</b></li><li><span>Annual premium today</span><b>$29,410</b></li></ul>
      <table class="ledger n"><thead><tr><th scope="col">Agency</th><th scope="col">Agents</th><th scope="col">Calls</th><th scope="col">Applications</th><th scope="col">Closing</th></tr></thead><tbody>${map([['Main office', 18, 164, 20], ['Franklin branch', 14, 119, 12], ['Coastal team', 9, 66, 6]], ([n, a, c, p]) => `<tr><th scope="row">${n}</th><td>${a}</td><td>${c}</td><td>${p}</td><td>${((p / c) * 100).toFixed(1)}%</td></tr>`)}</tbody></table>
    </div></div>
  </figure>
</div>`;
