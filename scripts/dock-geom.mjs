import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/home/mashrafe/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome' });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
const p = await ctx.newPage();
await p.goto('http://localhost:4173/?lang=en#home', { waitUntil: 'networkidle' });
await p.waitForTimeout(700);
await p.locator('.glass-dock button[aria-haspopup="dialog"]').click();
await p.waitForTimeout(300);
const m = await p.evaluate(() => {
  const dock = document.querySelector('.glass-dock').getBoundingClientRect();
  const pop = document.querySelector('[role="dialog"]').getBoundingClientRect();
  const cells = [...document.querySelectorAll('[role="dialog"] button[aria-pressed]')].map((b) => b.getBoundingClientRect());
  const widths = new Set(cells.map((c) => Math.round(c.width)));
  return {
    dockTop: Math.round(dock.top),
    popTop: Math.round(pop.top),
    popBottom: Math.round(pop.bottom),
    clearsDock: pop.bottom <= dock.top,
    insideViewport: pop.top >= 0,
    dayCellWidth: [...widths],
    dayCells: cells.length,
  };
});
console.log(m);
await p.screenshot({ path: '.audit/shots/dock-open-1440-day.png', clip: { x: 0, y: 260, width: 1440, height: 640 } });
await b.close();
