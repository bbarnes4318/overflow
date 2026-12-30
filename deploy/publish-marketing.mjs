// Publish only the verified public files. No git reset, service restart,
// database access, credential changes, certificate changes or directory sync.
// Run on the site server after validating the new demo endpoint and TLS vhost.
// Every overwritten file is backed up outside the document root. The homepage
// is renamed last; asset files are installed before documents reference them.
import { copyFileSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { createHash, randomUUID } from 'node:crypto';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const args = process.argv.slice(2);
const value = (name, fallback) => { const i=args.indexOf(name); return i<0 ? fallback : args[i+1]; };
const web = resolve(value('--web-root','/var/www/netenroll.com'));
const backups = resolve(value('--backup-root','/var/backups/netenroll-marketing'));
const release = resolve(value('--release',join(root,'marketing/dist-release')));
const rollback = value('--rollback',null);
const inside = (parent, child) => child === parent || child.startsWith(parent + '/');
if (web==='/'||backups==='/'||inside(web,backups)||inside(backups,web)) throw Error('Backup directory and web root must be separate.');
mkdirSync(web,{recursive:true});
mkdirSync(backups,{recursive:true,mode:0o700});
if (realpathSync(web)!==web||realpathSync(backups)!==backups) throw Error('Use real, non-symlink paths for web root and backup root.');
const lock=join(backups,'.publish-lock');
mkdirSync(lock,{mode:0o700}); // refuses concurrent deploy/rollback
const hash=(p)=>createHash('sha256').update(readFileSync(p)).digest('hex');
const safe=(base,p)=>{
 if(isAbsolute(p)||p.split('/').some(x=>x==='..'||x==='.'||!x)) throw Error('Invalid release path: '+p);
 let current=base;
 for(const piece of p.split('/')) {
  current=join(current,piece);
  if(existsSync(current)&&lstatSync(current).isSymbolicLink()) throw Error('Refusing symlink: '+current);
 }
 return current;
};
function files(dir,prefix='') {
 return readdirSync(dir,{withFileTypes:true}).flatMap(entry=>{
   const p=prefix+entry.name, full=join(dir,entry.name);
   if(entry.isDirectory()) return files(full,p+'/');
   if(!entry.isFile()) throw Error('Unsupported entry: '+p);
   return [p];
 });
}
function atomic(source,dest) {
 mkdirSync(dirname(dest),{recursive:true});
 const tmp=dest+'.netenroll-'+randomUUID()+'.tmp';
 try {copyFileSync(source,tmp);renameSync(tmp,dest);} finally {rmSync(tmp,{force:true});}
}
const priority=(p)=>p==='index.html'?3:p.endsWith('.html')?2:1;
const sort=(a,b)=>priority(a)-priority(b)||a.localeCompare(b);
function restore(folder,records,{strict=true}={}) {
 // First verify the entire rollback, then modify anything. This prevents
 // overwriting a later deployment or unrelated live changes by accident.
 for(const r of records) {
  const dest=safe(web,r.path), source=safe(join(folder,'files'),r.path);
  if(r.existed&&(!existsSync(source)||hash(source)!==r.before)) throw Error('Backup corrupted: '+r.path);
  if(strict&&(!existsSync(dest)||hash(dest)!==r.after)) throw Error('Live file changed since release: '+r.path);
 }
 for(const r of [...records].sort((a,b)=>sort(a.path,b.path))) {
  const dest=safe(web,r.path);
  if(r.existed) atomic(safe(join(folder,'files'),r.path),dest);
  else rmSync(dest,{force:true});
 }
}
try {
 if(rollback) {
  const folder=resolve(rollback);
  if(!inside(backups,folder)||folder===backups||realpathSync(folder)!==folder) throw Error('Rollback folder must be a real release backup under '+backups);
  const manifest=JSON.parse(readFileSync(join(folder,'manifest.json'),'utf8'));
  if(manifest.web!==web||manifest.status!=='published') throw Error('Not a published backup for '+web);
  restore(folder,manifest.records);
  manifest.status='rolled-back';writeFileSync(join(folder,'manifest.json'),JSON.stringify(manifest,null,2));
  console.log('Restored '+manifest.records.length+' files from '+folder);
 } else {
  for(const name of ['index.html','demo.html','insurance-calls.html','aca-agent-recruiting.html','a2p-registration.html','licensing-value.html','agency-planner/index.html','terms.html','privacy.html','tcpa-compliance.html','assets/site.css','assets/site.js']) {
   if(!existsSync(safe(release,name))) throw Error('Incomplete release: '+name);
  }
  const folder=join(backups,new Date().toISOString().replace(/[:.]/g,'-')+'-'+randomUUID().slice(0,8));
  mkdirSync(join(folder,'files'),{recursive:true,mode:0o700});
  const records=files(release).sort(sort).map(path=>{
   const dest=safe(web,path),src=safe(release,path),existed=existsSync(dest);
   if(existed&&!lstatSync(dest).isFile())throw Error('Destination is not a regular file: '+path);
   const r={path,existed,before:existed?hash(dest):null,after:hash(src)};
   if(existed)atomic(dest,safe(join(folder,'files'),path));
   return r;
  });
  const manifest={web,status:'prepared',records};
  const save=()=>writeFileSync(join(folder,'manifest.json'),JSON.stringify(manifest,null,2));
  save();
  const applied=[];
  try {
   for(const r of records){atomic(safe(release,r.path),safe(web,r.path));applied.push(r);}
   for(const r of records)if(hash(safe(web,r.path))!==r.after)throw Error('Verification failed: '+r.path);
   manifest.status='published';save();
  }catch(error){
   restore(folder,applied,{strict:false});manifest.status='rolled-back';save();throw error;
  }
  console.log('Published '+records.length+' files. Rollback directory: '+folder);
 }
}finally{rmSync(lock,{recursive:true,force:true});}
