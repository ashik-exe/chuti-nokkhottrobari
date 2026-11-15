/**
 * Chuti Nokkhottobari — image enhancement pipeline.
 *
 * For every source photograph:
 *   1. Grey-world white balance (per-channel gain) clamped to +-6% so the set
 *      shares one editorial colour temperature instead of drifting warm/cool.
 *   2. Gentle contrast (linear) + saturation lift — no "Instagram" overshoot.
 *   3. Unsharp mask at low amount to recover softness from JPEG compression.
 *   4. Responsive AVIF + WebP ladders, plus a 24px LQIP for blur-up.
 *
 * Output: public/images/opt/*  +  src/data/image-manifest.json
 */
import sharp from 'sharp';
import { readdir, readFile, mkdir, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'public/images/resort';
const OUT = 'public/images/opt';
const MANIFEST = 'src/data/image-manifest.json';

const WIDTHS = [480, 768, 1100, 1600, 2000];

// Per-image art direction. `focus` is the crop anchor used for tight ratios.
// `sunlit` skips grey-world balancing: these frames were shot in golden light and
// neutralising them is exactly what turns them grey-green and hazy.
const TUNING = {
  'hero-water-cottages.jpg': {
    sunlit: true,
    sharpen: 1.15,
    sat: 1.17,
    brightness: 1.06,
    lift: [0.9, 18],
    quality: 62,
    crop: 'centre',
  },
  'event-poolside-party.jpg': { sharpen: 1.0, sat: 1.04, crop: 'attention' },
};

const slug = (f) =>
  f
    .replace(/\.(jpe?g|png)$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

async function grade(input, tune) {
  const img = sharp(input, { failOn: 'none' }).rotate();
  const meta = await img.metadata();

  if (tune.sunlit) {
    // Keep the light the photographer found: warm the highlights, hold the greens.
    return {
      meta,
      pipeline: img
        .recomb([
          [1.045, 0, 0],
          [0, 1.0, 0],
          [0, 0, 0.955],
        ])
        .clahe({ width: 180, height: 180, maxSlope: 3 })
        .linear(...(tune.lift ?? [1.06, -2]))
        .modulate({ saturation: tune.sat ?? 1.14, brightness: tune.brightness ?? 1.1 })
        .sharpen({ sigma: tune.sharpen ?? 1.05, m1: 0.5, m2: 0.75 }),
    };
  }

  const stats = await img.stats();
  const means = stats.channels.slice(0, 3).map((c) => c.mean);
  const grey = means.reduce((a, b) => a + b, 0) / 3;

  // Grey-world gain, then a slight warm bias (R up, B down) for editorial warmth.
  const gain = means.map((m) => clamp(grey / m, 0.94, 1.06));
  const r = clamp(gain[0] * 1.012, 0.94, 1.07);
  const g = clamp(gain[1], 0.94, 1.06);
  const b = clamp(gain[2] * 0.986, 0.94, 1.06);

  return {
    meta,
    pipeline: img
      .recomb([
        [r, 0, 0],
        [0, g, 0],
        [0, 0, b],
      ])
      .linear(1.055, -4)
      .modulate({ saturation: tune.sat ?? 1.05, brightness: 1.005 })
      .sharpen({ sigma: tune.sharpen ?? 0.8, m1: 0.35, m2: 0.55 }),
  };
}

async function run() {
  await mkdir(OUT, { recursive: true });
  const only = (process.env.ONLY ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  let files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f));
  if (only.length) {
    files = files.filter((f) => only.some((o) => slug(f).includes(o)));
    if (!files.length) throw new Error(`ONLY=${process.env.ONLY} matched no source files`);
  }

  // Partial runs merge into the existing manifest instead of dropping entries.
  let manifest = {};
  if (only.length) {
    try {
      manifest = JSON.parse(await readFile(MANIFEST, 'utf8'));
    } catch {
      manifest = {};
    }
  }

  for (const file of files) {
    const filePath = path.join(SRC, file);
    // Skip assets that are already vector-ish marks (logos ship at their own size).
    if (/brand-logo/.test(file)) continue;

    const tune = TUNING[file] ?? {};
    const { meta, pipeline } = await grade(filePath, tune);
    const buffer = await pipeline.toBuffer({ resolveWithObject: true });
    const maxW = Math.min(buffer.info.width, WIDTHS.at(-1));
    const widths = WIDTHS.filter((w) => w <= maxW);
    if (!widths.length) widths.push(maxW);

    const key = slug(file);
    const entry = { key, width: buffer.info.width, height: buffer.info.height, sources: {} };

    for (const w of widths) {
      const h = Math.round((buffer.info.height / buffer.info.width) * w);
      for (const fmt of ['avif', 'webp']) {
        const name = `${key}-${w}.${fmt}`;
        await sharp(buffer.data)
          .resize({ width: w, height: h, fit: 'cover', position: tune.crop ?? 'centre' })
          [fmt]({ quality: fmt === 'avif' ? (tune.quality ?? 52) : Math.min(90, (tune.quality ?? 52) + 22), effort: 4 })
          .toFile(path.join(OUT, name));
        (entry.sources[fmt] ??= []).push({ w, src: `/images/opt/${name}`, bytes: (await stat(path.join(OUT, name))).size });
      }
    }

    // Blur-up placeholder (24px wide, inlined as a data URI later).
    const lqip = await sharp(buffer.data).resize({ width: 24 }).webp({ quality: 32 }).toBuffer();
    entry.lqip = `data:image/webp;base64,${lqip.toString('base64')}`;
    manifest[key] = entry;
  }

  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2));
  const totalKb = Object.values(manifest)
    .flatMap((m) => Object.values(m.sources).flat())
    .reduce((n, s) => n + s.bytes, 0) / 1024;
  console.log(`optimised ${Object.keys(manifest).length} images, ${Math.round(totalKb)} KB total across all variants`);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
