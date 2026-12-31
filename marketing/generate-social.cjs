// Draws the 1200x630 sharing picture of each page from its own headline and a
// real product screen. Run after changing a headline:
//   PLAYWRIGHT_MODULE=... CHROMIUM_PATH=... node marketing/generate-social.cjs
const { readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const site = join(__dirname, 'site'), b64 = (p) => readFileSync(join(site, p)).toString('base64');
const shots = { home: 'c-hero', platform: 'reports', performance: 'audit', inbound: 'ring', 'live-calls': 'campaigns', 'producer-desk': 'oncall', crm: 'c-follow', connect: 'c-connected', quote: 'quote', 'policy-center': 'apps', commissions: 'c-comm', coaching: 'coach', recruiting: 'hire', 'call-network': 'buyers' };
(async () => {
  const { pages } = await import('./build-enterprise.mjs'); const seen = new Set();
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const logo = readFileSync(join(__dirname, 'public/netenroll-logo.svg')).toString('base64');
  for (const p of pages) {
    if (seen.has(p.og)) continue; seen.add(p.og);
    const h1 = p.body.match(/<h1>([\s\S]*?)<\/h1>/)[1].replace(/<[^>]+>/g, '');
    await page.setContent(`<style>@font-face{font-family:M;src:url(data:font/woff2;base64,${b64('fonts/MonaSans.woff2')});font-weight:200 900;font-stretch:75% 125%}*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;background:#fff;color:#06231b;font-family:M;position:relative}i{position:absolute;left:690px;right:0;top:0;bottom:0;background:#0bb27c}h1{position:absolute;left:60px;top:150px;width:560px;font-size:${h1.length > 48 ? 50 : 58}px;line-height:1.04;font-weight:700;font-stretch:110%;letter-spacing:-.025em;text-wrap:balance}img.l{position:absolute;left:58px;top:54px;width:200px}p{position:absolute;left:60px;bottom:54px;font-size:23px;font-weight:600}.s{position:absolute;left:660px;top:${p.og === 'inbound' ? 60 : 90}px;height:${p.og === 'inbound' ? 510 : 450}px;border:1px solid #06231b;border-radius:6px}</style><i></i><img class="l" src="data:image/svg+xml;base64,${logo}"><h1>${h1}</h1><p>netenroll.com</p><img class="s" src="data:image/webp;base64,${b64('img/' + shots[p.og] + '.webp')}">`);
    await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(150);
    writeFileSync(join(site, 'og', p.og + '.jpg'), await page.screenshot({ type: 'jpeg', quality: 86 }));
  }
  await browser.close(); console.log(seen.size + ' sharing pictures');
})();
