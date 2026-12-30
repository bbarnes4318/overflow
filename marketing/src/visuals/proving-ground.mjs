import { map, icon } from '../components/ui.mjs';
import { app, tag, pick } from './app.mjs';

let seed = 11;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const wave = (n, marks) => `<svg class="wave" viewBox="0 0 ${n * 8} 120" preserveAspectRatio="none" aria-hidden="true">${Array.from({ length: n }, (_, i) => { const h = 10 + rnd() * 78 * (0.45 + 0.55 * Math.abs(Math.sin(i / 7))); const hit = marks.some(([a, b]) => i >= a && i <= b); return `<rect class="${hit ? 'hit' : ''}" x="${i * 8}" y="${(60 - h / 2).toFixed(1)}" width="4" height="${h.toFixed(1)}" rx="1.500"/>`; }).join('')}</svg>`;

/* The coach on video, drawn as a lit figure in the brand's own tones. No face
   and no likeness: the real one is chosen by the agency. */
export const coachFigure = () => `<svg class="coach" viewBox="0 0 480 440" preserveAspectRatio="xMidYMin slice" role="img" aria-label="The AI coach on a video call, drawn as a figure in soft light">
  <defs><linearGradient id="cw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5B4274"/><stop offset=".55" stop-color="#3A2749"/><stop offset="1" stop-color="#22162C"/></linearGradient>
  <linearGradient id="cf" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="#C7B2DA"/><stop offset=".42" stop-color="#8568A3"/><stop offset="1" stop-color="#4C3563"/></linearGradient>
  <linearGradient id="cs" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="#7B5E98"/><stop offset=".5" stop-color="#4E3866"/><stop offset="1" stop-color="#2C1D39"/></linearGradient></defs>
  <rect width="480" height="440" fill="url(#cw)"/>
  <path d="M0 0h70l120 440H0z" fill="#fff" opacity=".045"/><path d="M96 0h34l120 440h-34z" fill="#fff" opacity=".035"/>
  <path d="M362 58h76v112h-76z" fill="none" stroke="#7C6293" stroke-width="2"/><path d="M376 72h48v84h-48z" fill="#CFAA63" opacity=".16"/>
  <path d="M52 440c4-92 50-128 124-146l64-18 64 18c74 18 120 54 124 146z" fill="url(#cs)"/>
  <path d="M206 218h68v62c-6 26-62 26-68 0z" fill="#5F4579"/>
  <path d="M176 294l30-14 34 62 34-62 30 14-46 146h-36z" fill="#E9E0F0" opacity=".9"/><path d="M206 280l34 62-20 26-34-68zM274 280l-34 62 20 26 34-68z" fill="#C4B1D5"/>
  <path d="M240 64c50 0 76 36 74 86-2 56-34 96-74 96s-72-40-74-96c-2-50 24-86 74-86z" fill="url(#cf)"/>
  <path d="M240 50c62 0 92 40 84 104l-10 22c0-36-10-58-28-72-30 16-68 18-98 4-12 12-20 34-20 66l-12-20c-8-64 22-104 84-104z" fill="#1F1428"/>
  <g fill="#2B1B38"><path d="M190 148c8-7 24-8 34-1l-1 5c-10-4-22-4-32 1zM258 147c10-7 26-6 34 1l-1 5c-10-5-22-5-32-1z" opacity=".62"/><path d="M194 162c8-6 20-6 28 1-8 6-20 6-28-1zM260 163c8-7 20-7 28-1-8 7-20 7-28 1z" opacity=".55"/><path d="M242 156l10 36c-4 6-14 7-20 3 8 0 10-4 10-39z" opacity=".3"/><path d="M216 212c14 7 34 7 48-1-6 11-15 15-24 15s-18-4-24-14z" opacity=".5"/><path d="M240 246c40 0 72-40 74-96-10 40-34 72-74 96z" opacity=".3"/></g></svg>`;

export const loop = () => `
<figure class="loop" aria-label="How coaching works: the call is graded, the agent talks it through with an AI coach, and the change is checked on later calls">
  <div class="l-call"><div class="hd"><p class="t">Harold M., 8:41</p><span class="grade">C</span></div>${wave(110, [[24, 31], [58, 66]])}
    <ul class="moments n"><li><b>2:06</b><span>Quoted $84 before asking what Harold could afford</span></li><li><b>4:52</b><span>“I’ll think about it” went unanswered</span></li></ul></div>
  <div class="l-coach">${coachFigure()}<div class="cap2"><p>“Harold had just told you he’s on a fixed income. What could you have asked him right there?”</p><span>AI coach, on video</span></div></div>
  <div class="l-proof"><p class="t">Asks for a comfortable budget before the price</p>
    <div class="dots"><div><p class="n"><b>3</b> of 10 calls before</p><ol aria-hidden="true">${map([1, 0, 0, 1, 0, 0, 0, 1, 0, 0], (d) => `<li class="${d ? 'y' : ''}"></li>`)}</ol></div><div><p class="n"><b>8</b> of 10 calls after</p><ol aria-hidden="true">${map([1, 1, 0, 1, 1, 1, 1, 0, 1, 1], (d) => `<li class="${d ? 'y' : ''}"></li>`)}</ol></div></div>
    <p class="s">Real calls only. Practice never counts as proof.</p></div>
</figure>`;

const PILLARS = [['Script', 20, 88], ['Discovery and listening', 40, 71], ['Objections and closing', 30, 64], ['Compliance', 10, 100]];
const score = PILLARS.reduce((a, [, w, s]) => a + (w * s) / 100, 0);
export const scorecard = () => app({
  active: 'proving-ground', cls: 'v-score', title: 'Call grade', sub: 'Marcus Bell with Harold Meeks, December 14', tools: pick('Your grading standard'),
  label: 'Call grade screen: four weighted parts of the grade and the moments behind them',
  body: `<div class="score"><div class="left"><div class="g"><b>C</b><p class="n">${score.toFixed(0)} out of 100</p></div>
    <ul class="pill n">${map(PILLARS, ([n, w, s]) => `<li><p><span>${n}</span><small>${w}% of the grade</small><b>${s}</b></p><i style="--w:${s}%"></i></li>`)}</ul></div>
    <ol class="ev n"><li>${tag('Missed', 'bad')}<div><b>Comfortable monthly budget</b><p>“So that one would run you eighty-four a month.”</p><small>2:06, before any question about budget</small></div></li>
    <li>${tag('Missed', 'bad')}<div><b>Isolates the real concern</b><p>“Okay, no problem, I’ll let you think about it.”</p><small>4:52</small></div></li>
    <li>${tag('Done well', 'ok')}<div><b>Who the coverage protects</b><p>“Tell me about your son. Does he live close by?”</p><small>1:18</small></div></li>
    <li>${tag('Done well', 'ok')}<div><b>Waiting period explained before the close</b><p>“For the first two years it pays back what you’ve put in, plus interest.”</p><small>6:33</small></div></li></ol></div>`,
});
