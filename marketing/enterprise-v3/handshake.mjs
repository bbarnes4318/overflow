// Public explanation of the owner-specified NetEnroll Handshake. This is a
// descriptive example, not a live call, a consent record or an insurance quote.
export const HANDSHAKE_INTRODUCTION = 'Dorothy, I’m connecting you with Alex, a licensed Final Expense agent who can help you compare coverage options and see what you qualify for. Alex, Dorothy has confirmed she has 15 minutes and is ready to complete a quote application to see what she qualifies for.';
export const HANDSHAKE_QUESTION = 'Do you have 15 minutes to submit a quote application with a licensed agent to see what you qualify for?';
export function conversation({compact=false}={}){
 return `<div class="handshake-dialog${compact?' compact':''}" aria-label="Illustrative NetEnroll Handshake conversation">
 <div class="hs-dialog-head"><span class="hs-orb" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><div><strong>NetEnroll Handshake</strong><small>Illustrative conversation</small></div></div>
 <div class="hs-turn"><small>AI voice agent</small><blockquote>“${HANDSHAKE_QUESTION}”</blockquote></div>
 <div class="hs-response"><span class="hs-check" aria-hidden="true">✓</span><div><small>Prospect</small><strong>“Yes.”</strong></div></div>
 <div class="hs-transfer"><span class="hs-check" aria-hidden="true">✓</span><div><strong>Introduced to a licensed agent</strong><small>The AI establishes the licensed producer’s role and introduces the caller’s confirmed intent.</small></div></div>
 <div class="hs-introduction"><small>Illustrative agent introduction</small><blockquote>“${HANDSHAKE_INTRODUCTION}”</blockquote></div>
 </div>`;
}
export function handshakeFlow(){
 return `<ol class="hs-flow"><li><span>01</span><div><h3>They call you.</h3><p>A consumer responds to Final Expense television advertising and initiates a call.</p></div></li><li><span>02</span><div><h3>AI earns the yes.</h3><p>NetEnroll asks the time-and-intent question and waits for an affirmative answer. No affirmative answer, no Handshake transfer.</p></div></li><li><span>03</span><div><h3>Your producer takes over.</h3><p>The AI sets up the licensed producer as the person who can explain the options, and communicates that the caller is ready to spend 15 minutes completing a quote application. The agent takes over the coverage conversation.</p></div></li></ol>`;
}
export const heroScene=()=>`<div class="hs-hero-scene" aria-label="Illustrative NetEnroll Handshake: affirmative intent then licensed-agent introduction">
 <div class="hs-hero-top"><span>NetEnroll<span class="brand-accent"> Handshake</span></span><span class="hs-live"><i></i> Final Expense CTV</span></div>
 <div class="hs-hero-core"><div class="hs-orbit" aria-hidden="true"><div class="hs-orbit-inner"><div class="hs-wave">${[12,25,44,64,36,77,51,27,47,70,36,24,12].map(h=>`<i style="--h:${h}px"></i>`).join('')}</div></div></div><span class="hs-core-label">AI voice agent</span><h2>Protect the opening.</h2><p>“${HANDSHAKE_QUESTION}”</p></div>
 <div class="hs-confirm"><div class="hs-confirm-left"><span>Prospect</span><strong>“Yes.”</strong></div><div class="hs-confirm-divider"></div><div class="hs-confirm-right"><span class="hs-check">✓</span><div><strong>Intent confirmed</strong><small>Introduced to a licensed agent</small></div></div></div>
 <p class="hs-disclosure">Illustrative call sequence · An affirmative answer is not an insurance approval or completed sale.</p>
 </div>`;
export const ctvScene=()=>heroScene();
export const performanceScene=()=>`<div class="ne-economics" aria-label="Illustrative agency performance workflow">
 <p class="ne-overline">NetEnroll Production</p><h3>Follow the money.</h3><p>Trace opportunities through each part of the sales process.</p>
 <div class="ne-econ-lines">${[['Acquisition','Call volume · acquisition cost'],['Conversation','Answered calls · dispositions'],['Quotation','Quotes · cost per quote'],['Submitted business','Applications · cost per application']].map(([a,b],i)=>`<div><span class="ne-econ-node">${i+1}</span><div><b>${a}</b><small>${b}</small></div><i aria-hidden="true">→</i></div>`).join('')}</div>
 <div class="ne-econ-footer"><strong>Review outcomes alongside acquisition spend.</strong><small>Metric categories, not customer performance or results.</small></div>
 </div>`;
