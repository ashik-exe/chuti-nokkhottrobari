import { chromium } from 'playwright';

const BASE = 'http://localhost:4173/';
const EXEC = '/home/mashrafe/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome';
const results = [];
const check = (name, ok, extra = '') => {
  results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? ' — ' + extra : ''}`);
  return ok;
};

const browser = await chromium.launch({ executablePath: EXEC });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const consoleErrors = [];
page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()));
page.on('pageerror', (e) => consoleErrors.push('pageerror: ' + e.message));

// --- default language is Bengali
await page.goto(`${BASE}#home`, { waitUntil: 'networkidle' });
check('default lang attribute is bn', (await page.evaluate(() => document.documentElement.lang)) === 'bn');

// --- language toggle
await page.getByRole('group', { name: /Language|ভাষা/ }).getByRole('button', { name: 'English' }).click();
await page.waitForTimeout(600);
const langAfter = await page.evaluate(() => document.documentElement.lang);
check('language toggle switches to en', langAfter === 'en', langAfter);
const heroEn = await page.locator('h1').innerText();
check('hero shows English copy', /Over the water/i.test(heroEn), heroEn.replace(/\n/g, ' / '));

// --- theme toggle
const themeBefore = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
await page.getByRole('switch').first().click();
await page.waitForTimeout(700);
const themeAfter = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
check('theme toggle sets data-theme=night', themeAfter === 'night', `${themeBefore} -> ${themeAfter}`);
const stored = await page.evaluate(() => localStorage.getItem('chuti_nokkhottrobari_theme_v1'));
check('theme persisted to localStorage', stored === 'night', String(stored));
await page.getByRole('switch').first().click();
await page.waitForTimeout(500);

// --- nav to stays
await page.locator('nav[aria-label="Primary"] button', { hasText: 'Stays' }).click();
await page.waitForTimeout(700);
check('nav routes to #stay', page.url().endsWith('#stay'), page.url());

// --- filter chips re-render grid
const beforeCount = await page.locator('main article').count();
await page.getByRole('button', { name: 'Water bungalows' }).click();
await page.waitForTimeout(600);
const afterCount = await page.locator('main article').count();
check('stay filter reduces results', afterCount > 0 && afterCount < beforeCount, `${beforeCount} -> ${afterCount}`);

// --- drawer opens
await page.locator('main article button').first().click();
await page.waitForTimeout(800);
const drawer = page.getByRole('dialog');
check('stay drawer opens', await drawer.isVisible());
const drawerText = await drawer.innerText();
check('drawer shows amenities', /What's included/i.test(drawerText));
await page.keyboard.press('Escape');
await page.waitForTimeout(1400);
check('drawer closes on Escape', (await page.getByRole('dialog').count()) === 0);

// --- enquiry modal + validation
await page.getByRole('button', { name: /Check Availability/i }).first().click();
await page.waitForTimeout(700);
check('enquiry modal opens', await page.getByRole('dialog').isVisible());
await page.getByRole('button', { name: 'Send enquiry' }).click();
await page.waitForTimeout(400);
check('empty form shows validation errors', (await page.getByText('Please add your name.').count()) > 0);
await page.getByPlaceholder('e.g. Asif Rahman').fill('Test Guest');
await page.getByPlaceholder('01XXX-XXXXXX').fill('01700000000');
await page.getByRole('button', { name: 'Send enquiry' }).click();
await page.waitForTimeout(1600);
check('valid form shows success state', (await page.getByText('Enquiry received').count()) > 0);
await page.keyboard.press('Escape');
await page.waitForTimeout(400);

// --- gallery lightbox + keyboard
await page.goto(`${BASE}#gallery`, { waitUntil: 'networkidle' });
await page.waitForTimeout(900);
await page.locator('main button[aria-label]').first().click();
await page.waitForTimeout(700);
check('lightbox opens', (await page.getByRole('dialog').count()) > 0);
await page.keyboard.press('ArrowRight');
await page.waitForTimeout(400);
const counter = await page.getByText(/\d\d \/ \d\d/).first().innerText();
check('lightbox arrow advances', counter.startsWith('02'), counter);
await page.keyboard.press('Escape');
await page.waitForTimeout(400);

// --- mobile menu
const mobileCtx = await browser.newContext({ viewport: { width: 375, height: 812 } });
const mp = await mobileCtx.newPage();
mp.on('pageerror', (e) => consoleErrors.push('mobile pageerror: ' + e.message));
await mp.goto(`${BASE}?lang=en#home`, { waitUntil: 'networkidle' });
await mp.waitForTimeout(700);
await mp.getByRole('button', { name: 'Menu', exact: true }).click();
await mp.waitForTimeout(700);
check('mobile menu opens', await mp.getByRole('navigation', { name: 'Mobile' }).isVisible());
const bodyScroll = await mp.evaluate(() => document.body.style.overflow);
check('body scroll locked while drawer open', bodyScroll === 'hidden', bodyScroll);
await mp.getByRole('navigation', { name: 'Mobile' }).getByText('Gallery').click();
await mp.waitForTimeout(800);
check('mobile nav routes and closes', mp.url().endsWith('#gallery') && (await mp.getByRole('navigation', { name: 'Mobile' }).count()) === 0);

// --- horizontal overflow at 375
const overflow = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
check('no horizontal overflow at 375px', overflow <= 1, `${overflow}px`);

check('no console errors', consoleErrors.length === 0, consoleErrors.join(' | '));

await browser.close();
console.log(results.join('\n'));
console.log(`\n${results.filter((r) => r.startsWith('PASS')).length}/${results.length} passed`);
