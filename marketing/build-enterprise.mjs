// Enterprise marketing release. Legacy root sources and retained utilities
// stay intact; this replaces the public platform, solutions and demo pages.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages, render } from './enterprise-v5/site.mjs';
import { RETAINED } from './src/site.mjs';
const here=dirname(fileURLToPath(import.meta.url));
const file=p=>p==='/'?'index.html':p.endsWith('/')?p.slice(1)+'index.html':p.slice(1)+'.html';
export const enterprisePages=pages.map(p=>file(p.path));
export function buildEnterprise(out){
 mkdirSync(out,{recursive:true});
 const assets=join(out,'assets/enterprise-v5');
 mkdirSync(assets,{recursive:true});
 for(const name of ['styles.css','site.js','agency.webp','ctv.webp','og.jpg',...new Set(pages.flatMap(p=>p.og?[p.og]:[]))])cpSync(join(here,'enterprise-v5',name),join(assets,name));
 cpSync(join(here,'src/client/zdemo.js'),join(assets,'demo.js'));
 for(const p of pages){const dest=join(out,file(p.path));mkdirSync(dirname(dest),{recursive:true});writeFileSync(dest,render(p));}
 writeFileSync(join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...new Set([...pages.map(p=>p.path),...RETAINED])].map(p=>'  <url><loc>https://netenroll.com'+p+'</loc></url>').join('\n')+'\n</urlset>\n');
 console.log('Enterprise marketing release: '+pages.length+' pages; same demo request contract and retained service routes.');
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 if(!process.argv[2])throw Error('Pass a staged output directory');
 buildEnterprise(resolve(process.argv[2]));
}
