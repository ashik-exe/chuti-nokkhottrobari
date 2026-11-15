import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/home/mashrafe/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome' });
const errs = [];
for (const [w, h, name] of [[1440, 900, 'live-1440'], [375, 812, 'live-375']]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  const res = await p.goto('https://chuti-nokkhottrobari.vercel.app/#home', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  console.log(name, 'status', res.status(), 'title:', await p.title());
  await p.screenshot({ path: `.audit/shots/${name}.png` });
  await ctx.close();
}
await b.close();
console.log('errors:', errs.length ? errs.join(' | ') : 'none');
