import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = 'http://localhost:4173/';
const EXEC = '/home/mashrafe/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome';
const OUT = '.audit/shots';
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: EXEC });

async function boot(width, height, lang, theme, hash) {
  const ctx = await browser.newContext({ viewport: { width, height } });
  const page = await ctx.newPage();
  await page.addInitScript(({ theme, lang }) => {
    localStorage.setItem('chuti_nokkhottrobari_theme_v1', theme);
    localStorage.setItem('chuti_nokkhottrobari_lang_v2', lang);
  }, { theme, lang });
  await page.goto(`${BASE}#${hash}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  return { ctx, page };
}

// 1. Stay drawer (desktop, night)
{
  const { ctx, page } = await boot(1440, 900, 'en', 'night', 'stay');
  await page.locator('main article button').first().click();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${OUT}/state-drawer-1440-night.png` });
  await ctx.close();
}

// 2. Enquiry modal (mobile, day)
{
  const { ctx, page } = await boot(375, 812, 'bn', 'day', 'home');
  await page.getByRole('button', { name: /তারিখ দেখে নিন/ }).first().click();
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/state-modal-375-day.png` });
  await ctx.close();
}

// 3. Lightbox (desktop, night)
{
  const { ctx, page } = await boot(1440, 900, 'en', 'night', 'gallery');
  await page.locator('main button[aria-label]').nth(2).click();
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/state-lightbox-1440-night.png` });
  await ctx.close();
}

// 4. Mobile menu (night)
{
  const { ctx, page } = await boot(375, 812, 'bn', 'night', 'home');
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/state-menu-375-night.png` });
  await ctx.close();
}

await browser.close();
console.log('done');
