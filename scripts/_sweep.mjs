import sharp from 'sharp';
const src = 'public/images/resort/hero-water-cottages.jpg';
const combos = [
  [0.92, 16, 1.08],
  [0.94, 14, 1.05],
  [0.96, 12, 1.03],
  [0.90, 18, 1.06],
  [1.0, 8, 1.02],
];
const measure = async (buf) => {
  const { data, info } = await sharp(buf).resize(800).raw().toBuffer({ resolveWithObject: true });
  let hi = 0, lo = 0, sum = 0;
  const n = info.width * info.height;
  for (let i = 0; i < data.length; i += info.channels) {
    const v = data[i];
    sum += v;
    if (v >= 250) hi++;
    if (v <= 18) lo++;
  }
  return { clipped: +(100 * hi / n).toFixed(2), crushed: +(100 * lo / n).toFixed(2), mean: +(sum / n).toFixed(1) };
};
for (const [a, b, br] of combos) {
  const buf = await sharp(src).rotate().resize(1600)
    .recomb([[1.045, 0, 0], [0, 1.0, 0], [0, 0, 0.955]])
    .linear(a, b)
    .modulate({ saturation: 1.17, brightness: br })
    .sharpen({ sigma: 1.15, m1: 0.5, m2: 0.75 })
    .webp({ quality: 80 }).toBuffer();
  console.log(`a=${a} b=${b} br=${br}`, await measure(buf));
}
