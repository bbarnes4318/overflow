// The product, shown working. Each module returns one complete screen: what it
// does on one side, the software doing it on the other. Used on the homepage
// and as the opening of the page that explains it.
import data from './data.mjs';
import { esc } from './layout.mjs';
import { icon } from './icons.mjs';
const json = (id, x) => `<script type="application/json" id="${id}">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>`;
const clock = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const logo = (c, alt) => `<img src="/assets/carriers/${c}.webp" alt="${esc(alt)}" loading="eager" fetchpriority="low" decoding="async">`;
const play = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-play" d="M8 5v14l11-7z"/><path class="i-pause" d="M7.5 5h3v14h-3zM13.5 5h3v14h-3z"/></svg>';
export { icon };

/* The words beside a product window. level 1 opens a page and carries the button. */
export const copy = ({ h, p, pts = [], link, level = 2, product }) => `<div class="copy"><h${level}>${h}</h${level}><p class="lead">${p}</p>${pts.length ? `<ul class="pts">${pts.map(([i, t, d]) => `<li>${icon(i)}<div><b>${t}</b>${d ? `<span>${d}</span>` : ''}</div></li>`).join('')}</ul>` : ''}${level === 1 ? `<p class="acts"><a class="btn" href="/demo${product ? '?product=' + product : ''}">Request a demo</a></p>` : ''}${link ? `<p class="go"><a href="${link[0]}">${link[1]}</a></p>` : ''}</div>`;
export const scene = (cls, inner, id = '') => `<section class="scene ${cls}"${id ? ` id="${id}"` : ''}><div class="wrap">${inner}</div></section>`;
const duo = (o, win, flip) => scene(`${o.on || ''} ${o.level === 1 ? 'open' : ''}`.trim(), `<div class="duo${flip ? ' flip' : ''}">${copy(o)}<div class="show">${win}</div></div>`, o.id);

/* The frame every screen of the product sits in. */
const NAV = [['today', 'Today'], ['live', 'Live calls'], ['customers', 'Customers'], ['quote', 'Quotes'], ['file', 'Applications'], ['coach', 'Coaching'], ['report', 'Reports']];
const rail = (on) => `<div class="rail" aria-hidden="true"><img src="/assets/favicon.svg" alt="NetEnroll">${NAV.map(([i]) => `<i${i === on ? ' class="on"' : ''}>${icon(i)}</i>`).join('')}</div>`;
const win = (on, cls, attr, inner) => `<div class="win ${cls}" ${attr}>${rail(on)}${inner}</div>`;
const av = (t, c = '') => `<span class="av ${c}" aria-hidden="true">${t}</span>`;

/* 1. A live call. The recording runs the screen: words, checks and hand-off. */
export const call = () => {
  const L = data.call.lines, d = data.call.dur;
  const done = [[6.4, 'Calling about final expense coverage'], [10.2, 'Doesn’t want her kids stuck with the bill'], [18.66, 'Has 15 minutes for an application'], [20.1, 'Marcus is licensed in Florida and free'], [29.1, 'Introduced by name']];
  return win('live', 'live call', 'id="call" role="group" aria-label="Example call"', `<div class="w-main">
<div class="w-head">${av('DH', 'them')}<div><b>Dorothy Henson</b><span>Final expense, Florida</span></div><p class="chip on">Alex is on the call</p></div>
<ol class="say" tabindex="0" aria-label="What was said">${L.map((l, i) => `<li class="${l.who === 'Dorothy' ? 'them' : 'us'}" data-i="${i}"><b>${l.who}</b><p>${l.say}</p></li>`).join('')}</ol>
<div class="player"><button class="call-play" type="button" aria-label="Play the example call">${play}</button><div class="call-wave"><p class="call-hint">Hear our AI win the call</p><canvas></canvas><input type="range" min="0" max="${d}" step="0.1" value="0" aria-label="Position in the call"></div><p class="call-clock"><span>0:00</span> / ${clock(d)}</p></div>
<audio src="/assets/media/handshake.mp3" preload="none"></audio></div>
<div class="w-side"><h3>What Alex has done</h3><ol class="checks">${done.map(([t, s]) => `<li data-at="${t}">${icon('tick')}<span>${s}</span></li>`).join('')}</ol>
<div class="to" data-at="20.1"><p>Going to</p><div>${av('MB', 'us')}<div><b>Marcus Bell</b><span>Final expense specialist</span></div><em><i>Ready</i><i>On the line</i></em></div></div></div>
${json('call-data', data.call)}`);
};

/* 2. The Handshake: one line, three stops. */
export const steps = ({ h, p, link, id }) => scene('dark', `<div class="head"><h2>${h}</h2><div><p class="lead">${p}</p>${link ? `<p class="go"><a href="${link[0]}">${link[1]}</a></p>` : ''}</div></div>
<ol class="track">
<li><h3>Alex answers and qualifies</h3><p>The call is picked up right away. Alex finds out why they called, their state, their age and whether they live at home.</p><div class="stop"><div class="who">${av('DH', 'them')}<div><b>Dorothy Henson</b><span>Calling about final expense</span></div></div><ul class="ok">${['Lives in Florida', '72 years old', 'Lives at home'].map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul></div></li>
<li><h3>Alex gets a yes</h3><p>Before the call goes to anyone, Alex asks one question. The caller has to say yes to it.</p><div class="stop"><p class="bub us"><b>Alex</b>“Do you have 15 minutes to submit a quote application with the licensed agent to see what you qualify for?”</p><p class="bub them"><b>Dorothy</b>“Yes, I do.”</p></div></li>
<li><h3>Alex introduces your agent</h3><p>Dorothy hears why Marcus is the right person. Marcus hears that Dorothy is ready. Then Alex drops off.</p><div class="stop"><p class="bub us"><b>Dorothy hears</b>“Marcus is one of our top final expense specialists, and he helps families in Florida with this every day.”</p><p class="bub us"><b>Marcus hears</b>“Marcus, Dorothy is ready to complete a quote application and see what she qualifies for.”</p></div></li>
</ol>`, id);

/* 3. Agent Assist. Without scripting this reads as the finished form. */
export const assist = (o) => {
  const talk = [['Marcus', 'What’s your full name and date of birth?'], ['Dorothy', 'Dorothy Henson. March 4th, 1954.'], ['Marcus', 'Do you have any health conditions?'], ['Dorothy', 'Diabetes. I take gabapentin for my feet.'], ['Marcus', 'And who should the money go to?'], ['Dorothy', 'My daughter, Renee.'], ['Dorothy', 'I’d like to think about it, though.']];
  const f = [['Name', 'Dorothy Henson', 1], ['Date of birth', 'March 4, 1954', 1], ['Age', '72', 1], ['State', 'Florida', -1], ['Condition', 'Diabetes with nerve pain', 3], ['Medication', 'Gabapentin', 3], ['Who gets the money', 'Renee, daughter', 5]];
  return duo(o, win('file', 'assist', 'data-assist', `<div class="a-talk"><div class="w-head"><b>Conversation</b><button type="button" class="again" data-again>Play again</button></div><ol>${talk.map(([w, t], i) => `<li class="${w === 'Dorothy' ? 'them' : 'us'}" data-i="${i}"><b>${w}</b><p>${t}</p></li>`).join('')}</ol></div>
<div class="a-form"><div class="w-head"><b>Quote application</b><p class="chip">Filled in from the call</p></div><dl>${f.map(([k, v, i]) => `<div data-f="${i}"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>
<div class="tip" data-f="6"><b>She wants to think about it. Say this:</b><p>“That makes sense. Is it the price or the coverage you’d like to think over?”</p></div>`));
};

/* 4. The quoter. Prices came from the NetEnroll quote engine. */
export const quoter = (o) => {
  const C = data.carriers, base = Object.entries(data.quotes.none).sort((a, b) => a[1][1] - b[1][1]);
  const t = [['nerve', 'Diabetes with nerve pain', 'Takes gabapentin'], ['copd', 'COPD', 'Takes albuterol'], ['afib', 'AFib', 'Takes Eliquis'], ['bp', 'High blood pressure', 'Takes lisinopril']];
  return duo(o, win('quote', 'quoter', 'data-quoter', `<form class="q-who"><div class="who">${av('DH', 'them')}<div><b>Dorothy, 72</b><span>Florida, no tobacco</span></div></div><p class="q-amt"><b>$10,000</b> of coverage</p>
<fieldset><legend>Add her health</legend>${t.map(([k, n, m]) => `<label><input type="checkbox" value="${k}"><span><b>${n}</b>${m}</span></label>`).join('')}</fieldset></form>
<div class="q-main"><ul class="q-list">${base.map(([k, v], i) => `<li data-c="${k}"${i ? '' : ' class="best"'}><span class="q-logo${k === 'gcu' ? ' dark' : ''}">${logo(C[k].img, C[k].name)}</span><span class="q-type">Covered from day one</span><span class="q-price"><b>$${v[1].toFixed(2)}</b> a month</span></li>`).join('')}</ul>
<p class="q-note" aria-live="polite">Lowest price: Trinity Life at $58.40 a month.</p></div>`) + `<p class="fine">Example prices from the NetEnroll quote engine for a woman aged 72 in Florida who does not use tobacco, $10,000 of final expense coverage, paid monthly. The carrier sets the final price and decides who is approved.</p>${json('quote-data', { carriers: Object.fromEntries(Object.entries(C).map(([k, v]) => [k, v.name])), quotes: data.quotes })}`, o.level !== 1);
};
const wallOrder = [['mooo', 'Mutual of Omaha'], ['aetna', 'CVS Health Aetna'], ['trans', 'Transamerica'], ['americo', 'Americo'], ['foresters', 'Foresters Financial'], ['aflac', 'Aflac'], ['corebridge', 'Corebridge Financial'], ['gerber', 'Gerber Life Insurance'], ['amam', 'American Amicable'], ['physicians', 'Physicians Mutual'], ['sbli', 'SBLI'], ['gtl', 'Guarantee Trust Life'], ['liberty', 'Liberty Bankers'], ['fidelity', 'Fidelity Life'], ['lifeshield', 'LifeShield National Insurance'], ['trinity', 'Trinity Life Insurance Company'], ['combined', 'Combined, a Chubb company'], ['better', 'BetterLife'], ['cica', 'CICA Life'], ['sentinel', 'Sentinel Security Life'], ['security', 'Security National Life'], ['ahl', 'American Home Life'], ['rna', 'Royal Neighbors of America'], ['catholic', 'Catholic Financial Life'], ['bankersf', 'Bankers Fidelity'], ['sons', 'Sons of Norway'], ['continental', 'Continental Life'], ['gcu', 'GCU']];
export const wallFiles = wallOrder.map((x) => x[0]);
export const wall = () => `<ul class="wall">${wallOrder.map(([c, n]) => `<li${c === 'gcu' ? ' class="dark"' : ''}>${logo(c, n)}</li>`).join('')}</ul>`;
/* One quiet row of them, under the opening. */
export const strip = () => { const few = ['mooo', 'aetna', 'trans', 'americo', 'foresters', 'aflac', 'corebridge', 'sbli']; return `<section class="strip"><div class="wrap"><p>Quote the carriers you’re appointed with, side by side</p><ul>${few.map((c) => `<li>${logo(c, wallOrder.find((x) => x[0] === c)[1])}</li>`).join('')}</ul></div></section>`; };

/* 5. Calls checked against the rules they were bought on. */
const calls = [['9:04', 'A', '12:32', 'Application sent', 0], ['9:11', 'B', '17:49', 'Qualified, quoted', 0], ['9:18', 'C', '0:41', 'Too short', 1], ['9:26', 'C', '3:12', 'Outside your states', 1], ['9:33', 'A', '19:55', 'Application sent', 0], ['9:40', 'C', '2:05', 'Called twice today', 1], ['9:52', 'B', '10:26', 'Qualified, quoted', 0], ['10:03', 'C', '1:18', 'Over your age limit', 1], ['10:09', 'B', '0:33', 'Too short', 1], ['10:14', 'A', '15:43', 'Qualified, callback set', 0]];
const COST = 65;
export const ledger = (o) => {
  const bad = calls.filter((c) => c[4]), pub = ['A', 'B', 'C'].map((p) => { const a = calls.filter((c) => c[1] === p), g = a.filter((c) => !c[4]).length; return [p, g, a.length]; });
  return duo(o, win('report', 'ledger', 'data-ledger', `<div class="l-main"><div class="w-head"><b>Calls this morning</b><div class="l-tabs" role="group" aria-label="Which calls to show"><button type="button" aria-pressed="true" data-show="all">All calls</button><button type="button" aria-pressed="false" data-show="bad">To refund</button></div></div>
<div class="l-scroll" tabindex="0" role="region" aria-label="Calls this morning"><table><thead><tr><th scope="col">Time</th><th scope="col">Publisher</th><th scope="col">Length</th><th scope="col">Checked against your criteria</th><th scope="col">You paid</th></tr></thead><tbody>${calls.map(([t, p, l, w, b]) => `<tr${b ? ' class="bad"' : ''}><td>${t}</td><td>Publisher ${p}</td><td>${l}</td><td><span class="${b ? 'flag' : 'good'}">${w}</span></td><td>$${COST}.00</td></tr>`).join('')}</tbody></table></div></div>
<div class="l-side"><p class="l-total"><span>You can get refunded</span><b>$${(bad.length * COST).toFixed(2)}</b>${bad.length} of ${calls.length} calls didn’t meet your criteria</p>
<ul>${pub.map(([p, g, n]) => `<li><div><b>Publisher ${p}</b><span>${g === n ? 'Buy more' : g === 0 ? 'Stop buying' : 'Keep watching'}</span></div><meter min="0" max="${n}" value="${g}">${g} of ${n}</meter><p>${g} of ${n} calls were good</p></li>`).join('')}</ul></div>`) + '<p class="fine">Example calls and prices.</p>');
};

/* 6. Morgan. All of it is footage of the product. */
export const morgan = (o) => {
  const C = data.coach, ch = [[0, 'The sale they missed', '“Notice what you did after he answered. Nothing.”'], [1, 'How to win it next time', '“‘I already have insurance’ isn’t a wall. It’s a door.”'], [2, 'Practice, out loud', 'Morgan plays the customer and your agent sells to her.'], [3, 'What to ask', '“Ask him what he thinks happens to his wife then.”'], [5, 'Why it worked', '“You just have to stay one question longer than feels comfortable.”']];
  return duo({ ...o, on: 'dark' + (o.level === 1 ? ' coachpage' : '') }, `<div class="m-video" data-morgan><video src="/assets/media/morgan-coaching.mp4" poster="/assets/media/morgan-poster.jpg" preload="none" playsinline width="720" height="648" aria-label="Morgan shows the agent the sale they missed, plays the customer, then tells the agent what to ask"></video><p class="m-tag">Coaching your agent</p><p class="m-cap" aria-hidden="true"></p><button type="button" class="m-play"><span>${play}</span>Watch Morgan coach</button></div>
<div class="m-side"><ol class="m-script">${ch.map(([i, t, s]) => `<li><button type="button" data-at="${C[i].t0}"><b>${t}</b><span>${s}</span></button></li>`).join('')}</ol>
<details class="m-read"><summary>Read the whole session</summary><dl>${C.map((c) => `<div><dt>${c.who}</dt><dd>${c.say}</dd></div>`).join('')}</dl></details></div>${json('coach-data', C)}`, false).replace('class="show"', 'class="show m-show"');
};

/* 7. What a better close rate is worth. Arithmetic on the visitor's numbers. */
export const calc = (o) => {
  const r = (id, label, min, max, step, v, pre, post) => `<div class="c-row"><label for="c-${id}">${label}</label><output for="c-${id}" data-pre="${pre}" data-post="${post}">${pre}${v}${post}</output><input id="c-${id}" type="range" min="${min}" max="${max}" step="${step}" value="${v}"></div>`;
  return duo(o, `<form class="calc" data-calc><div class="c-in">${r('calls', 'Calls you buy each month', 50, 3000, 50, 400, '', '')}${r('cost', 'What you pay for a call', 10, 200, 5, 65, '$', '')}${r('now', 'Sales from every 100 calls today', 1, 40, 1, 12, '', '')}${r('next', 'Sales from every 100 calls after coaching', 1, 50, 1, 15, '', '')}${r('comm', 'What you earn on a sale', 100, 2000, 50, 700, '$', '')}</div>
<div class="c-out" aria-live="polite"><p class="c-big"><b data-o="sales">12</b> more sales a month</p><p class="c-mid"><b data-o="money">$8,400</b> more in commission, from the same calls</p><p class="c-cpa"><b data-o="cpa2">$433</b> spent on calls for each sale, down from <b data-o="cpa1">$542</b></p></div></form><p class="fine">This is arithmetic on your own numbers. It is not a promise of results.</p>`, o.flip);
};

/* 8. Live floor, for call centers. */
const seats = [['Marcus Bell', 'talk', 'Quoting Dorothy H.', 412], ['Tasha Reed', 'talk', 'On an application', 903], ['Luis Ortega', 'open', 'Ready for a call', 38], ['Dana Cole', 'talk', 'Just introduced by Alex', 21], ['Priya Nair', 'notes', 'Writing notes', 55], ['Ben Foster', 'open', 'Ready for a call', 12], ['Kim Alvarez', 'talk', 'Handling an objection', 540], ['Owen Price', 'away', 'On a break', 300]];
export const floor = (o) => duo(o, win('live', 'floor', 'data-floor', `<div class="f-main"><div class="w-head"><b>Live floor</b><p class="f-top"><span><b data-n="talk">4</b> talking</span><span><b data-n="open">2</b> ready</span><span><b data-n="notes">1</b> finishing up</span><span><b data-n="away">1</b> away</span></p></div><ul>${seats.map(([n, s, w, t]) => `<li class="${s}" data-t="${t}">${av(n.split(' ').map((x) => x[0]).join(''), 'us')}<b>${n}</b><span>${w}</span><time>${clock(t)}</time></li>`).join('')}</ul></div>`) + '<p class="fine">Example team.</p>');

/* 9. The same portal under another name, for IMOs and FMOs. */
export const brands = (o) => duo(o, `<div class="brands" data-brands><div class="b-pick" role="group" aria-label="Choose an example brand">${[['Harbor Life Group', '#2B3BFF', 'H'], ['Redstone Benefits', '#A8251F', 'R'], ['Evergreen Senior Partners', '#14683D', 'E']].map(([n, c, l], i) => `<button type="button" aria-pressed="${!i}" data-name="${n}" data-c="${c}" data-l="${l}"><i style="background:${c}"></i>${n}</button>`).join('')}</div>
<div class="win b-app" aria-hidden="true"><div class="b-side"><p class="b-logo"><i>H</i><span>Harbor Life Group</span></p><ol>${NAV.slice(0, 6).map(([i, n], k) => `<li${k ? '' : ' class="on"'}>${icon(i)}${n}</li>`).join('')}</ol></div><div class="b-main"><p class="b-hi">Good morning, Marcus</p><div class="b-call">${av('DH', 'them')}<p><b>Dorothy Henson is on the line</b>Final expense, Florida</p><span>Answer</span></div><ul><li><b>3</b>callbacks due today</li><li><b>2</b>applications need a signature</li><li><b>1</b>practice session with Morgan</li></ul></div></div></div><p class="fine">Example brands.</p>`);

/* 10. Objections, as the agent sees them. */
export const objections = ({ h, p }) => scene('paper', `<div class="head"><h2>${h}</h2><p class="lead">${p}</p></div><ul class="pairs">${[['It costs too much.', 'What would feel comfortable each month? Let’s see what that covers.'], ['I already have something through work.', 'Good, keep it. What happens to it when you stop working?'], ['I need to talk to my daughter first.', 'She’ll want to hear this too. Can we get her on the phone now?']].map(([a, b]) => `<li><p class="bub them"><b>Customer</b>“${a}”</p><p class="bub us"><b>Your agent</b>“${b}”</p></li>`).join('')}</ul>`);

export const film = () => scene('film', `<div class="head"><h2>See the whole thing in two minutes</h2><p class="lead">The call, the quote, the application, the refunds and the coaching, start to finish.</p></div><div class="film-box"><video src="/assets/media/netenroll-film.mp4" poster="/assets/media/film-poster.jpg" preload="none" playsinline width="1920" height="1080" aria-label="NetEnroll film"></video><button type="button" class="film-play"><span>${play}</span>Watch the film</button></div>`, 'film');

export const ask = (h, p, product = '') => `<section class="ask"><div class="wrap"><div><h2>${h}</h2><p class="lead">${p}</p></div><p class="acts"><a class="btn ember" href="/demo${product ? '?product=' + product : ''}">Request a demo</a><a class="btn line" href="tel:+19045128487">Call 904-512-8487</a></p></div></section>`;
export const faq = (list, id = '') => scene('faqs', `<h2>Questions agencies ask</h2><div class="faq">${list.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`, id);
