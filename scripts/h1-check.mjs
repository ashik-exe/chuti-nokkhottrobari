import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/home/mashrafe/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome' });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
for (const p of ['home', 'stay', 'experiences', 'gallery', 'visit']) {
  await page.goto(`http://localhost:5173/?lang=en#${p}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  const n = await page.locator('h1').count();
  const t = n ? await page.locator('h1').first().innerText() : '';
  console.log(`${p}: h1 x${n}`, '—', t.replace(/\n/g, ' '));
}
await b.close();
