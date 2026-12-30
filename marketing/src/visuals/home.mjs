import { icon, map, usd, initials } from '../components/ui.mjs';

/* A voice-shaped trace. Seeded, so a build never changes the picture. */
const trace = (n, seed, h, gap = 6, hot = () => false) => {
  let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  return `<svg class="w" viewBox="0 0 ${n * gap} ${h}" preserveAspectRatio="none" aria-hidden="true">${Array.from({ length: n }, (_, i) => {
    const a = Math.max(0.07, (0.3 + 0.7 * Math.abs(Math.sin(i / 5.3 + seed) * Math.cos(i / 17 + seed))) * (0.35 + 0.65 * r())), y = (h * (1 - a)) / 2;
    return `<rect x="${i * gap + 1}" y="${y.toFixed(1)}" width="${gap - 2.4}" height="${(h * a).toFixed(1)}" rx="1.5" fill="${hot(i) ? '#D3A552' : 'currentColor'}"/>`;
  }).join('')}</svg>`;
};

const who = (n, bg, line, t) => `<div class="p"><span class="face" style="background:${bg}" aria-hidden="true">${initials(n)}</span><div><b>${n}</b><small>${line}</small></div><span class="t">${t}</span></div>`;
const CALLS = [
  ['Nicole Barrett', '#5B2E8C', 'TV inbound calls', '12:40', '11 calls today, 2 applications', 11],
  ['Heather Lane', '#80591A', 'Live transfers', '21:05', '8 calls today, 2 applications', 29],
  ['Marcus Bell', '#6F4E9A', 'Purchased callbacks', '0:48', '13 calls today, 1 application', 47],
];
export const floor = () => `<div class="floor">
  <div class="call on">${who('Derek Owens', '#6F4E9A', 'TV inbound calls, Tennessee', '6:12')}${trace(64, 7, 92)}
    <dl class="day"><div><dt>Calls today</dt><dd>14</dd></div><div><dt>Applications</dt><dd>3</dd></div><div><dt>Closing</dt><dd>21%</dd></div></dl>
    <div class="ctl"><span>Listen</span><span>Whisper</span><span>Join</span></div></div>
  ${map(CALLS, ([n, c, st, t, s, seed]) => `<div class="call">${who(n, c, st, t)}${trace(48, seed, 46)}<p class="s">${s}</p></div>`)}
  <div class="call ready off-small">${who('Tanya Shaw', '#443B4C', 'Licensed in 31 states', '')}<p class="s">Ready for the next call</p></div>
</div>`;

const MOMENTS = [
  { k: 'm1', t: '2:06', label: 'Price came first', q: [['Derek', 'So for ten thousand in coverage you’re looking at about eighty-four dollars a month.'], ['Harold', 'Oh. That’s more than I was thinking.']], h: 'Ask what’s comfortable before you quote', p: 'Derek gave a price before he knew the budget. It’s the step he misses most.', before: 3, after: 8 },
  { k: 'm2', t: '4:52', label: 'Objection left open', q: [['Harold', 'Let me think about it and call you back.'], ['Derek', 'Okay, sure. You have a good day.']], h: 'Find out what he’s thinking about', p: 'Your script has an answer here. It was on the screen and wasn’t used.', before: 2, after: 6 },
  { k: 'm3', t: '1:10', label: 'Strong start', q: [['Harold', 'My wife passed in March, and it was a lot on the kids.'], ['Derek', 'I’m sorry, Harold. Who would be handling things for you?']], h: 'Keep doing this', p: 'He slowed down, used the name and asked the right question. Worth playing to new agents.', before: 9, after: 9 },
];
const LEN = 341, sec = (t) => { const [m, s] = t.split(':'); return m * 60 + +s; };
const N = 190, spots = MOMENTS.map((m) => (sec(m.t) / LEN) * N);
const ordered = [...MOMENTS].sort((a, b) => sec(a.t) - sec(b.t));
const dots = (n) => `<i aria-hidden="true">${map(Array.from({ length: 10 }), (_, i) => `<u${i < n ? ' class="y"' : ''}></u>`)}</i>`;
export const review = () => `<div class="review" data-tabs>
  <div class="track" style="color:#6E5684">${trace(N, 13, 120, 6, (i) => spots.some((x) => Math.abs(i - x) < 5))}</div>
  <div class="marks" role="tablist" aria-label="Moments in Harold’s call">${map(ordered, (m) => `<button type="button" role="tab" id="t-${m.k}" aria-controls="${m.k}" aria-selected="${m.k === 'm1'}"><b>${m.t}</b>${m.label}</button>`)}</div>
  ${map(ordered, (m) => `<div class="moment" id="${m.k}" role="tabpanel" aria-labelledby="t-${m.k}"${m.k === 'm1' ? '' : ' hidden'}>
    <div>${map(m.q, ([n, s]) => `<blockquote><span class="who">${n}</span>“${s}”</blockquote>`)}</div>
    <div><h3>${m.h}</h3><p>${m.p}</p><div class="dots">${m.before === m.after ? `<span><b>${m.after}</b> of his last 10 calls</span>${dots(m.after)}` : `<span><b>${m.before}</b> of 10 calls before coaching</span>${dots(m.before)}<span><b>${m.after}</b> of 10 calls after coaching</span>${dots(m.after)}`}</div></div></div>`)}
</div>`;

const LINES = [
  { n: 'Harold Meeks', due: 1003.2, paid: 501.6 },
  { n: 'Lorraine Pitts', due: 712.8, paid: 0, late: 41 },
  { n: 'Ruth Caldwell', due: 767.18, paid: 767.18 },
];
export const owed = () => {
  const short = LINES.reduce((s, l) => s + l.due - l.paid, 0);
  return `<div class="owed"><div class="big"><b>${usd(short)}</b><p>still owed on one carrier’s December statement. Two policies out of 58, found in the import.</p></div>
  <div class="lines">${map(LINES, (l) => {
    const gap = l.due - l.paid, st = gap === 0 ? ['ok', 'Paid in full'] : l.late ? ['wait', `${l.late} days late`] : ['bad', `${usd(gap, 2)} short`];
    return `<div class="line"><b>${l.n}</b><span class="st ${st[0]}">${st[1]}</span><div class="bar"><i style="width:${(l.paid / l.due) * 100}%"></i></div><small>${usd(l.paid, 2)} paid</small><small>${usd(l.due, 2)} expected</small></div>`; })}</div></div>`;
};

/* 184 calls in: 66 sold on to two buyers, the rest kept by the agency's own agents. */
export const network = () => {
  const bought = 184, sold = [['Buyer in Texas', 40, 62], ['Buyer in Florida', 26, 58]], n = sold.reduce((s, b) => s + b[1], 0), cost = 38, m = sold.reduce((s, b) => s + b[1] * (b[2] - cost), 0);
  return `<div class="flow"><div class="r"><div>TV campaign<span>${bought} calls today at ${usd(cost)}</span></div><b>${bought}</b></div>
  <div class="r"><div>Your own agents<span>Rung first, by license</span></div><b>${bought - n}</b></div>
  ${map(sold, (b) => `<div class="r"><div>${b[0]}<span>${usd(b[2])} a call, inside today’s cap</span></div><b>${b[1]}</b></div>`)}
  <div class="r y"><div>Margin on overflow<span>After what the calls cost you</span></div><b>${usd(m)}</b></div></div>`;
};

const BRANDS = [['Cedar Ridge', 'agents.cedarridge.example', '#17403A'], ['Harbor Senior', 'app.harborsenior.example', '#1E3F73'], ['Redwood Legacy', 'redwoodlegacy.example', '#7A2E25']];
export const brands = () => `<div data-brands><div class="brand"><div class="bh"><div data-name>${BRANDS[0][0]}</div><span data-url>${BRANDS[0][1]}</span></div><div class="bb"><div><small>Premium written today</small><b>$6,480</b></div><span class="go">Take calls</span></div><ul class="bl"><li><b>Main office</b><span>14 agents</span></li><li><b>Tampa branch</b><span>6 agents</span></li><li><b>Pruitt agency</b><span>4 agents</span></li></ul></div>
  <div class="sw">${map(BRANDS, (b, i) => `<button type="button" aria-pressed="${!i}" aria-label="Show it as ${b[0]}" style="background:${b[2]}" data-n="${b[0]}" data-u="${b[1]}" data-c="${b[2]}"></button>`)}<span>Try another agency</span></div></div>`;
