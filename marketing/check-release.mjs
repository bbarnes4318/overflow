// Validate the actual deployable files, not just the new preview.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SERVICES, LEGAL, SITE } from './src/site.mjs';

const here = dirname(fileURLToPath(import.meta.url)), root = dirname(here);
const dist = join(here, 'dist-release');
const read = (name) => readFileSync(join(dist, name),'utf8');
const original = (name) => readFileSync(join(root, name),'utf8');
const exists = (name) => existsSync(join(dist,name)) && statSync(join(dist,name)).isFile();
const paths = ['index.html','demo.html','insurance-calls.html','aca-agent-recruiting.html','licensing-value.html','a2p-registration.html','agency-planner/index.html','terms.html','privacy.html','tcpa-compliance.html','cpa-model.html','licensing-fees.json','assets/retained-brand.css','assets/netenroll-logo.svg','assets/netenroll-logo-light.svg','assets/fonts/SchibstedGrotesk.woff2','site.js','site.css','legal.css','robots.txt','sitemap.xml'];
for(const name of paths) assert.ok(exists(name), 'missing '+name);
const home = read('index.html');
for (const file of ['platform/index.html','performance/index.html','solutions/agencies/index.html','solutions/call-centers/index.html','solutions/networks/index.html','assets/enterprise/styles.css','assets/enterprise/product-visuals.css','assets/enterprise/script.js','assets/enterprise/favicon.png','assets/enterprise/morgan-coaching-concept.png']) { assert.ok(exists(file), 'missing restored '+file); paths.push(file); }
assert.match(home,/Grow your agency’s revenue\.<\/span><span>Not its overhead\./);
assert.match(home,/Don't pay for the same sales mistake twice\./);
for(const page of [home, read('demo.html')]) {
  for(const item of [...SERVICES,...LEGAL]) { const href = page === home && item.href === '/#pricing' ? '/insurance-calls#pricing' : item.href; assert.ok(page.includes('href="'+href+'"'), 'missing destination '+href); }
  for(const href of [SITE.signIn,SITE.producerAccount,SITE.phoneHref]) assert.ok(page.includes('href="'+href+'"'), 'missing '+href);
}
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
  for(const [,raw] of content.matchAll(/(?:href|src|srcset)="([^"]+)"/g)) {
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

