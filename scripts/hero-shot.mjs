import { chromium } from 'playwright';

const BASE = 'http://localhost:4173';
const jobs = [
  { w: 1440, h: 900, theme: 'day', lang: 'en' },
  { w: 1440, h: 900, theme: 'day', lang: 'bn' },
  { w: 1440, h: 900, theme: 'night', lang: 'en' },
  { w: 1440, h: 900, theme: 'night', lang: 'bn' },
  { w: 375, h: 812, theme: 'day', lang: 'en' },
  { w: 375, h: 812, theme: 'day', lang: 'bn' },
  { w: 375, h: 812, theme: 'night', lang: 'en' },
  { w: 375, h: 812, theme: 'night', lang: 'bn' },
];

const browser = await chromium.launch({
  executablePath: '/home/mashrafe/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome',
});
const errors = [];

for (const job of jobs) {
  const ctx = await browser.newContext({
    viewport: { width: job.w, height: job.h },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  });
  await ctx.addInitScript(({ theme, lang }) => {
    localStorage.setItem('chuti_nokkhottrobari_theme_v1', theme === 'night' ? 'night' : 'day');
    localStorage.setItem('chuti_nokkhottrobari_lang_v2', lang);
  }, job);

  const page = await ctx.newPage();
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${BASE}/#home`, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    document.querySelectorAll('img').forEach((i) => {
      i.loading = 'eager';
      i.decoding = 'sync';
    });
    await Promise.all(
      [...document.querySelectorAll('img')].map((i) => (i.complete ? null : i.decode().catch(() => null))),
    );
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  });
  await page.waitForTimeout(900);

  const metrics = await page.evaluate(() => {
    const hero = document.querySelector('section');
    const dock = document.querySelector('.glass-dock') ?? hero?.lastElementChild;
    const hr = hero.getBoundingClientRect();
    const dr = dock ? dock.getBoundingClientRect() : null;
    const h1 = document.querySelector('h1');
    const cs = h1 ? getComputedStyle(h1) : null;
    return {
      vh: window.innerHeight,
      heroHeight: Math.round(hr.height),
      dockBottom: dr ? Math.round(dr.bottom) : null,
      overflowX: document.documentElement.scrollWidth - window.innerWidth,
      h1Size: cs?.fontSize,
      dockVisibleInViewport: dr ? dr.bottom <= window.innerHeight + 1 : false,
    };
  });

  const name = `.audit/shots/hero-${job.w}-${job.theme}-${job.lang}`;
  await page.screenshot({ path: `${name}.png` });
  console.log(job.w, job.theme, JSON.stringify(metrics));
  await ctx.close();
}

await browser.close();
console.log('console errors:', errors.length ? errors.join(' | ') : 'none');
