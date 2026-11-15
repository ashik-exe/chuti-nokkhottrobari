# Chuti Nokkhottobari — House of Stars

A full redesign of the Chuti Nokkhottobari resort site (Chinashukhania, Rajendrapur,
Gazipur). Five pages, bilingual **Bangla-first** copy, and one signature idea:
**Daylight vs. Starlight**.

- **Daylight** — alabaster paper, sunlit terracotta, moss green, Fraunces + Manrope.
- **Starlight** — midnight indigo (`#0B1021`), lantern gold, ambient constellations.

The toggle in the header rebuilds the whole palette through CSS custom properties;
no separate stylesheet, no page reload.

---

## Stack

| Layer | Choice |
| --- | --- |
| Build | Vite 6 + React 19 + TypeScript |
| Styling | Tailwind 3 with CSS-variable tokens (`src/styles/index.css`) |
| Motion | Motion 12 (`motion/react`) springs, layout transitions, scroll reveals |
| Images | `sharp` pipeline → AVIF + WebP `srcset` ladders + 24px LQIP |
| Routing | Hash routing (`#home`, `#stay`, `#experiences`, `#gallery`, `#visit`) |

## Commands

```bash
npm run dev             # dev server
npm run build           # tsc -b && vite build
npm run preview         # serve dist/
npm run optimize:images # rebuild public/images/opt + src/data/image-manifest.json
npm run qa:verify       # Playwright interaction suite (preview server must be running)
npm run qa:shots        # screenshots; set JOBS="home:1440:bn:night,stay:375:en:day"
```

## Image pipeline

`scripts/optimize-images.mjs` treats the source archive as a single editorial set:

1. Grey-world white balance, clamped to ±6% so images share one colour temperature.
2. Gentle linear contrast + saturation, no Instagram overshoot.
3. Low-amount unsharp mask to recover JPEG softness.
4. Width ladder `480 / 768 / 1100 / 1600 / 2000` in AVIF and WebP.
5. 24px WebP placeholder emitted as a data URI for blur-up.

Output lands in `public/images/opt/` plus a typed manifest at
`src/data/image-manifest.json`. `src/lib/media.ts` + `src/components/ui/Picture.tsx`
consume it, so pages never reference an original multi-megabyte JPEG.

**Two source files are unusable 1900×200 banner strips** —
`facility-swimming-pool.jpg` and `recreation-boating-lake.jpg`. They are replaced in
the UI with authentic poolside and lakeside frames, and flagged in the gallery and
experiences pages.

## Structure

```
src/
  components/
    ui/           Picture, MagneticButton, Reveal, Marquee, SectionHead,
                  Accordion, ThemeToggle
    sections/     ActivityBento, DayOutPanel, NightStayPanel, TrustLedger,
                  LocationPanel
    Navbar, Footer, EnquiryModal, Lightbox, StayExplorer, StayDrawer, QuickBar
  context/        LanguageContext (copy deck + pick), ThemeContext (day/night)
  data/           content.ts (bilingual copy), accommodations.ts, experiences.ts,
                  galleryImages.ts, residenceRates.ts, image-manifest.json
  lib/media.ts    manifest lookup, srcset builders, LQIP
  pages/          Home, Stay, Experiences, Gallery, Visit
  styles/         index.css — tokens for both worlds
```

## Content rules

- **No invented reviews.** The trust section is a verifiable ledger: 25 bighas,
  Hayward USA filtration, Mushok 6.3 VAT invoices, 50% advance policy, 5 boats,
  design credit to Tauquir Ahmed & Bipasha Hayat.
- **No AI-generated resort imagery.** Only photographs from the resort archive.
- **Rates are labelled as historic references** (couple hotel ৳6,999, water
  bungalow ৳8,999, day-out menus ৳2,200 / 2,500 / 2,700, conference ৳30,000 per
  shift). The desk confirms current-season pricing.
- **Location facts** — ≈41 km from Hazrat Shahjalal International Airport, ≈10 km
  (≈26 min) from Bhawal National Park, village turn at Rajabari Bazar.

## Accessibility

- `lang` is switched on `<html>` and typography follows the language.
- Theme switch is a `role="switch"` with `aria-checked`; navigation pills use
  `aria-current`.
- Keyboard: Escape closes drawer/modal/lightbox, arrows move through the lightbox.
- `prefers-reduced-motion` disables reveals, marquee and spring motion.
- Text tokens meet WCAG AA against their surfaces (`--ink-faint` tuned to 4.85:1
  on paper and 6.3:1 at night).
