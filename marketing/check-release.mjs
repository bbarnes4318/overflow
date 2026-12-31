// Validate the actual deployable files, not just the new preview.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SERVICES, LEGAL, SITE } from './src/site.mjs';
import { enterprisePages } from './build-enterprise.mjs';
import { hrefOf, products, groups, demoFor } from './site/products.mjs';
import { createRequire } from 'node:module';
const { DEMO_OPTIONS } = createRequire(import.meta.url)('../messaging/demo.js');

const here = dirname(fileURLToPath(import.meta.url)), root = dirname(here);
const dist = join(here, 'dist-release');
const read = (name) => readFileSync(join(dist, name),'utf8');
const original = (name) => readFileSync(join(root, name),'utf8');
const exists = (name) => existsSync(join(dist,name)) && statSync(join(dist,name)).isFile();
const paths = ['index.html','demo.html','insurance-calls.html','aca-agent-recruiting.html','licensing-value.html','a2p-registration.html','agency-planner/index.html','terms.html','privacy.html','tcpa-compliance.html','cpa-model.html','licensing-fees.json','assets/retained-brand.css','assets/netenroll-logo.svg','assets/netenroll-logo-light.svg','assets/fonts/SchibstedGrotesk.woff2','site.js','site.css','legal.css','robots.txt','sitemap.xml'];
for(const name of paths) assert.ok(exists(name), 'missing '+name);
const home = read('index.html');
for (const file of [...enterprisePages,'assets/ne6/site.css','assets/ne6/site.js','assets/ne6/demo.js','assets/ne6/og/home.jpg','assets/ne6/fonts/MonaSans.woff2']) {
  assert.ok(exists(file), 'missing enterprise release file '+file);
  if(!paths.includes(file)) paths.push(file);
}
const titles=new Set(), descriptions=new Set();
for(const file of enterprisePages) {
  const page=read(file);
  for(const item of [...SERVICES,...LEGAL]) {
    const href=item.href==='/#pricing'?'/insurance-calls#pricing':item.href;
    assert.ok(page.includes('href="'+href+'"'),file+': missing destination '+href);
  }
  for(const href of [SITE.signIn,SITE.producerAccount,SITE.phoneHref,'/demo','/platform/','/inbound-calls/','/solutions/agents/']) assert.ok(page.includes('href="'+href+'"'),file+': missing '+href);
  assert.equal((page.match(/<h1[ >]/g)||[]).length,1,file+': h1');
  assert.equal((page.match(/<main[ >]/g)||[]).length,1,file+': main');
  const ids=[...page.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(ids.length,new Set(ids).size,file+': duplicate ID');
  for(const [,id] of page.matchAll(/aria-(?:controls|labelledby|describedby)="([^"]+)"/g)) assert.ok(ids.includes(id),file+': missing aria target '+id);
  const title=page.match(/<title>([^<]+)<\/title>/)?.[1], desc=page.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(title&&desc&&!titles.has(title)&&!descriptions.has(desc),file+': missing or repeated metadata');
  titles.add(title);descriptions.add(desc);
  const og=page.match(/property="og:image" content="https:\/\/netenroll\.com\/(assets\/ne6\/og\/[a-z-]+\.jpg)"/)?.[1]; assert.ok(og&&exists(og),file+': missing OG asset');
  const json=page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/); assert.ok(json,file+': missing structured data'); JSON.parse(json[1]);
  const route=file==='index.html'?'/':file.endsWith('/index.html')?'/'+file.replace(/index\.html$/,''):'/'+file.replace(/\.html$/,'');
  assert.ok(page.includes('rel="canonical" href="https://netenroll.com'+route+'"'),file+': canonical');
  const said=page.replace(/<(script|style)[\s\S]*?<\/\1>/g,' ').replace(/<[^>]+>/g,' ');
  for(const no of [/hop+whistle/i,/dograh/i,/guarantee/i,/SOC ?2/i,/HIPAA/i,/\bbooked\b/i,/pay[- ]per[- ]application/i,/life leads plus/i,/senior solutions/i,/powerhouse/i,/seamless/i,/\bempower/i,/game-chang/i,/\bunlock/i,/revolutioni/i,/future of insurance/i]) assert.ok(!no.test(said),file+': contains '+no);
  for(const [,alt] of page.matchAll(/<img [^>]*alt="([^"]*)"/g)) assert.ok(alt.length>3,file+': picture without a description');
}
for(const group of groups) for(const p of group.products) assert.ok(read('platform/index.html').includes('href="'+hrefOf(p)+'"')&&home.includes('href="'+hrefOf(p)+'"'),'Missing product '+p.name);
const productSocial=new Set();
for(const p of products){
 const route='products/'+p.slug+'/index.html', html=read(route);
 assert.ok(html.includes('href="'+demoFor(p.slug)+'"'),route+': missing product attribution');
 assert.ok(html.includes('id="workflow"')&&html.includes('id="capabilities"')&&html.includes('id="in-practice"'),route+': missing workflow sections');
 assert.ok(original('marketing/src/client/zdemo.js').includes("'"+p.slug+"':"),p.slug+': the demo form does not know this product');
 const image=html.match(/property="og:image" content="https:\/\/netenroll\.com\/(assets\/ne6\/og\/[a-z-]+\.jpg)"/)?.[1];
 assert.ok(image&&!productSocial.has(image));productSocial.add(image);
}
assert.ok(read('products/live-calls/index.html').includes('href="/ctv-preview"'));
assert.ok(exists('ctv-preview.html'));
const demo = read('demo.html');
assert.match(demo,/action="\/api\/demo-request"/);
for(const [name, options] of Object.entries(DEMO_OPTIONS)) {
  const actual=[...demo.matchAll(new RegExp('name="'+name+'"[^>]*value="([^"]+)"','g'))].map(m=>m[1]);
  assert.deepEqual(actual,options,'Demo choices changed: '+name);
}
for(const name of ['name','agency','email','phone','notes','website']) assert.ok(demo.includes('name="'+name+'"'),'Missing demo input '+name);
assert.equal(read('assets/ne6/demo.js'),original('marketing/src/client/zdemo.js'),'Demo request client changed');
assert.match(home,/id="pricing"/);
assert.match(home,/Final Expense CTV inbound calls/);
assert.match(home,/href="\/insurance-calls#pricing"/);
assert.match(read('insurance-calls.html'),/id="pricing"/);
assert.match(read('insurance-calls.html'),/rel="canonical" href="https:\/\/netenroll\.com\/insurance-calls"/);
for(const name of ['terms','privacy','tcpa-compliance']) {
  const body = (s) => s.match(/<main\b[\s\S]*?<\/main>/)[0];
  assert.equal(body(read(name+'.html')),body(original('legal/'+name+'.html')),name+' legal content changed');
}
for(const [file,action] of [['aca-agent-recruiting','recruiting-inquiry'],['a2p-registration','a2p-registration']]) {
  const before=original(file+'.html'), after=read(file+'.html');
  const form=(s)=>s.match(/<form\b[\s\S]*?<\/form>/)[0];
  assert.equal(form(after),form(before),file+' form altered');
  const scripts=(s)=>[...s.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/g)].map(x=>x[0]);
  assert.deepEqual(scripts(after),scripts(before),file+' JS altered');
  assert.ok(after.includes('action="/api/'+action+'"'));
}
for(const [name,src] of [['site.js','site.js'],['licensing-fees.json','src/data/licensing-fees.json'],['cpa-model.html','protected/cpa-model.html']]) assert.equal(read(name),original(src),name+' must remain byte-for-byte intact');
assert.ok(!exists('cpa-model.src.html'));
assert.ok(!exists('messaging/server.js'));
const pages=paths.filter(x=>x.endsWith('.html')&&x!=='cpa-model.html');
let links=0;
for(const file of pages) {
  const content=read(file);
  const addresses=[...content.matchAll(/(?:href|src)="([^"]+)"/g)].map(m=>m[1]).concat([...content.matchAll(/srcset="([^"]+)"/g)].flatMap(m=>m[1].split(',').map(x=>x.trim().split(' ')[0])));
  for(const raw of addresses) {
    if(raw.startsWith('#')&&enterprisePages.includes(file)){ assert.ok(content.includes('id="'+raw.slice(1)+'"'),file+': broken fragment '+raw); continue; }
    if(!raw.startsWith('/')||raw.startsWith('//')||raw.includes('${')) continue;
    const [target,hash] = raw.split('#');
    const p = target.split('?')[0];
    if(p.startsWith('/api/')) continue;
    const rel=p.slice(1);
    const filePath=p==='/'?'index.html':[rel,rel+'.html',rel.replace(/\/$/,'')+'/index.html'].find(exists);
    assert.ok(filePath, file+': missing '+raw);
    if(hash&&filePath.endsWith('.html')) assert.ok(read(filePath).includes('id="'+hash+'"'),file+': broken fragment '+raw);
    links++;
  }
}
console.log('Release verified: '+pages.length+' public HTML pages, '+links+' local routes/assets, all requested destinations; exact legal bodies, A2P/recruiting forms, scripts, licensing data and gated page.');

