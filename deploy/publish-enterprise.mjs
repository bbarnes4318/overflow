// Publish the marketing pages and their assets. Called by release-site.sh.
//   publish-enterprise.mjs <built site> <web root> <backups> <known release>...
// No service, repository checkout, configuration, database, or unrelated page changes.
import fs from 'node:fs';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { execFileSync } from 'node:child_process';
const [stage, web, backups, ...known] = process.argv.slice(2);
if(!stage || !web || !backups || !known.length) throw Error('Missing deployment paths');
const assets='assets/enterprise/';
const pages = ['demo.html','performance/index.html','platform/index.html','solutions/agencies/index.html',
  'solutions/call-centers/index.html','solutions/networks/index.html','sitemap.xml','index.html'];
// Assets first, home page last: nobody gets a new page with an old stylesheet.
const expected = [...['SchibstedGrotesk-LICENSE.txt','SchibstedGrotesk.woff2','favicon.png','morgan.webp','script.js','styles.css'].map(f=>assets+f), ...pages];
const retained = ['/insurance-calls','/aca-agent-recruiting','/licensing-value','/agency-planner/','/a2p-registration','/terms','/privacy','/tcpa-compliance'];
const tree=(dir,prefix='')=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{
  if(e.isDirectory()) return tree(path.join(dir,e.name),prefix+e.name+'/');
  if(!e.isFile()) throw Error('Unexpected release file: '+e.name);
  return [prefix+e.name];
}).sort();
const digest=b=>createHash('sha256').update(b).digest('hex');
const read=(dir,f)=>fs.readFileSync(path.join(dir,f));
if(JSON.stringify(tree(stage))!==JSON.stringify([...expected].sort())) throw Error('Unexpected static release files');
if(!web.startsWith('/')||web==='/'||fs.realpathSync(web)!==web) throw Error('Unexpected web root');
fs.mkdirSync(backups,{recursive:true,mode:0o700});
if(fs.realpathSync(backups)!==backups||backups===web||backups.startsWith(web+'/')) throw Error('Unexpected backup directory');
const lock=path.join(backups,'.publish-lock');
fs.mkdirSync(lock,{mode:0o700});
let backup=null;const applied=[];
const statOrNull=p=>{try{return fs.lstatSync(p)}catch(e){if(e.code==='ENOENT')return null;throw e}};
function safe(f){
  let current=web;
  for(const [i,part] of f.split('/').entries()){
    current=path.join(current,part);
    const st=statOrNull(current);
    if(st&&(st.isSymbolicLink()||(i===f.split('/').length-1?!st.isFile():!st.isDirectory())))throw Error('Unsafe destination: '+current);
  }
  return current;
}
function atomic(src,dest,mode=0o644,uid=process.getuid(),gid=process.getgid()){
  fs.mkdirSync(path.dirname(dest),{recursive:true,mode:0o755});
  const tmp=dest+'.enterprise-'+randomUUID()+'.tmp';
  try{fs.copyFileSync(src,tmp);fs.chmodSync(tmp,mode);fs.chownSync(tmp,uid,gid);fs.renameSync(tmp,dest);}
  finally{fs.rmSync(tmp,{force:true});}
}
// SITE_TEST_ORIGIN lets the test below run against a local server.
const origin=process.env.SITE_TEST_ORIGIN||'https://netenroll.com';
const curlArgs=['-fsS','--max-time','15','--connect-timeout','3','--noproxy','*','--resolve','netenroll.com:443:127.0.0.1'];
const get=url=>execFileSync('curl',[...curlArgs,origin+url],{maxBuffer:10*1024*1024});
function verifyDemo(){
 const response=execFileSync('curl',['-sS','--max-time','15','--connect-timeout','3','--noproxy','*','--resolve','netenroll.com:443:127.0.0.1','-X','POST','-H','Content-Type: application/json','-d','{}','-w','\n%{http_code}',origin+'/api/demo-request'],{maxBuffer:100*1024}).toString();
 if(!response.endsWith('\n400')||!response.includes('agents is required'))throw Error('Demo API validation probe failed; no valid request sent.');
}
function url(f){return f==='index.html'?'/':f==='demo.html'?'/demo':f.endsWith('/index.html')?'/'+f.slice(0,-'index.html'.length):'/'+f;}
function restore(r){
 if(r.existed) atomic(path.join(backup,'files',r.f),r.dest,r.mode,r.uid,r.gid);
 else fs.rmSync(r.dest,{force:true});
}
try {
  const records=expected.map(f=>{
    const dest=safe(f), st=statOrNull(dest), content=read(stage,f), original=st?fs.readFileSync(dest):null;
    const already=!!original&&original.equals(content);
    if(st&&!already){
      if(!known.some(dir=>fs.existsSync(path.join(dir,f))&&read(dir,f).equals(original)))throw Error('Live file is not a known previous release (refusing overwrite): '+f);
    }
    if(!st&&['index.html','sitemap.xml'].includes(f))throw Error('Expected live file is missing: '+f);
    return {f,dest,existed:!!st,already,mode:st?st.mode&0o777:0o644,uid:st?st.uid:process.getuid(),gid:st?st.gid:process.getgid(),before:original?digest(original):null,after:digest(content)};
  });
  const before=Object.fromEntries(retained.map(p=>[p,digest(get(p))]));
  verifyDemo(); // rejected empty payload: does not create an inquiry.
  const pending=records.filter(r=>!r.already);
  if(pending.length){
    backup=fs.mkdtempSync(path.join(backups,'enterprise-'));
    for(const r of pending.filter(r=>r.existed)){
      const dst=path.join(backup,'files',r.f);fs.mkdirSync(path.dirname(dst),{recursive:true,mode:0o700});fs.copyFileSync(r.dest,dst);
    }
    const manifest={web,status:'prepared',records:pending};const save=()=>fs.writeFileSync(path.join(backup,'manifest.json'),JSON.stringify(manifest,null,2),{mode:0o600});
    save();
    try{
      // Existing assets go untouched; new assets first, home last.
      for(const r of pending){
        if((r.existed?digest(fs.readFileSync(r.dest)):null)!==r.before||(!r.existed&&statOrNull(r.dest)))throw Error('Live file changed during preflight: '+r.f);
        atomic(path.join(stage,r.f),r.dest,r.mode,r.uid,r.gid);applied.push(r);
      }
      for(const r of records){
        if(!get(url(r.f)).equals(read(stage,r.f)))throw Error('Served file differs from release: '+url(r.f));
        console.log('Verified '+url(r.f));
      }
      for(const p of retained){if(digest(get(p))!==before[p])throw Error('Retained route changed: '+p);console.log('Preserved '+p);}
      verifyDemo();manifest.status='published';save();
    }catch(err){for(const r of applied.reverse())restore(r);manifest.status='rolled-back';save();throw err;}
  }else{
    for(const r of records)if(!get(url(r.f)).equals(read(stage,r.f)))throw Error('Served file differs from release: '+url(r.f));
  }
  console.log('SUCCESS: the new netenroll.com is live');
  console.log(backup?'Rollback backup: '+backup:'Already published; no changes.');
}finally{fs.rmdirSync(lock);}
