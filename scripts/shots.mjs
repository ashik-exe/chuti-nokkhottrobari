import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = 'http://localhost:4173/';
const OUT = '.audit/shots';
mkdirSync(OUT, { recursive: true });

const pages = ['home', 'stay', 'experiences', 'gallery', 'visit'];
const viewports = [
  { name: '375', width: 375, height: 812 },
  { name: '768', width: 768, height: 1024 },
  { name: '1440', width: 1440, height: 900 },
];
const langs = ['bn', 'en'];
const themes = ['day', 'night'];

const browser = await chromium.launch({ executablePath: '/home/mashrafe/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome' });
const errors = [];

for (const vp of viewports) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`[${vp.name}] console: ${m.text()}`);
  });
  page.on('pageerror', (e) => errors.push(`[${vp.name}] pageerror: ${e.message}`));

  for (const lang of langs) {
    for (const theme of themes) {
      for (const p of pages) {
        await page.goto(`${BASE}?lang=${lang}#${p}`, { waitUntil: 'networkidle' });
        await page.evaluate(([t]) => {
          localStorage.setItem('chuti_nokkhottrobari_theme_v1', t);
          document.documentElement.setAttribute('data-theme', t === 'night' ? 'night' : '');
        }, [theme]);
        await page.reload({ waitUntil: 'networkidle' });
        await page.evaluate(([t]) => {
          if (t === 'night') document.documentElement.setAttribute('data-theme', 'night');
          else document.documentElement.removeAttribute('data-theme');
        }, [theme]);
        await page.waitForTimeout(1400);
        // trigger lazy images
        await page.evaluate(async () => {
          const h = document.body.scrollHeight;
          for (let y = 0; y < h; y += window.innerHeight) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 120));
          }
          window.scrollTo(0, 0);
        });
        await page.waitForTimeout(900);
        const file = `${OUT}/${p}-${vp.name}-${lang}-${theme}.png`;
        await page.screenshot({ path: file, fullPage: true });
        console.log(file);
      }
    }
  }
  await ctx.close();
}

await browser.close();
console.log('\nERRORS:', errors.length ? '\n' + errors.join('\n') : 'none');
