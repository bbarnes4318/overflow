// Optional browser acceptance check. Requires Playwright + Chromium and the
// local full release preview. Mock the demo API; never send a real inquiry.
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const routes=['/','/platform/','/performance/','/inbound-calls/','/solutions/agents/','/solutions/agencies/','/solutions/call-centers/','/solutions/networks/','/demo','/products/live-calls/','/products/producer-desk/','/products/crm/','/products/connect/','/products/quote/','/products/policy-center/','/ctv-preview'];
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 try {
  for(const size of [{width:1440,height:900},{width:820,height:1180},{width:390,height:844}]){
   const page=await browser.newPage({viewport:size});const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   for(const path of routes){
    const response=await page.goto('http://127.0.0.1:4180'+path);
    assert.equal(response.status(),200,path);
    await page.evaluate(()=>document.fonts.ready);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'Horizontal overflow: '+path+' '+size.width);
    if(path==='/'){
     for(const view of ['owner','network','producer']){
      await page.locator('[data-view='+view+']').click();
      assert.ok(await page.locator('#show-'+view).isVisible());
      assert.equal(await page.locator('[data-view='+view+']').getAttribute('aria-pressed'),'true');
     }
     if(size.width<1000)await page.locator('.mobile-toggle').click();
     await page.locator('.nav-disclosure').first().click();
     assert.ok(await page.locator('#platform-menu').isVisible());
     assert.equal(await page.locator('#platform-menu a[href^="/products/"]').count(),6);
     await page.keyboard.press('Tab');assert.ok(await page.locator(':focus').evaluate(el=>el.closest('#platform-menu')!==null));
     await page.keyboard.press('Escape');assert.equal(await page.locator('#platform-menu').isVisible(),false);
     if(size.width<1000)await page.keyboard.press('Escape');
    }
    if(path.startsWith('/products/')){
     const slug=path.split('/')[2];
     const inquiry=page.locator('[href="/demo?product='+slug+'"]').first();
     assert.ok(await inquiry.isVisible());
     await inquiry.click();await page.waitForURL('**/demo?product='+slug);
     assert.ok(await page.locator('#product-context').isVisible());
     await page.goBack();
     assert.ok(await page.locator('#workflow').count());
     if(slug==='live-calls'){await page.locator('a[href="/ctv-preview"]').first().click();await page.waitForURL('**/ctv-preview');await page.goBack();}
    }
    if(path==='/demo'){
     await page.goto('http://127.0.0.1:4180/demo?product=quote');
     assert.match(await page.locator('#product-context').textContent(),/NetEnroll Quote/);
     await page.locator('button[type=submit]').click();
     assert.ok(await page.locator('#e-agents').isVisible());
     for(const key of ['agents','calls','goal','when'])await page.locator('[name='+key+']').first().check();
     for(const [key,value] of Object.entries({name:'QA only',agency:'Test',email:'qa@example.invalid',phone:'5555550100'}))await page.locator('[name='+key+']').fill(value);
     await page.locator('[name=notes]').fill('Please call in the morning.');
     let request;
     await page.route('**/api/demo-request',route=>{request=route.request().postDataJSON();return route.fulfill({status:400,contentType:'application/json',body:JSON.stringify({error:'Local mock rejection'})});});
     await page.locator('button[type=submit]').click();await page.locator('#f-fail').waitFor({state:'visible'});
     assert.equal(request.email,'qa@example.invalid');
     assert.equal(request.notes,'Product inquiry: NetEnroll Quote\n\nPlease call in the morning.');
     assert.equal(await page.locator('[name=name]').inputValue(),'QA only');
     assert.equal(await page.locator('[name=notes]').inputValue(),'Please call in the morning.');
     await page.unroute('**/api/demo-request');
     await page.route('**/api/demo-request',route=>{assert.equal(route.request().postDataJSON().notes,'Product inquiry: NetEnroll Quote\n\nPlease call in the morning.');return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true,reference:'NE-TEST'})});});
     await page.locator('button[type=submit]').click();await page.locator('#f-done').waitFor({state:'visible'});
     assert.equal(await page.locator('#f-ref').textContent(),'NE-TEST');
    }
    console.log('PASS',size.width,path);
   }
   assert.deepEqual(errors,[]);await page.close();
  }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
