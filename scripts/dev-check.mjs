import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/home/mashrafe/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome' });
const errs = [];
for (const p of ['home', 'stay', 'gallery']) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  page.on('console', (m) => m.type() === 'error' && errs.push(`${p}: ${m.text()}`));
  page.on('pageerror', (e) => errs.push(`${p}: ${e.message}`));
  const res = await page.goto(`http://localhost:5173/#${p}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  console.log(p, res.status(), '| h1:', (await page.locator('h1').first().innerText().catch(() => 'n/a')).replace(/\n/g, ' / '));
  if (p === 'home') await page.screenshot({ path: '.audit/shots/dev-home-1440.png' });
  await ctx.close();
}
await b.close();
console.log('errors:', errs.length ? errs.join(' | ') : 'none');
