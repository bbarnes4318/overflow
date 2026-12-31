// Browser acceptance. Needs Playwright and Chromium, and the release preview:
//   node marketing/serve.mjs --release
// The demo API is answered here. No inquiry ever leaves this computer.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.BASE_URL || 'http://127.0.0.1:4180';
const routes = [...readFileSync(join(__dirname, 'dist-release/sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/netenroll\.com([^<]*)<\/loc>/g)].map((m) => m[1]);
const own = routes.filter((r) => r === '/' || r === '/demo' || r === '/ctv-preview' || r.endsWith('/'));
/** Relative luminance contrast of every piece of visible text against its painted background colour. */
const contrast = () => {
  const L = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  const P = (s) => s.match(/[\d.]+/g).map(Number), bad = new Set();
  const w = document.createTreeWalker(document.body, 4); let n;
  while ((n = w.nextNode())) {
    if (!n.data.trim()) continue; const e = n.parentElement; if (e.closest('script,style,.skip,.sr,.trap,[hidden]') || !e.getClientRects().length) continue;
    let x = e, bg = null; while (x && !bg) { const c = P(getComputedStyle(x).backgroundColor); if (c.length === 3 || c[3] > .9) bg = c.slice(0, 3); x = x.parentElement; }
    const cs = getComputedStyle(e), a = L(P(cs.color).slice(0, 3)), b = L(bg || [255, 255, 255]), r = (Math.max(a, b) + .05) / (Math.min(a, b) + .05), big = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.66 && +cs.fontWeight >= 700);
    if (r < (big ? 3 : 4.5)) bad.add(`${r.toFixed(2)} "${n.data.trim().slice(0, 40)}"`);
  }
  return [...bad];
};
(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox'] });
  let checks = 0;
  try {
    for (const size of [{ width: 1440, height: 900 }, { width: 1280, height: 800 }, { width: 820, height: 1180 }, { width: 390, height: 844 }, { width: 320, height: 700 }]) {
      const page = await browser.newPage({ viewport: size }); const errors = [];
      // The license tool builds itself from outside CDNs. When this machine cannot reach them, say so instead of failing.
      const blocked = new Set(); page.on('requestfailed', (r) => { if (r.resourceType() === 'script' && !r.url().startsWith(base)) blocked.add(new URL(page.url()).pathname); });
      page.on('pageerror', (e) => { if (!blocked.has(new URL(page.url()).pathname)) errors.push(e.message); });
      page.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(base) && !r.url().includes('/api/')) errors.push(r.status() + ' ' + r.url()); });
      for (const path of size.width === 320 ? own : routes) {
        const response = await page.goto(base + path); assert.equal(response.status(), 200, path);
        await page.evaluate(() => document.fonts.ready);
        if (own.includes(path)) {
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, 'sideways scroll: ' + path + ' ' + size.width);
          assert.deepEqual(await page.evaluate(contrast), [], 'contrast: ' + path + ' ' + size.width);
          const order = await page.evaluate(() => [...document.querySelectorAll('main :is(h1,h2,h3,h4)')].map((h) => +h.tagName[1]));
          assert.equal(order[0], 1, 'first heading: ' + path); order.forEach((l, i) => assert.ok(!i || l <= order[i - 1] + 1, 'heading level skipped: ' + path));
          const small = await page.evaluate(() => [...document.querySelectorAll('main button, main .btn, header button')].filter((b) => b.getClientRects().length && b.getBoundingClientRect().height < 40).map((b) => b.textContent.trim()));
          assert.deepEqual(small, [], 'target too small: ' + path);
        }
        checks++;
      }
      // Menus: open, move in by keyboard, Escape closes and returns focus.
      await page.goto(base + '/'); const phone = size.width <= 960;
      if (phone) await page.locator('.burger').click();
      const trigger = page.locator('button[aria-controls=p-platform]'), panel = page.locator('#p-platform');
      await trigger.click(); assert.ok(await panel.isVisible()); assert.equal(await panel.locator('a[href^="/products/"]').count(), 10);
      await page.keyboard.press('Tab'); assert.ok(await page.locator(':focus').evaluate((e) => !!e.closest('#p-platform')));
      await page.keyboard.press('Escape'); assert.equal(await panel.isVisible(), false); assert.ok(await trigger.evaluate((e) => e === document.activeElement));
      if (phone) { await page.keyboard.press('Escape'); assert.equal(await page.locator('.burger').getAttribute('aria-expanded'), 'false'); }
      // One call: each step opens its own words and screen.
      const steps = page.locator('[data-trail] li > button');
      for (let i = 0; i < await steps.count(); i++) { await steps.nth(i).click(); assert.equal(await steps.nth(i).getAttribute('aria-expanded'), 'true'); assert.ok(await page.locator('#step-' + i).isVisible()); assert.equal(await page.locator('[data-trail] li > button[aria-expanded=true]').count(), 1); }
      for (const b of await page.locator('[data-pick=brand] button').all()) { await b.click(); assert.equal(await page.locator('[data-view-of=brand]:visible').count(), 1); }
      // The routing example answers for the state picked.
      await page.goto(base + '/products/live-calls/');
      for (const [state, ring] of [['TN', 2], ['FL', 3], ['GA', 3], ['AL', 2], ['TX', 0]]) { await page.locator(`[data-router] button[value=${state}]`).click(); assert.equal(await page.locator('[data-router] tr[data-on=ring]').count(), ring, state); }
      for (const slug of ['live-calls', 'producer-desk', 'crm', 'connect', 'quote', 'policy-center', 'commissions', 'coaching', 'recruiting', 'call-network']) {
        await page.goto(base + `/products/${slug}/`); await page.locator(`main a[href="/demo?product=${slug}"]`).first().click(); await page.waitForURL('**/demo?product=' + slug); assert.ok(await page.locator('#product-context').isVisible(), slug);
      }
      // The form: empty, refused by the server, then accepted.
      await page.goto(base + '/demo?product=quote'); await page.locator('button[type=submit]').click(); assert.ok(await page.locator('#e-agents').isVisible());
      for (const k of ['agents', 'calls', 'goal', 'when']) await page.locator(`[name=${k}]`).first().check({ force: true });
      for (const [k, v] of Object.entries({ name: 'QA only', agency: 'Test', email: 'qa@example.invalid', phone: '5555550100' })) await page.locator(`[name=${k}]`).fill(v);
      await page.locator('[name=notes]').fill('Please call in the morning.'); let sent;
      await page.route('**/api/demo-request', (r) => { sent = r.request().postDataJSON(); return r.fulfill({ status: 400, contentType: 'application/json', body: '{"error":"Local mock rejection"}' }); });
      await page.locator('button[type=submit]').click(); await page.locator('#f-fail').waitFor({ state: 'visible' });
      assert.equal(sent.notes, 'Product inquiry: NetEnroll Quote\n\nPlease call in the morning.'); assert.equal(await page.locator('[name=name]').inputValue(), 'QA only');
      await page.unroute('**/api/demo-request'); await page.route('**/api/demo-request', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true,"reference":"NE-TEST"}' }));
      await page.locator('button[type=submit]').click(); await page.locator('#f-done').waitFor({ state: 'visible' }); assert.equal(await page.locator('#f-ref').textContent(), 'NE-TEST');
      assert.deepEqual(errors, [], 'page errors at ' + size.width); console.log('PASS', size.width, blocked.size ? '(outside scripts unreachable on ' + [...blocked].join(', ') + ')' : ''); await page.close();
    }
    console.log(`Browser acceptance: ${checks} page loads at five widths, menus, demonstrations, routing example and form states passed.`);
  } finally { await browser.close(); }
})().catch((e) => { console.error(e); process.exitCode = 1; });
