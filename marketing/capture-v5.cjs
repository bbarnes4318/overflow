const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const routes={home:'/',platform:'/platform/','live-calls':'/products/live-calls/','producer-desk':'/products/producer-desk/',crm:'/products/crm/',connect:'/products/connect/',quote:'/products/quote/','policy-center':'/products/policy-center/',performance:'/performance/',demo:'/demo','ctv-preview':'/ctv-preview'};
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 const output=path.join(__dirname,'docs','v5');fs.mkdirSync(output,{recursive:true});
 const base='http://127.0.0.1:4180';
 try {
 for(const [width,height,label] of [[1440,900,'desktop'],[390,844,'mobile'],[820,1180,'tablet']]){
 const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
 for(const [slug,route] of Object.entries(routes)){
 const r=await page.goto(base+route);assert.equal(r.status(),200,route);
 await page.evaluate(()=>document.fonts.ready);
 const stats=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,images:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src)}));
 assert.equal(stats.overflow,false,slug+' '+label);assert.deepEqual(stats.images,[]);
 if(label!=='tablet') await page.screenshot({path:path.join(output,slug+'-'+label+'.jpg'),type:'jpeg',quality:60,fullPage:true});
 }
 await page.close();
 }
 const social=await browser.newPage({viewport:{width:1200,height:630},deviceScaleFactor:1});
 for(const slug of Object.keys(routes).slice(0,8)){
 await social.goto(base+routes[slug]);await social.evaluate(()=>document.fonts.ready);
 await social.addStyleTag({content:'.header,.footer,.skip,main>*:not(:first-child),.breadcrumbs,.breadcrumb{display:none!important}html,body{height:630px;overflow:hidden}.home-hero-grid{min-height:630px!important}.home-hero{height:630px}.platform-hero,.product-hero{min-height:630px;padding-top:18px!important;padding-bottom:12px!important}.product-hero h1{font-size:50px}.desk-hero h1,.quote-hero h1,.policy-hero h1{font-size:40px}.wide-intro{margin-bottom:14px!important}.wide-intro .actions{margin-top:12px!important}.product-hero .lead{margin-top:12px!important}.desk-showcase,.quote-showcase{margin-top:18px!important}'});
 await social.screenshot({path:path.join(__dirname,'enterprise-v5',slug==='home'?'og.jpg':slug+'.jpg'),type:'jpeg',quality:85});
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
