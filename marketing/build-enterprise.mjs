// Build the exact recovered enterprise marketing design (Site revision 13).
// Keep assets isolated and the established /demo endpoint and service pages intact.
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'enterprise');
export const enterprisePages = [
  'index.html', 'platform/index.html', 'performance/index.html',
  'solutions/agencies/index.html', 'solutions/call-centers/index.html',
  'solutions/networks/index.html',
];
const assets = '/assets/enterprise/';
const urls = ['/', '/platform/', '/performance/', '/solutions/agencies/', '/solutions/call-centers/', '/solutions/networks/', '/demo', '/insurance-calls', '/aca-agent-recruiting', '/licensing-value', '/agency-planner', '/a2p-registration', '/terms', '/privacy', '/tcpa-compliance'];
const footer = `<div class="enterprise-retained-links">
 <div class="footer-col" id="pricing"><h4>Services</h4><a href="/insurance-calls#pricing">Insurance calls</a><a href="/insurance-calls#pricing">Final Expense CTV inbound calls</a><a href="/aca-agent-recruiting">ACA agent recruiting</a><a href="/licensing-value">State license value tool</a><a href="/agency-planner">Agency planner</a><a href="/a2p-registration">A2P registration</a></div>
 <div class="footer-col"><h4>Account</h4><a href="https://agents.netenroll.com/">Agent portal</a><a href="https://agents.netenroll.com/login?mode=create">Open a producer account</a><a href="tel:+19045128487">904-512-8487</a></div>
 <div class="footer-col"><h4>Legal</h4><a href="/terms">Terms of Service</a><a href="/privacy">Privacy Policy</a><a href="/tcpa-compliance">TCPA &amp; Compliance</a></div>
 </div>`;
const extraCss = '\n/* Retained service and legal navigation; no original content styling changed. */\n.enterprise-retained-links{display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:28px;border-top:1px solid #43344f;padding:26px 0;margin-top:30px}.enterprise-retained-links .footer-col{min-width:0}.enterprise-retained-links [id]{scroll-margin-top:90px}@media(max-width:580px){.enterprise-retained-links{grid-template-columns:1fr 1fr;gap:24px}.enterprise-retained-links .footer-col:first-child{grid-column:1/-1}}\n';
function replaceOnce(html, before, after){
  if(html.split(before).length!==2) throw new Error('Unexpected source structure: '+before);
  return html.replace(before, after);
}
export function buildEnterprise(out) {
  mkdirSync(out,{recursive:true});
  const assetDir=join(out,'assets/enterprise');
  mkdirSync(assetDir,{recursive:true});
  for(const name of ['favicon.png','morgan-coaching-concept.png']) cpSync(join(source,'assets',name),join(assetDir,name));
  writeFileSync(join(assetDir,'styles.css'),readFileSync(join(source,'styles.css'),'utf8')+extraCss);
  writeFileSync(join(assetDir,'product-visuals.css'),readFileSync(join(source,'product-visuals.css'),'utf8').replaceAll('/assets/morgan-coaching-concept.png',assets+'morgan-coaching-concept.png'));
  cpSync(join(source,'script.js'),join(assetDir,'script.js'));
  for(const file of enterprisePages) {
    const url=file==='index.html'?'/':'/'+file.replace(/index\.html$/,'');
    let html=readFileSync(join(source,file),'utf8')
      .replaceAll('href="/demo/"','href="/demo"')
      .replaceAll('href="/styles.css"','href="'+assets+'styles.css"')
      .replaceAll('href="/product-visuals.css"','href="'+assets+'product-visuals.css"')
      .replaceAll('src="/script.js"','src="'+assets+'script.js"')
      .replaceAll('href="/assets/favicon.png"','href="'+assets+'favicon.png"');
    html=replaceOnce(html,'</head>','<link rel="canonical" href="https://netenroll.com'+url+'"></head>');
    html=replaceOnce(html,'<div class="footer-bottom">',footer+'<div class="footer-bottom">');
    if(file==='index.html'){
      // Preserve anchors used by the previously deployed demo/footer/navigation.
      html=replaceOnce(html,'<section class="section platform-section" id="platform">','<section class="section platform-section" id="platform"><span id="closing-room"></span><span id="net-return"></span>');
      html=replaceOnce(html,'<section class="section journey-section">','<section class="section journey-section" id="live-floor"><span id="callback-recovery"></span>');
      html=replaceOnce(html,'<section class="section ready-showcase">','<section class="section ready-showcase" id="proving-ground">');
      html=replaceOnce(html,'<section class="section" id="why">','<section class="section" id="why"><span id="call-network"></span><span id="private-label"></span>');
    }
    const dest=join(out,file); mkdirSync(dirname(dest),{recursive:true}); writeFileSync(dest,html);
  }
  writeFileSync(join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(p=>'  <url><loc>https://netenroll.com'+p+'</loc></url>').join('\n')+'\n</urlset>\n');
  console.log('Recovered enterprise design: '+enterprisePages.length+' pages; original visual assets; working /demo preserved.');
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  if(!process.argv[2]) throw Error('Pass a staged output directory');
  buildEnterprise(resolve(process.argv[2]));
}
