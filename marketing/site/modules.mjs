// The working demonstrations. Each one is used on the homepage and again on
// the page that explains it, so they are written once.
import data from './data.mjs';
import { esc } from './layout.mjs';
const json = (id, x) => `<script type="application/json" id="${id}">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>`;
const clock = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const logo = (c, alt) => `<img src="/assets/carriers/${c}.webp" alt="${esc(alt)}" loading="lazy">`;
export const tick = '<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12"/><path d="m7 12.3 3.4 3.4L17.2 9" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const play = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-play" d="M7 4.5v15l12.5-7.5z"/><path class="i-pause" d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/></svg>';

/* 1. The example call, drawn from its own recording. */
export const call = () => {
  const L = data.call.lines, d = data.call.dur, at = (i) => (L[i].t0 / d * 100).toFixed(1);
  const marks = [[0, 'Alex answers'], [5, 'Alex asks for 15 minutes'], [6, '“Yes”'], [7, 'Alex introduces Marcus']];
  return `<section class="call" id="call" aria-label="Example call">
<div class="call-say"><button class="call-play" type="button" aria-label="Play the example call">${play}</button>
<div class="call-words"><p class="call-who">Hear The Handshake</p><p class="call-line" aria-live="off">Listen to our AI win a call and hand it to your agent.</p></div>
<p class="call-clock"><span>0:00</span> of ${clock(d)}</p></div>
<div class="call-wave"><canvas></canvas><input type="range" min="0" max="${d}" step="0.1" value="0" aria-label="Position in the call"></div>
<ol class="call-marks">${marks.map(([i, t]) => `<li style="left:${at(i)}%"><button type="button" data-at="${L[i].t0}">${t}</button></li>`).join('')}</ol>
<audio src="/assets/media/handshake.mp3" preload="none"></audio>
<details class="script"><summary>Read the call</summary><dl>${L.map((l) => `<div><dt>${l.who}</dt><dd>${l.say}</dd></div>`).join('')}</dl></details>
${json('call-data', data.call)}</section>`;
};

/* 2. The Handshake, step by step. */
export const steps = () => `<div class="hs" data-steps>
<ol class="hs-steps">
<li data-step="0"><h3>Alex answers and qualifies</h3><p>The call is picked up right away. Alex finds out why the person called, which state they live in, how old they are and whether they live at home.</p><div class="hs-in"></div></li>
<li data-step="1"><h3>Alex gets a yes</h3><p>Before the call goes to anyone, Alex asks one question. The caller has to say yes to it.</p><div class="hs-in"></div></li>
<li data-step="2"><h3>Alex introduces your agent</h3><p>Dorothy hears who Marcus is and why he is the right person to talk to. Marcus hears that Dorothy is ready. Then Alex drops off and they start.</p><div class="hs-in"></div></li>
</ol>
<div class="hs-stage" aria-hidden="true">
<div class="hs-view v0"><p class="hs-name">Dorothy Henson</p><p class="hs-sub">Calling about final expense coverage</p><ul><li>${tick}Lives in Florida</li><li>${tick}72 years old</li><li>${tick}Lives at home</li></ul></div>
<div class="hs-view v1"><blockquote>Do you have 15 minutes to submit a quote application with the licensed agent to see what you qualify for?</blockquote><p class="hs-yes">“Yes, I do.”</p></div>
<div class="hs-view v2"><div class="hs-pair"><span class="disc d">D</span><i></i><span class="disc m">MB</span></div>
<div class="hs-two"><div><h4>Dorothy hears</h4><p>“Marcus is one of our top final expense specialists, and he helps families in Florida with this every day.”</p></div><div><h4>Marcus hears</h4><p>“Marcus, Dorothy is ready to complete a quote application and see what she qualifies for.”</p></div></div></div>
</div></div>`;

/* 3. Agent Assist. Without scripting this reads as the finished form. */
export const assist = () => {
  const talk = [['Marcus', 'What’s your full name and date of birth?'], ['Dorothy', 'Dorothy Henson. March 4th, 1954.'], ['Marcus', 'Do you have any health conditions?'], ['Dorothy', 'Diabetes. I take gabapentin for my feet.'], ['Marcus', 'And who should the money go to?'], ['Dorothy', 'My daughter, Renee.'], ['Dorothy', 'I’d like to think about it, though.']];
  const f = [['Name', 'Dorothy Henson', 1], ['Date of birth', 'March 4, 1954', 1], ['Age', '72', 1], ['State', 'Florida', -1], ['Condition', 'Diabetes with nerve pain', 3], ['Medication', 'Gabapentin', 3], ['Who gets the money', 'Renee, daughter', 5]];
  return `<div class="assist" data-assist>
<div class="assist-talk"><div class="panel-head"><h3>Dorothy and Marcus</h3><button type="button" class="again" data-again>Play again</button></div><ol>${talk.map(([w, t], i) => `<li class="${w === 'Dorothy' ? 'them' : 'us'}" data-i="${i}"><b>${w}</b><p>${t}</p></li>`).join('')}</ol></div>
<div class="assist-form"><div class="panel-head"><h3>Quote application</h3><p>From the call</p></div><dl>${f.map(([k, v, i]) => `<div data-f="${i}"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
<div class="assist-help" data-f="6"><h4>She wants to think about it. Say this:</h4><p>“That makes sense. Is it the price or the coverage you’d like to think over?”</p></div></div>
</div>`;
};

/* 4. The quoter. Prices came from the NetEnroll quote engine. */
export const quoter = () => {
  const C = data.carriers, base = Object.entries(data.quotes.none).sort((a, b) => a[1][1] - b[1][1]);
  const t = [['nerve', 'Diabetes with nerve pain', 'Takes gabapentin'], ['copd', 'COPD', 'Takes albuterol'], ['afib', 'AFib', 'Takes Eliquis'], ['bp', 'High blood pressure', 'Takes lisinopril']];
  return `<div class="quoter" data-quoter>
<form class="q-who"><h3>Dorothy, 72</h3><p>Florida, no tobacco<br>$10,000 of coverage</p>
<fieldset><legend>Add her health</legend>${t.map(([k, n, m]) => `<label><input type="checkbox" value="${k}"><span><b>${n}</b>${m}</span></label>`).join('')}</fieldset>
<p class="q-note" aria-live="polite">Lowest price: Trinity Life at $58.40 a month.</p></form>
<ol class="q-list">${base.map(([k, [, p]], i) => `<li data-c="${k}"${i ? '' : ' class="best"'}><span class="q-logo${k === 'gcu' ? ' dark' : ''}">${logo(C[k].img, C[k].name)}</span><span class="q-type">Covered from day one</span><span class="q-price"><b>$${p.toFixed(2)}</b> a month</span></li>`).join('')}</ol>
${json('quote-data', { carriers: Object.fromEntries(Object.entries(C).map(([k, v]) => [k, v.name])), quotes: data.quotes })}
</div><p class="small">Example prices from the NetEnroll quote engine for a woman aged 72 in Florida who does not use tobacco, $10,000 of final expense coverage, paid monthly. The carrier sets the final price and decides who is approved.</p>`;
};
const wallOrder = [['mooo', 'Mutual of Omaha'], ['aetna', 'CVS Health Aetna'], ['trans', 'Transamerica'], ['americo', 'Americo'], ['foresters', 'Foresters Financial'], ['aflac', 'Aflac'], ['corebridge', 'Corebridge Financial'], ['gerber', 'Gerber Life Insurance'], ['amam', 'American Amicable'], ['physicians', 'Physicians Mutual'], ['sbli', 'SBLI'], ['gtl', 'Guarantee Trust Life'], ['liberty', 'Liberty Bankers'], ['fidelity', 'Fidelity Life'], ['lifeshield', 'LifeShield National Insurance'], ['trinity', 'Trinity Life Insurance Company'], ['combined', 'Combined, a Chubb company'], ['better', 'BetterLife'], ['cica', 'CICA Life'], ['sentinel', 'Sentinel Security Life'], ['security', 'Security National Life'], ['ahl', 'American Home Life'], ['rna', 'Royal Neighbors of America'], ['catholic', 'Catholic Financial Life'], ['bankersf', 'Bankers Fidelity'], ['sons', 'Sons of Norway'], ['continental', 'Continental Life'], ['gcu', 'GCU']];
export const wall = () => `<ul class="wall">${wallOrder.map(([c, n]) => `<li${c === 'gcu' ? ' class="dark"' : ''}>${logo(c, n)}</li>`).join('')}</ul>`;
export const wallFiles = wallOrder.map((x) => x[0]);

/* 5. Calls checked against the rules they were bought on. */
const calls = [['9:04', 'A', '12:32', 'Application sent', 0], ['9:11', 'B', '17:49', 'Qualified, quoted', 0], ['9:18', 'C', '0:41', 'Too short', 1], ['9:26', 'C', '3:12', 'Outside your states', 1], ['9:33', 'A', '19:55', 'Application sent', 0], ['9:40', 'C', '2:05', 'Called twice today', 1], ['9:52', 'B', '10:26', 'Qualified, quoted', 0], ['10:03', 'C', '1:18', 'Over your age limit', 1], ['10:09', 'B', '0:33', 'Too short', 1], ['10:14', 'A', '15:43', 'Qualified, callback set', 0]];
const COST = 65;
export const ledger = () => {
  const bad = calls.filter((c) => c[4]), pub = ['A', 'B', 'C'].map((p) => { const a = calls.filter((c) => c[1] === p), g = a.filter((c) => !c[4]).length; return [p, g, a.length]; });
  return `<div class="ledger" data-ledger>
<div class="l-main"><div class="l-tabs" role="group" aria-label="Which calls to show"><button type="button" aria-pressed="true" data-show="all">All calls</button><button type="button" aria-pressed="false" data-show="bad">Your money back</button></div>
<div class="l-scroll" tabindex="0" role="region" aria-label="Calls this morning"><table><thead><tr><th scope="col">Time</th><th scope="col">Publisher</th><th scope="col">Length</th><th scope="col">What we found</th><th scope="col">You paid</th></tr></thead><tbody>${calls.map(([t, p, l, w, b]) => `<tr${b ? ' class="bad"' : ''}><td>${t}</td><td>Publisher ${p}</td><td>${l}</td><td>${b ? '<span class="flag">Refund</span>' : ''}${w}</td><td>$${COST}.00</td></tr>`).join('')}</tbody></table></div></div>
<div class="l-side"><p class="l-total"><span>Your money back</span><b>$${(bad.length * COST).toFixed(2)}</b>${bad.length} of ${calls.length} calls this morning weren’t what you paid for</p>
<ul>${pub.map(([p, g, n]) => `<li><div><b>Publisher ${p}</b><span>${g === n ? 'Buy more' : g === 0 ? 'Stop buying' : 'Keep watching'}</span></div><meter min="0" max="${n}" value="${g}">${g} of ${n}</meter><p>${g} of ${n} calls were good</p></li>`).join('')}</ul></div>
</div><p class="small">Example calls and prices.</p>`;
};

/* 6. Morgan. The footage is the product; the question is a voiced line. */
export const morgan = () => `<div class="lost"><h3>The call your agent keeps losing</h3><p class="lost-c"><b>Customer</b>“I already have life insurance.”</p><p class="lost-a"><b>Your agent</b>“Okay, no problem. Have a good day.”</p></div>
<div class="morgan" data-morgan>
<div class="m-video"><video src="/assets/media/morgan-coaching.mp4" poster="/assets/media/morgan-poster.jpg" preload="none" playsinline width="720" height="648" aria-label="Morgan explains the objection, plays the customer, then coaches the agent"></video>
<button type="button" class="m-play"><span>${play}</span>Watch Morgan fix it</button><p class="m-tag coach">Coaching your agent</p></div>
<ol class="m-script">${data.coach.map((c) => `<li class="${c.who === 'Your agent' ? 'us' : /coaching/.test(c.who) ? 'coach' : 'them'}"><button type="button" data-at="${c.t0}" data-end="${c.t1}"><b>${c.who}</b>${c.say}</button></li>`).join('')}</ol>
</div>`;

/* 7. What a better close rate is worth. Arithmetic on the visitor's numbers. */
export const calc = () => {
  const r = (id, label, min, max, step, v, pre, post) => `<div class="c-row"><label for="c-${id}">${label}</label><output for="c-${id}" data-pre="${pre}" data-post="${post}">${pre}${v}${post}</output><input id="c-${id}" type="range" min="${min}" max="${max}" step="${step}" value="${v}"></div>`;
  return `<form class="calc" data-calc><div class="c-in">${r('calls', 'Calls you buy each month', 50, 3000, 50, 400, '', '')}${r('cost', 'What you pay for a call', 10, 200, 5, 65, '$', '')}${r('now', 'Sales from every 100 calls today', 1, 40, 1, 12, '', '')}${r('next', 'Sales from every 100 calls after coaching', 1, 50, 1, 15, '', '')}${r('comm', 'What you earn on a sale', 100, 2000, 50, 700, '$', '')}</div>
<div class="c-out" aria-live="polite"><p>That is</p><p class="c-big"><b data-o="sales">12</b> more sales a month</p><p class="c-mid">and <b data-o="money">$8,400</b> more in commission, from the same calls.</p><p class="c-cpa">You would spend <b data-o="cpa2">$433</b> on calls for each sale, down from <b data-o="cpa1">$542</b>.</p><p class="small">This is arithmetic on your own numbers. It is not a promise of results.</p></div></form>`;
};

/* 8. Live floor, for call centers. */
const seats = [['Marcus Bell', 'talk', 'Quoting Dorothy H.', 412], ['Tasha Reed', 'talk', 'On an application', 903], ['Luis Ortega', 'open', 'Ready for a call', 38], ['Dana Cole', 'talk', 'Just introduced by Alex', 21], ['Priya Nair', 'notes', 'Writing notes', 55], ['Ben Foster', 'open', 'Ready for a call', 12], ['Kim Alvarez', 'talk', 'Handling an objection', 540], ['Owen Price', 'away', 'On a break', 300]];
export const floor = () => `<div class="floor" data-floor><div class="f-top"><p><b data-n="talk">4</b> talking</p><p><b data-n="open">2</b> ready</p><p><b data-n="notes">1</b> finishing up</p><p><b data-n="away">1</b> away</p></div><ul>${seats.map(([n, s, w, t]) => `<li class="${s}" data-t="${t}"><b>${n}</b><span>${w}</span><time>${clock(t)}</time></li>`).join('')}</ul></div><p class="small">Example team.</p>`;

/* 9. The same portal under another name, for IMOs and FMOs. */
export const brands = () => `<div class="brands" data-brands><div class="b-pick"><div role="group" aria-label="Choose an example brand">${[['Harbor Life Group', '#2B3BFF', 'H'], ['Redstone Benefits', '#A8251F', 'R'], ['Evergreen Senior Partners', '#14683D', 'E']].map(([n, c, l], i) => `<button type="button" aria-pressed="${!i}" data-name="${n}" data-c="${c}" data-l="${l}"><i style="background:${c}"></i>${n}</button>`).join('')}</div></div>
<div class="b-app" aria-hidden="true"><div class="b-side"><p class="b-logo"><i>H</i><span>Harbor Life Group</span></p><ol><li class="on">Today</li><li>Live calls</li><li>Customers</li><li>Quotes</li><li>Applications</li><li>Coaching</li></ol></div><div class="b-main"><p class="b-hi">Good morning, Marcus</p><div class="b-call"><p>Dorothy Henson is on the line</p><span>Answer</span></div><ul><li><b>3</b>callbacks due today</li><li><b>2</b>applications need a signature</li><li><b>1</b>practice session with Morgan</li></ul></div></div></div><p class="small">Example brands.</p>`;

export const film = () => `<section class="film" id="film"><div class="wrap"><h2>See the whole thing in two minutes</h2><div class="film-box"><video src="/assets/media/netenroll-film.mp4" poster="/assets/media/film-poster.jpg" preload="none" playsinline width="1920" height="1080" aria-label="NetEnroll film"></video><button type="button" class="film-play"><span>${play}</span>Watch the film</button></div></div></section>`;

export const ask = (h, p, product = '') => `<section class="ask"><div class="wrap"><h2>${h}</h2><div><p>${p}</p><p class="acts"><a class="btn light" href="/demo${product ? '?product=' + product : ''}">Request a demo</a><a class="btn outline" href="tel:+19045128487">Call 904-512-8487</a></p></div></div></section>`;
export const faq = (list) => `<section class="sec faq"><div class="wrap split"><h2>Questions agencies ask</h2><div>${list.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;

/* 10. Objections and what appears on the agent's screen. */
export const objections = () => `<div class="pairs">${[['It costs too much.', 'What would feel comfortable each month? Let’s see what that covers.'], ['I already have something through work.', 'Good, keep it. What happens to it when you stop working?'], ['I need to talk to my daughter first.', 'She’ll want to hear this too. Can we get her on the phone now?']].map(([a, b]) => `<div><p class="p-them">“${a}”</p><p class="p-say">“${b}”</p></div>`).join('')}</div>`;
