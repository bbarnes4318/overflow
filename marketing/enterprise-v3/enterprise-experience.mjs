// Original marketing representations of NetEnroll software workflows.
// All applicant/agent records, quotes and coaching examples are illustrative.
import { HANDSHAKE_QUESTION, HANDSHAKE_INTRODUCTION } from './handshake.mjs';
export const handshakeImage=()=>`<figure class="enterprise-ai-visual">
  <img src="/assets/enterprise-v4/handshake-ai.webp" width="1536" height="1024" alt="A connected television sends an inbound voice signal through an AI confirmation engine to a licensed agent's headset." fetchpriority="high">
  <div class="ai-stage-labels"><div><span>Consumer calls</span><b>CTV response</b></div><div><span>Intent confirmed</span><b>NetEnroll Handshake</b></div><div><span>Agent connected</span><b>Licensed producer</b></div></div>
  <figcaption>Conceptual illustration of the AI Handshake workflow.</figcaption>
</figure>`;
export const handoffConsole=()=>`<div class="ex-console handoff-console" aria-label="Illustrative AI voice call handoff">
 <div class="ex-console-head"><span>NetEnroll <b>Handshake</b></span><span class="ex-status"><i></i> Inbound CTV</span></div>
 <div class="ex-call-header"><div class="ex-signal" aria-hidden="true">${Array.from({length:35},(_,i)=>'<i style="--bar:'+(14+((i*17+13)%75))+'%"></i>').join('')}</div><div><span class="ex-mini-label">AI voice agent</span><strong>Confirming intent</strong></div></div>
 <div class="ex-chat"><p>${HANDSHAKE_QUESTION}</p><div class="ex-response"><span>Prospect</span><b>Yes.</b></div></div>
 <div class="ex-transfer"><span><i>✓</i></span><div><strong>Ready for quote application</strong><small>Affirmative response received</small></div></div>
 <div class="ex-handoff"><span>Licensed Final Expense agent</span><strong>Introduction &amp; handoff</strong></div>
 <div class="ex-introduction"><span class="ex-mini-label">Illustrative agent introduction</span><p>“${HANDSHAKE_INTRODUCTION}”</p></div><div class="ex-caption">Illustrative sequence. Confirmed intent is not coverage approval.</div>
</div>`;
export const coachStudio=()=>`<div class="ex-console coach-studio" aria-label="Illustrative Morgan AI sales coaching">
 <div class="ex-console-head"><span>NetEnroll <b>Coach</b></span><span class="ex-status"><i></i> Practice session</span></div>
 <div class="coach-studio-top"><div class="voice-core" aria-hidden="true"><span></span><span></span><span></span><i></i></div><div><span class="ex-mini-label">Morgan · Illustrative coaching session</span><h3>Morgan</h3><p>Objection handling</p></div></div>
 <div class="coach-studio-body"><div class="coach-transcript"><span class="ex-mini-label">Prospect objection</span><p>The prospect says the premium feels too high.</p></div><div class="coach-advice"><span class="ex-mini-label">Coaching guidance</span><h4>Uncover the concern before reducing the coverage.</h4><p>Ask what concerns them about the premium. Listen to their answer, then connect available options to their goals and budget.</p></div></div>
 <div class="coach-next"><span>Practice your response</span><b>Listen → Clarify → Respond</b></div><div class="ex-caption">Illustrative coaching session. AI video coaching where enabled.</div>
</div>`;
export const productionMap=()=>`<div class="ex-console production-map" aria-label="Agency production reporting metrics">
 <div class="ex-console-head"><span>NetEnroll <b>Production</b></span><span>Agency overview</span></div>
 <div class="production-rail"><div><span>Acquisition</span><strong>Calls &amp; spend</strong><small>Source · publisher · campaign</small></div><div><span>Sales</span><strong>Quotes</strong><small>Disposition · cost per quote</small></div><div><span>Business</span><strong>Applications</strong><small>Submitted · cost per application</small></div></div>
 <div class="production-axis"><span>Compare performance by</span><div><b>Agent</b><b>Campaign</b><b>Publisher</b></div></div>
 <div class="production-insight"><strong>Where should the next acquisition dollar go?</strong><p>Connect acquisition spend and submitted business in the same reporting workflow.</p></div>
 <div class="ex-caption">Metric categories, not fabricated business results.</div>
</div>`;
