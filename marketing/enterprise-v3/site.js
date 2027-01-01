'use strict';
const nav=document.getElementById('navigation');
const mobile=document.querySelector('.mobile-toggle');
const disclosures=[...document.querySelectorAll('.nav-disclosure')];
function closeMenus(except){for(const b of disclosures){if(b===except)continue;b.setAttribute('aria-expanded','false');document.getElementById(b.getAttribute('aria-controls')).hidden=true;}}
function closeMobile(){mobile.setAttribute('aria-expanded','false');nav.classList.remove('open');closeMenus();}
mobile.addEventListener('click',()=>{if(mobile.getAttribute('aria-expanded')==='true')closeMobile();else{nav.classList.add('open');mobile.setAttribute('aria-expanded','true');}});
for(const button of disclosures)button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')==='true';closeMenus(button);button.setAttribute('aria-expanded',String(!open));document.getElementById(button.getAttribute('aria-controls')).hidden=open;});
document.addEventListener('click',e=>{if(!e.target.closest('.header')){closeMenus();if(nav.classList.contains('open'))closeMobile();}});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const open=disclosures.find(b=>b.getAttribute('aria-expanded')==='true');if(open){closeMenus();open.focus();}else if(nav.classList.contains('open')){closeMobile();mobile.focus();}});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMobile();});
window.matchMedia('(max-width:1000px)').addEventListener('change',closeMobile);
const views=[...document.querySelectorAll('[data-view]')];
for(const button of views)button.addEventListener('click',()=>{
 for(const b of views)b.setAttribute('aria-pressed',String(b===button));
 for(const panel of document.querySelectorAll('[data-panel]'))panel.hidden=panel.dataset.panel!==button.dataset.view;
});


// A comparison of two fictional quote states, not a live insurance calculator.
for (const comparison of document.querySelectorAll('.ne-quote-comparison')) {
 const controls=comparison.querySelector('.quote-view-control');
 const feedback=comparison.querySelector('.quote-feedback');
 const buttons=[...comparison.querySelectorAll('[data-quote-state]')];
 if(!controls||!feedback||!buttons.length)continue;
 controls.hidden=false;feedback.hidden=false;
 const descriptions={initial:'Carrier A is the lowest-priced option in the initial example.',updated:'The updated comparison moves Carrier B to the first position and flags Carrier A for review.'};
 function select(state){
  for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.quoteState===state));
  for(const panel of comparison.querySelectorAll('[data-quote-panel]'))panel.classList.toggle('quote-selected',panel.dataset.quotePanel===state);
  feedback.textContent=descriptions[state];
 }
 for(const b of buttons)b.addEventListener('click',()=>select(b.dataset.quoteState));
 select('initial');
}
