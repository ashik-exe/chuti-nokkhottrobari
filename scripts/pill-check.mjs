import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/home/mashrafe/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome' });
for (const w of [375, 1440]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 812 } });
  const p = await ctx.newPage();
  await p.goto('http://localhost:4173/#home', { waitUntil: 'networkidle' });
  await p.waitForTimeout(600);
  const m = await p.evaluate(() => {
    const group = document.querySelector('[role="group"]');
    const btns = [...group.querySelectorAll('button')].map((b) => {
      const r = b.getBoundingClientRect();
      const cs = getComputedStyle(b);
      return { text: b.textContent, w: Math.round(r.width), h: Math.round(r.height), scroll: b.scrollWidth, clip: b.scrollWidth > b.clientWidth + 1, font: cs.fontSize };
    });
    const pill = group.getBoundingClientRect();
    const sw = document.querySelector('[role="switch"]').getBoundingClientRect();
    const reserve = [...document.querySelectorAll('header button')].find((b) => /Reserve|রিজার্ভ/.test(b.textContent));
    const rr = reserve ? reserve.getBoundingClientRect() : null;
    return {
      pill: { w: Math.round(pill.width), h: Math.round(pill.height) },
      switch: { w: Math.round(sw.width), h: Math.round(sw.height) },
      reserve: rr ? { w: Math.round(rr.width), h: Math.round(rr.height) } : 'hidden',
      btns,
    };
  });
  console.log(w, JSON.stringify(m));
  await ctx.close();
}
await b.close();
