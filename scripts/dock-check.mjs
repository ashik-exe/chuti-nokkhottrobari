import { chromium } from 'playwright';

const BASE = 'http://localhost:4173';
const browser = await chromium.launch({
  executablePath: '/home/mashrafe/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome',
});
const errors = [];
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
const page = await ctx.newPage();
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(`${BASE}/?lang=en#home`, { waitUntil: 'networkidle' });
await page.waitForTimeout(900);

// 1. open the date popover
const trigger = page.locator('.glass-dock button[aria-haspopup="dialog"]');
console.log('trigger matches:', await trigger.count());
await trigger.click();
await page.waitForTimeout(400);
const dialog = page.getByRole('dialog');
console.log('popover open:', await dialog.isVisible());
await page.screenshot({ path: '.audit/shots/dock-open-1440-day.png', clip: { x: 0, y: 330, width: 1440, height: 570 } });

// 2. pick a day, read the trigger label
const days = page.locator('[role="dialog"] button[aria-pressed]:not([disabled])');
console.log('selectable days:', await days.count());
const target = days.nth(3);
const pickedText = await target.innerText();
await target.click();
await page.waitForTimeout(350);
const triggerText = await page.locator('.glass-dock button[aria-haspopup="dialog"]').innerText();
console.log('picked day', pickedText.trim(), '-> trigger now:', triggerText.replace(/\n/g, ' '));

// 3. steppers
const plus = page.getByRole('button', { name: /guests \+/i });
await plus.click();
await plus.click();
const nights = await page.getByRole('button', { name: /nights \+/i }).click();
await page.waitForTimeout(250);
const fields = await page.locator('.glass-dock').innerText();
console.log('after steppers:', fields.replace(/\n/g, ' | ').slice(0, 160));

// 4. switch to Day out tab
await page.locator('.glass-dock').getByRole('button', { name: 'Day out' }).click();
await page.waitForTimeout(400);
const dayFields = await page.locator('.glass-dock').innerText();
console.log('day-out tabs state:', dayFields.replace(/\n/g, ' | ').slice(0, 140));
await page.screenshot({ path: '.audit/shots/dock-dayout-1440-day.png', clip: { x: 0, y: 640, width: 1440, height: 260 } });

// 5. header contrast after scroll
await page.evaluate(() => window.scrollTo(0, 240));
await page.waitForTimeout(700);
const headerBg = await page.evaluate(() => {
  const h = document.querySelector('header');
  return h ? getComputedStyle(h).backgroundColor : 'none';
});
console.log('header after scroll:', headerBg);
await page.screenshot({ path: '.audit/shots/header-scrolled-1440.png', clip: { x: 0, y: 0, width: 1440, height: 120 } });

await ctx.close();
await browser.close();
console.log('errors:', errors.length ? errors.join(' | ') : 'none');
