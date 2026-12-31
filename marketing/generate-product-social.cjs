// Requires local preview + Playwright / Chromium; no external dependencies in release.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const path = require('node:path');
const slugs=['platform','live-calls','producer-desk','crm','connect','quote','policy-center'];
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 try{
  const page=await browser.newPage({viewport:{width:1200,height:630},deviceScaleFactor:1});
  for(const slug of slugs){
   await page.goto('http://127.0.0.1:4180/'+(slug==='platform'?'platform/':'products/'+slug+'/'));
   await page.evaluate(()=>document.fonts.ready);
   await page.addStyleTag({content:`
   .header,.footer,.skip,.product-value,.product-nav,.product-page>section:not(.product-hero),main>section:not(.platform-hero),.section-nav{display:none!important}
   html,body{height:630px;overflow:hidden}.product-hero,.platform-hero{height:630px;display:flex;align-items:center;padding:25px 0!important;border:0}
   .product-hero .breadcrumb{display:none}.product-hero .actions,.platform-intro .actions{display:none}.product-hero-grid{gap:38px}.product-hero h1{font-size:49px}
   .platform-intro h1{font-size:48px}.platform-intro .lead{font-size:16px}.platform-hero .ecosystem{margin-top:24px}
   .frame{width:calc(100% - 88px)!important}
   `});
   await page.screenshot({path:path.join(__dirname,'enterprise-v3',slug+'.jpg'),type:'jpeg',quality:85});
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
