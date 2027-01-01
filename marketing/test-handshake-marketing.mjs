import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { pages, render } from './enterprise-v3/site.mjs';
import { HANDSHAKE_QUESTION, HANDSHAKE_INTRODUCTION } from './enterprise-v3/handshake.mjs';
import { products, productHref } from './enterprise-v3/products.mjs';
import { groups } from './enterprise-v3/content.mjs';

const routes = Object.fromEntries(pages.map(p=>[p.path,render(p)]));
test('Handshake is explained consistently without making approval or result guarantees',()=>{
  assert.equal(HANDSHAKE_QUESTION,'Do you have 15 minutes to submit a quote application with a licensed agent to see what you qualify for?');
  for(const path of ['/','/inbound-calls/','/products/live-calls/']){
    const html=routes[path];
    assert.ok(html.includes(HANDSHAKE_QUESTION),path);
    assert.match(html,/affirmative answer/i);
    assert.match(html,/licensed agent/i);
    assert.match(html,/introduction|introduces/i);
    assert.doesNotMatch(html,/guaranteed (sale|approval|conversion)|100% (qualified|conversion)/i);
    assert.doesNotMatch(html,/handshake-agent\.webp|handshake-consumer\.webp|agency-coaching\.webp/);
  }
});
test('Keep all product, account, resource and demo inquiry paths',()=>{
  for(const group of groups)for(const [name] of group.products)assert.ok(routes['/'].includes('href="'+productHref(name)+'"'),name);
  for(const p of products)assert.ok(routes['/products/'+p.slug+'/'].includes('href="/demo?product='+p.slug+'"'));
  for(const [path,html] of Object.entries(routes)){
    assert.match(html,/href="\/insurance-calls#pricing"/,path);
    assert.match(html,/href="\/aca-agent-recruiting"/,path);
    assert.match(html,/href="\/licensing-value"/,path);
    assert.match(html,/href="\/agency-planner"/,path);
    assert.match(html,/href="\/a2p-registration"/,path);
    assert.match(html,/href="\/terms"/,path);
    assert.equal((html.match(/<h1[ >]/g)||[]).length,1,path);
    const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(ids.length,new Set(ids).size,path+' duplicate IDs');
    for(const [,target] of html.matchAll(/aria-(?:controls|labelledby|describedby)="([^"]+)"/g))assert.ok(ids.includes(target),path+' missing '+target);
  }
  assert.match(routes['/demo'],/action="\/api\/demo-request"/);
});
test('Existing editable vector marks use the Obsidian and Emerald brand colors',()=>{
  const light=readFileSync(new URL('./public/netenroll-logo.svg',import.meta.url),'utf-8');
  const dark=readFileSync(new URL('./public/netenroll-logo-light.svg',import.meta.url),'utf-8');
  for(const color of ['#101916','#16856B','#173C32']) assert.ok(light.includes(color));
  for(const color of ['#F5F7F3','#B9D8CB','#50C9A4']) assert.ok(dark.includes(color));
  assert.doesNotMatch(light,/#5B2E8C|#C08F3C/i);
});

test('Handshake introduction establishes agent credibility and confirms the prospect’s intent',()=>{
  assert.match(HANDSHAKE_INTRODUCTION,/licensed Final Expense agent/);
  assert.match(HANDSHAKE_INTRODUCTION,/Dorothy has confirmed she has 15 minutes and is ready to complete a quote application/);
  for(const path of ['/','/inbound-calls/','/products/live-calls/']){
    assert.ok(routes[path].includes(HANDSHAKE_INTRODUCTION),path);
    assert.match(routes[path],/Illustrative agent introduction/);
  }
});
test('Quote and coaching examples communicate the actual sales workflows',()=>{
  const quote=routes['/products/quote/'];
  assert.match(quote,/health conditions, medications/);
  assert.match(quote,/Health &amp; medication details added/);
  assert.match(quote,/Carrier A<\/span><b>\$42/);
  assert.match(quote,/Carrier B<\/span><b>\$48/);
  assert.match(quote,/Carrier B<\/span><b>\$50/);
  assert.match(quote,/Carrier A<\/span><b>Review/);
  assert.match(quote,/Illustrative carriers and prices only/);
  assert.match(quote,/Final rates and eligibility are subject to carrier confirmation/);
  const performance=routes['/performance/'];
  assert.match(performance,/Morgan · Illustrative coaching session/);
  assert.match(performance,/premium feels too high/);
  assert.match(performance,/Listen to their answer/);
});

test('Enterprise experience uses software-specific visual and interactive story components',()=>{
  const home=routes['/'];
  assert.match(home,/Sell more insurance/);
  assert.match(home,/handshake-ai\.webp/);
  assert.match(home,/enterprise-ai-visual/);
  assert.match(home,/handoff-console/);
  assert.match(home,/production-map/);
  assert.match(home,/coach-studio/);
  assert.match(home,/quote-view-control/);
  assert.match(home,/data-quote-state="initial"/);
  assert.match(home,/data-quote-state="updated"/);
  assert.match(routes['/performance/'],/id="coaching"/);
  assert.match(routes['/products/live-calls/'],/handshake-ai\.webp/);
  assert.match(routes['/products/quote/'],/data-quote-panel="updated"/);
  for(const slug of ['producer-desk','crm','connect','policy-center']){
    assert.match(routes['/products/'+slug+'/'],/pv-visual pv-/);
  }
  assert.ok(readFileSync(new URL('./enterprise-v3/handshake-ai.webp',import.meta.url)).length>10000);
});
