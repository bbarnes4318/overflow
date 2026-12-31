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
