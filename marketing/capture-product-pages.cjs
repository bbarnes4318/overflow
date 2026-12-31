const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const routes={home:'/',platform:'/platform/','live-calls':'/products/live-calls/','producer-desk':'/products/producer-desk/',crm:'/products/crm/',connect:'/products/connect/',quote:'/products/quote/','policy-center':'/products/policy-center/','ctv-preview':'/ctv-preview'};
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 const out=path.join(__dirname,'docs','product-pages');fs.mkdirSync(out,{recursive:true});
 try{
 for(const [width,height,label] of [[1440,900,'desktop'],[390,844,'mobile'],[820,1180,'tablet']]){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
  const failures=[];page.on('pageerror',e=>failures.push(e.message));page.on('requestfailed',req=>failures.push(req.url()));
  for(const [slug,route] of Object.entries(routes)){
   const r=await page.goto('http://127.0.0.1:4180'+route);assert.equal(r.status(),200);
   await page.evaluate(()=>document.fonts.ready);
   const stats=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,load:Math.round(performance.getEntriesByType('navigation')[0].loadEventEnd),transferred:performance.getEntriesByType('resource').reduce((a,e)=>a+e.transferSize,0)+performance.getEntriesByType('navigation')[0].transferSize,clipping:[...document.querySelectorAll('.pv-visual .pv-ui,.pv-stage,.pv-table,.pv-detail,.product-hero-copy')].filter(e=>e.scrollWidth>e.clientWidth+3).map(e=>e.className)}));
   assert.equal(stats.overflow,false,slug+' '+label);assert.deepEqual(stats.clipping,[],slug+' clipping '+label);
   console.log(label,slug,JSON.stringify(stats));
   if(label!=='tablet'){
    await page.screenshot({path:path.join(out,slug+'-'+label+'.jpg'),type:'jpeg',quality:70,fullPage:true});
   }
  }
  assert.deepEqual(failures,[]);await page.close();
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
