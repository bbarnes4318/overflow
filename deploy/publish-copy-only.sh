#!/usr/bin/env bash
set -euo pipefail
repo=/opt/netenroll
old=b25f36e1355ffc29caecd03674fbd2b31a9cc73f
new=7f59e304058bb20d279899f856e86ac3e9a60824
web=/var/www/netenroll.com
backups=/var/backups/netenroll-marketing
stage=$(mktemp -d /tmp/netenroll-copy.XXXXXXXX)
trap 'rm -rf -- "$stage"' EXIT
for side in old new; do
  mkdir "$stage/$side"
  git -C "$repo" archive "${!side}" marketing messaging/demo.js messaging/package.json | tar -x -C "$stage/$side"
  node "$stage/$side/marketing/build.mjs"
  node "$stage/$side/marketing/check.mjs"
done
node --input-type=module - "$stage" "$web" "$backups" <<'NODE'
import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {execFileSync} from 'node:child_process';
const [stage,web,backups]=process.argv.slice(2);
const base=path.join(stage,'old/marketing/dist'), next=path.join(stage,'new/marketing/dist');
const allowed=new Set(['index.html','demo.html']);
const tree=(dir,prefix='')=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?tree(path.join(dir,e.name),prefix+e.name+'/'):[prefix+e.name]).sort();
const read=(dir,name)=>fs.readFileSync(path.join(dir,name));
const a=tree(base),b=tree(next);
if(JSON.stringify(a)!==JSON.stringify(b)) throw Error('Build file set changed; refusing copy-only deployment');
const changed=a.filter(f=>!read(base,f).equals(read(next,f)));
if(changed.length!==2||changed.some(f=>!allowed.has(f))) throw Error('Unexpected changed files: '+changed.join(', '));
if(fs.realpathSync(web)!==web) throw Error('Unexpected web root');
fs.mkdirSync(backups,{recursive:true,mode:0o700});
if(fs.realpathSync(backups)!==backups) throw Error('Unexpected backup root');
const lock=path.join(backups,'.publish-lock');
fs.mkdirSync(lock,{mode:0o700});
let folder; const applied=[];
function atomic(src,dest,stat){
  const tmp=dest+'.copy-'+randomUUID()+'.tmp';
  try {
    fs.copyFileSync(src,tmp);
    fs.chmodSync(tmp,stat.mode & 0o777);
    fs.chownSync(tmp,stat.uid,stat.gid);
    fs.renameSync(tmp,dest);
  } finally {fs.rmSync(tmp,{force:true});}
}
try {
  const records=changed.map(f=>{
    const dest=path.join(web,f),stat=fs.lstatSync(dest);
    if(!stat.isFile()||stat.isSymbolicLink()) throw Error('Not a regular live file: '+dest);
    const live=fs.readFileSync(dest), after=read(next,f);
    if(!live.equals(read(base,f))&&!live.equals(after)) throw Error('Live page differs from known release; no changes made: '+f);
    return {f,dest,stat,already:live.equals(after)};
  });
  const pending=records.filter(r=>!r.already);
  if(pending.length){
    folder=fs.mkdtempSync(path.join(backups,'copy-20261230-'));
    for(const r of pending) fs.copyFileSync(r.dest,path.join(folder,r.f));
    for(const r of pending){
      atomic(path.join(next,r.f),r.dest,r.stat);
      applied.push(r);
    }
  }
  for(const r of records){
    const url='https://netenroll.com/'+(r.f==='index.html'?'':'demo');
    const served=execFileSync('curl',['-fsS','--max-time','15','--resolve','netenroll.com:443:127.0.0.1',url],{maxBuffer:8*1024*1024});
    if(!served.equals(read(next,r.f))) throw Error('TLS response does not match new build: '+url);
    console.log('Verified HTTP response: '+url);
  }
  console.log('COPY UPDATE LIVE. '+(folder?'Backup: '+folder:'Already published.')+' No application or service changes.');
}catch(error){
  for(const r of applied.reverse()) atomic(path.join(folder,r.f),r.dest,r.stat);
  throw error;
}finally{fs.rmdirSync(lock);}
NODE
