import {groups,solutions} from './content.mjs';
import {productHref} from './products.mjs';
import {heroVisuals} from './product-visuals.mjs';

const tour=[
 ['producer-desk','Answer the call','Follow the script, capture the caller’s needs and keep call controls within reach.'],
 ['quote','Compare coverage','Use the information you collected to compare configured carrier options and premiums.'],
 ['policy-center','Track the application','Keep the submission date, carrier and policy status with the client record.'],
 ['crm','Follow up','Give the next call an owner, a due date and the context from the last conversation.']
];
const wave=Array.from({length:66},(_,i)=>'<i style="height:'+Math.round(4+Math.abs(Math.sin(i*1.7)*Math.cos(i*.22))*27)+'px"></i>').join('');
const actions='<div class="nactions"><a class="ncta" href="/demo">Request a demo <span>↗</span></a><a href="/products/live-calls/">Explore inbound calls →</a></div>';
export function agencyHome(){return `
<div class="ne">
<section class="nhero"><div class="frame">
<div class="ncopy"><p class="ntag">Insurance sales &amp; agency operations</p>
<h1>Write more policies.<br>Know what each<br>sale costs<span>.</span></h1>
<p>NetEnroll brings inbound calls, quotes and follow-up into one workspace. Track your cost per application by agent, campaign and publisher.</p>
${actions}</div>
<div class="nphoto"><img src="/assets/producer.webp" alt="Insurance producer speaking with a caller" fetchpriority="high" width="1250" height="833">
<div class="ncall"><small>Producer Desk <span>Sample call</span></small><b>Final Expense · TV inbound</b><div class="nsound"><strong>Connected</strong><div aria-hidden="true">${wave}</div>02:18</div></div></div>
</div></section>
<nav class="nbar" aria-label="On this page"><div class="frame">${[['live-floor','Inbound calls'],['platform','Producer workspace'],['net-return','Acquisition costs'],['coach','AI coaching'],['private-label','Agency management']].map(([id,t])=>`<a href="#${id}">${t} ↘</a>`).join('')}</div></nav>
<section id="why" class="frame nblock nsplit"><div id="live-floor"><p class="ntag">Final Expense CTV inbound calls</p><h2>The person on the other end called you.</h2><p>When viewers call the number on a connected TV ad, NetEnroll routes the conversation to an available, eligible producer. Your agency chooses the campaigns and destinations.</p><div id="pricing" class="nactions"><a href="/demo?product=live-calls">Ask about availability →</a><a href="/insurance-calls#pricing">Call programs ↗</a></div></div>
<img width="1000" height="667" loading="lazy" src="/assets/viewer.webp" alt="A viewer calling after seeing an insurance commercial"></section>
<section class="ntour" id="platform"><div class="frame nblock"><span id="proving-ground"></span><p class="ntag">Inside the producer workspace</p><h2>Stay with the caller from hello to application.</h2>
<div class="nsteps"><div id="closing-room">${tour.map(([key,title,desc],i)=>`<button data-view="${key}" type="button" aria-controls="view-${key}" aria-pressed="${!i}">${title}<span>${desc}</span></button>`).join('')}</div>
<div id="callback-recovery">${tour.map(([key,title],i)=>`<div id="view-${key}" data-panel="${key}" ${i?'hidden':''}>${heroVisuals[key]()}<a href="/products/${key}/">Explore ${groups[0].products.find(([name])=>productHref(name)==='/products/'+key+'/')[0]} →</a></div>`).join('')}</div></div></div></section>
<section id="net-return" class="nblock frame nsplit"><div><p class="ntag">Agency performance</p><h2>What does a submitted application cost you?</h2><p>Compare campaigns, publishers and agents by what they produce. Try your numbers here to see how a change in conversion affects acquisition cost.</p><a href="/performance/">Explore production reporting →</a></div>
<div class="ncalc"><small>Monthly scenario · Illustrative figures</small>
${[['Billable calls',100,3000,100,500,''],['Cost per call',1,100,1,40,'$'],['Calls resulting in applications',1,50,1,10,'%']].map(([label,min,max,step,val,unit],i)=>`<label>${label}<b></b><input type="range" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${label}"></label>`).join('')}
<output aria-live="polite"></output><small>Call spend only. Excludes operating costs and policy placement.</small></div></section>
<section class="ncoach" id="coach"><div class="frame nblock nsplit"><div class="nreview"><small>Coaching example · Price objection</small><div class="nsound" aria-hidden="true"><div>${wave}</div></div><blockquote>“I like the coverage, but I can’t afford that every month.”</blockquote><b>Practice the next question</b><p>“What monthly amount would feel comfortable? We can compare coverage at that price.”</p></div><div><p class="ntag">NetEnroll Coach</p><h2>When the caller hesitates, what does your agent say next?</h2><p>Review the recording and transcript together. Use AI roleplay to practice the objection that stalled the sale, then check the next calls for progress.</p><a href="/platform/#coach">Explore coaching →</a></div></div></section>
<section id="private-label" class="frame nblock"><div class="nsplit"><div><p class="ntag">Agency management</p><h2>Run every team under your brand.</h2><p>Set producer access, distribute calls and track commissions across your organization. Give each team a workspace with your agency’s identity.</p></div><div id="call-network">${solutions.map(s=>`<a href="/solutions/${s.slug}/">${s.nav}<span>↗</span></a>`).join('')}</div></div>
<details><summary>Explore all NetEnroll products</summary><div class="nlist">${groups.map(g=>`<div><b>${g.label}</b>${g.products.map(([name])=>`<a href="${productHref(name)}">${name} →</a>`).join('')}</div>`).join('')}</div></details></section>
<section class="nend"><div class="frame"><h2>Bring a campaign to your demo.</h2><p>We’ll walk through how a call reaches an agent and where the application shows up in your reports.</p>${actions}</div></section></div>`}

