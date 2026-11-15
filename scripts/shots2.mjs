import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = 'http://localhost:4173/';
const OUT = '.audit/shots';
mkdirSync(OUT, { recursive: true });

const jobs = (process.env.JOBS || '').split(',').filter(Boolean).map((j) => {
  const [page, w, lang, theme] = j.split(':');
  return { page, width: Number(w), lang, theme };
});

const browser = await chromium.launch({
  executablePath: '/home/mashrafe/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome',
});
const errors = [];

for (const job of jobs) {
  const ctx = await browser.newContext({
    viewport: { width: job.width, height: job.width < 500 ? 812 : 900 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  });
  const page = await ctx.newPage();
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`${job.page}@${job.width} console: ${m.text()}`);
  });
  page.on('pageerror', (e) => errors.push(`${job.page}@${job.width} pageerror: ${e.message}`));

  await page.addInitScript(({ theme, lang }) => {
    localStorage.setItem('chuti_nokkhottrobari_theme_v1', theme);
    localStorage.setItem('chuti_nokkhottrobari_lang_v2', lang);
    if (theme === 'night') {
      document.addEventListener('DOMContentLoaded', () =>
        document.documentElement.setAttribute('data-theme', 'night'),
      );
    }
  }, { theme: job.theme, lang: job.lang });

  await page.goto(`${BASE}#${job.page}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  await page.evaluate(() => {
    document.querySelectorAll('img').forEach((img) => {
      img.loading = 'eager';
    });
  });
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y < h; y += window.innerHeight * 0.9) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 140));
    }
    window.scrollTo(0, 0);
  });
  await page.evaluate(async () => {
    await Promise.all(
      Array.from(document.images)
        .filter((img) => !img.complete)
        .map((img) => new Promise((res) => {
          img.addEventListener('load', res, { once: true });
          img.addEventListener('error', res, { once: true });
          setTimeout(res, 4000);
        })),
    );
  });
  await page.waitForTimeout(900);
  const file = `${OUT}/${job.page}-${job.width}-${job.lang}-${job.theme}.png`;
  await page.screenshot({ path: file, fullPage: true });
  console.log(file);
  await ctx.close();
}

await browser.close();
console.log('\nERRORS:', errors.length ? '\n' + errors.join('\n') : 'none');
