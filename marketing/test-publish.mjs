// Test publication and rollback entirely inside an isolated temporary folder.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const repo=dirname(dirname(fileURLToPath(import.meta.url)));
const publisher=join(repo,'deploy/publish-marketing.mjs');
const release=join(repo,'marketing/dist-release');
test('publish preserves unrelated files and rollback restores original site without overwriting newer changes',()=>{
 const dir=mkdtempSync(join(tmpdir(),'netenroll-release-'));
 const web=join(dir,'web'), backups=join(dir,'backups');
 mkdirSync(web);mkdirSync(backups);
 const run=(...args)=>spawnSync(process.execPath,[publisher,'--web-root',web,'--backup-root',backups,'--release',release,...args],{encoding:'utf8'});
 try{
  writeFileSync(join(web,'index.html'),'previous homepage');
  writeFileSync(join(web,'unrelated.txt'),'untouched');
  const push=run();assert.equal(push.status,0,push.stderr);
  assert.deepEqual(readFileSync(join(web,'index.html')),readFileSync(join(release,'index.html')));
  assert.equal(readFileSync(join(web,'unrelated.txt'),'utf8'),'untouched');
  const backup=join(backups,readdirSync(backups)[0]);
  writeFileSync(join(web,'index.html'),'newer operator edit');
  const refused=run('--rollback',backup);
  assert.notEqual(refused.status,0);
  assert.match(refused.stderr,/Live file changed since release/);
  assert.equal(readFileSync(join(web,'index.html'),'utf8'),'newer operator edit');
  writeFileSync(join(web,'index.html'),readFileSync(join(release,'index.html')));
  const rolled=run('--rollback',backup);assert.equal(rolled.status,0,rolled.stderr);
  assert.equal(readFileSync(join(web,'index.html'),'utf8'),'previous homepage');
  assert.equal(readFileSync(join(web,'unrelated.txt'),'utf8'),'untouched');
  assert.ok(!existsSync(join(web,'demo.html')));
 }finally{rmSync(dir,{recursive:true,force:true});}
});
