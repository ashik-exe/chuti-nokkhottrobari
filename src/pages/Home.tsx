import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Compass, Phone, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useTheme } from '../context/ThemeContext.tsx';
import { Picture } from '../components/ui/Picture.tsx';
import { MagneticButton } from '../components/ui/MagneticButton.tsx';
import { Marquee } from '../components/ui/Marquee.tsx';
import { Reveal } from '../components/ui/Reveal.tsx';
import { SectionHead } from '../components/ui/SectionHead.tsx';
import { Accordion } from '../components/ui/Accordion.tsx';
import { QuickBar } from '../components/QuickBar.tsx';
import { StayExplorer } from '../components/StayExplorer.tsx';
import { ActivityBento } from '../components/sections/ActivityBento.tsx';
import { DayOutPanel } from '../components/sections/DayOutPanel.tsx';
import { NightStayPanel } from '../components/sections/NightStayPanel.tsx';
import { TrustLedger } from '../components/sections/TrustLedger.tsx';
import { LocationPanel } from '../components/sections/LocationPanel.tsx';
import { type EnquiryIntent } from '../components/EnquiryModal.tsx';

type HomeProps = {
  onNavigate: (page: string) => void;
  onOpenEnquiry: (roomId?: string) => void;
  onOpenEnquiryIntent?: (intent: EnquiryIntent) => void;
};

const CONSTELLATION = [
  { x: 8, y: 22, s: 2.8, d: 0 },
  { x: 16, y: 34, s: 1.8, d: 1.2 },
  { x: 23, y: 18, s: 2.2, d: 2.1 },
  { x: 34, y: 30, s: 1.6, d: 0.6 },
  { x: 67, y: 16, s: 2.6, d: 1.7 },
  { x: 78, y: 27, s: 1.9, d: 0.9 },
  { x: 88, y: 12, s: 1.7, d: 2.6 },
  { x: 92, y: 38, s: 2.4, d: 1.4 },
  { x: 47, y: 12, s: 1.4, d: 3.1 },
  { x: 60, y: 33, s: 1.5, d: 2.3 },
];

export const Home: React.FC<HomeProps> = ({ onNavigate, onOpenEnquiry, onOpenEnquiryIntent }) => {
  const { t } = useLanguage();
  const { isNight } = useTheme();
  const reduce = useReducedMotion();

  const enquire = (intent: EnquiryIntent = 'general') => {
    if (onOpenEnquiryIntent) onOpenEnquiryIntent(intent);
    else onOpenEnquiry();
  };

  const lines = [t.hero.title, t.hero.titleItalic];

  return (
    <div>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
        <Picture
          src="/images/resort/hero-water-cottages.jpg"
          alt={t.hero.title}
          sizes="100vw"
          priority
          fill
          focus="center 46%"
          className="-z-10 h-full w-full"
          imgClassName="scale-[1.01]"
        />
        {/* One directional scrim, only where the type sits. */}
        <div className="hero-scrim absolute inset-0 -z-10" aria-hidden />
        <div className="sun-rays absolute inset-0 -z-10 opacity-80" aria-hidden />

        {/* At night the top of the frame becomes open sky, so the constellation reads. */}
        <motion.div
          aria-hidden
          className="absolute inset-x-0 top-0 -z-10 h-[58%]"
          animate={{ opacity: isNight ? 1 : 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          style={{
            background:
              'linear-gradient(to bottom, #05070f 0%, rgba(5,7,15,0.86) 32%, rgba(5,7,15,0.38) 64%, transparent 100%)',
          }}
        />

        {/* Constellation layer, only alive in starlight */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          animate={{ opacity: isNight ? 1 : 0 }}
          transition={{ duration: 0.8 }}
        >
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 60"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              d="M8 13 L16 20 L23 11 L34 18"
              fill="none"
              stroke="rgba(243,202,134,0.45)"
              strokeWidth="0.12"
              strokeLinejoin="round"
            />
            <path
              d="M67 10 L78 16 L88 7"
              fill="none"
              stroke="rgba(243,202,134,0.35)"
              strokeWidth="0.12"
              strokeLinejoin="round"
            />
          </svg>
          {CONSTELLATION.map((star, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-[#f6e2b6] animate-twinkle"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: star.s,
                height: star.s,
                boxShadow: '0 0 7px 1.5px rgba(246,226,182,0.55)',
                animationDelay: `${star.d}s`,
              }}
            />
          ))}
        </motion.div>

        {/* Hero frame: type centred, dock pinned inside the same viewport. */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-5 pb-5 pt-[82px] md:px-8 md:pb-8 md:pt-[92px]">
          <div className="flex flex-1 items-center py-4 md:py-6">
            <div className="relative max-w-[42rem]">
              {/* Local pool of shade the copy sits in — never a full-image veil. */}
              <div
                aria-hidden
                className="hero-copy-veil pointer-events-none absolute -left-20 -top-24 -z-10 h-[135%] w-[125%]"
              />
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="hero-eyebrow"
              >
                {t.hero.eyebrowShort}
              </motion.p>

              <h1 className="display hero-type mt-5 text-[clamp(2.7rem,6.4vw,5.5rem)] leading-[0.94] text-[#fdf8ee]">
                {lines.map((line, i) => (
                  <span key={line} className="clip-title">
                    <motion.span
                      className={i === 1 ? 'block italic text-[#f3ca86]' : 'block'}
                      initial={reduce ? false : { y: '108%' }}
                      animate={{ y: 0 }}
                      transition={{
                        duration: 0.95,
                        delay: 0.1 + i * 0.09,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="hero-type mt-6 max-w-[31ch] text-[1rem] leading-[1.55] text-[#f4ecdd] text-pretty md:text-[1.08rem]"
              >
                {t.hero.sub}
              </motion.p>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.48 }}
                className="mt-8"
              >
                {/* Three-second pattern recognition: what is here, how big, how far. */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  {t.hero.specs.map((spec, i) => (
                    <React.Fragment key={spec}>
                      {i > 0 && <span aria-hidden className="h-3 w-px bg-white/25" />}
                      <span className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#f1e8d6]/85 [text-shadow:0_1px_10px_rgba(0,0,0,0.45)]">
                        {spec}
                      </span>
                    </React.Fragment>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('stay')}
                  className="group mt-6 inline-flex items-center gap-2 text-[0.86rem] font-semibold text-[#f7edda] transition-colors duration-300 hover:text-[#e8b86d]"
                >
                  <span className="border-b border-white/30 pb-1 transition-colors duration-300 group-hover:border-[#e8b86d]/70">
                    {t.hero.exploreLink}
                  </span>
                  <ArrowDown className="h-3.5 w-3.5 animate-drift" />
                </button>
              </motion.div>
            </div>
          </div>

          {/* Booking dock — part of the hero frame, not a sticker on the photo. */}
          <div className="mt-auto">
            <QuickBar onEnquire={enquire} />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ Marquee */}
      <div className="border-y border-line bg-paper-2/50">
        <Marquee items={t.marquee} speed={44} />
      </div>

      {/* -------------------------------------------------------------- Story */}
      <section id="story" className="mx-auto w-full max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead eyebrow={t.story.eyebrow} title={t.story.title} lede={t.story.lede} />

            <Reveal delay={0.15} className="mt-8">
              <div className="relative overflow-hidden rounded-[1.4rem] border border-line">
                <Picture
                  src="/images/resort/founders-tauquir-bipasha.jpg"
                  alt={t.story.founders}
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="aspect-[4/3] w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1c]/70 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <Quote className="h-4 w-4 text-[#f3ca86]" />
                  <p className="mt-1.5 text-[0.82rem] leading-relaxed text-white/90">{t.story.quote}</p>
                  <p className="mt-2 text-[0.72rem] font-semibold text-white">{t.story.founders}</p>
                  <p className="text-[0.62rem] text-white/60">{t.story.foundersRole}</p>
                </div>
              </div>
            </Reveal>

            <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
              {t.story.stats.map((stat) => (
                <div key={stat.label} className="bg-paper px-3 py-3">
                  <p className="font-display text-[1.35rem] leading-none text-ember">{stat.value}</p>
                  <p className="mt-1 text-[0.6rem] leading-snug text-ink-faint">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid auto-rows-min items-start gap-4 sm:grid-cols-2">
            {t.story.pillars.map((pillar, i) => (
              <Reveal
                key={pillar.title}
                delay={i * 0.07}
                className="group relative overflow-hidden rounded-[1.3rem] border border-line bg-paper-2/50 p-5 transition-colors duration-500 hover:border-ember/35"
              >
                <span className="font-mono text-[0.6rem] tracking-[0.2em] text-ink-faint">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-display text-[1.05rem] leading-snug text-ink">{pillar.title}</h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-ink-soft">{pillar.body}</p>
                <span
                  aria-hidden
                  className="absolute -right-6 -top-6 h-16 w-16 rounded-full bg-ember/0 blur-2xl transition-colors duration-500 group-hover:bg-ember/20"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- Stays */}
      <section id="stays" className="border-y border-line bg-paper-2/40">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-20 md:px-8 md:py-24">
          <SectionHead
            eyebrow={t.stays.eyebrow}
            title={t.stays.title}
            lede={t.stays.lede}
            action={
              <MagneticButton variant="ghost" onClick={() => onNavigate('stay')} icon={<ArrowUpRight className="h-4 w-4" />}>
                {t.common.seeAll}
              </MagneticButton>
            }
            className="mb-10"
          />
          <StayExplorer limit={6} onEnquire={onOpenEnquiry} onSeeAll={() => onNavigate('stay')} />
          <p className="mt-6 max-w-2xl text-[0.7rem] leading-relaxed text-ink-faint">{t.stays.priceNote}</p>
        </div>
      </section>

      {/* ------------------------------------------------------------- Day out */}
      <section id="day-out" className="mx-auto w-full max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
        <SectionHead
          eyebrow={t.dayOut.eyebrow}
          title={t.dayOut.title}
          lede={t.dayOut.lede}
          className="mb-10"
        />
        <DayOutPanel onEnquire={() => enquire('dayOut')} />
      </section>

      {/* ---------------------------------------------------------- Activities */}
      <section className="border-y border-line bg-paper-2/40">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-20 md:px-8 md:py-24">
          <SectionHead
            eyebrow={t.experiences.eyebrow}
            title={t.experiences.title}
            lede={t.experiences.lede}
            action={
              <MagneticButton variant="ghost" onClick={() => onNavigate('experiences')} icon={<ArrowUpRight className="h-4 w-4" />}>
                {t.experiences.cta}
              </MagneticButton>
            }
            className="mb-10"
          />
          <ActivityBento onEnquire={() => enquire('general')} />
        </div>
      </section>

      {/* ----------------------------------------------------------- Overnight */}
      <section className="mx-auto w-full max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
        <SectionHead eyebrow={t.nightStay.eyebrow} title={t.nightStay.title} className="mb-10" />
        <NightStayPanel onEnquire={onOpenEnquiry} />
      </section>

      {/* --------------------------------------------------------- Trust ledger */}
      <section className="border-y border-line bg-paper-2/40">
        <div className="mx-auto grid w-full max-w-[1400px] gap-10 px-5 py-20 md:px-8 md:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHead eyebrow={t.trust.eyebrow} title={t.trust.title} lede={t.trust.lede} />
            <Reveal delay={0.2} className="mt-8">
              <div className="flex items-start gap-3 rounded-2xl border border-dashed border-line p-4">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                <p className="text-[0.78rem] leading-relaxed text-ink-soft">{t.common.verifyNote}</p>
              </div>
            </Reveal>
          </div>
          <TrustLedger />
        </div>
      </section>

      {/* ---------------------------------------------------------------- FAQ */}
      <section className="mx-auto w-full max-w-[1400px] px-5 py-20 md:px-8 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <SectionHead eyebrow={t.faq.eyebrow} title={t.faq.title} />
          <Accordion items={t.faq.items.slice(0, 5)} />
        </div>
      </section>

      {/* ----------------------------------------------------------- Location */}
      <section id="location" className="border-t border-line bg-paper-2/40">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-20 md:px-8 md:py-24">
          <SectionHead
            eyebrow={t.location.eyebrow}
            title={t.location.title}
            lede={t.location.lede}
            action={
              <MagneticButton variant="ghost" onClick={() => onNavigate('visit')} icon={<ArrowUpRight className="h-4 w-4" />}>
                {t.nav.visit}
              </MagneticButton>
            }
            className="mb-10"
          />
          <LocationPanel />
        </div>
      </section>

      {/* --------------------------------------------------------- Closing CTA */}
      <section className="mx-auto w-full max-w-[1400px] px-5 pb-24 pt-20 md:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#0a0e1c] px-6 py-14 text-center md:px-16 md:py-20">
          <div
            aria-hidden
            className="absolute inset-0 opacity-60"
            style={{
              background:
                'radial-gradient(60% 120% at 50% 0%, rgba(96,124,212,.35), transparent 70%)',
            }}
          />
          <p className="relative text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-[#f3ca86]">
            {t.hero.eyebrow}
          </p>
          <h2 className="display relative mx-auto mt-4 max-w-2xl text-[clamp(1.8rem,4.6vw,3.2rem)] text-[#fdf8ee]">
            {t.hero.title} <span className="italic text-[#f3ca86]">{t.hero.titleItalic}</span>
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-[0.88rem] leading-relaxed text-[#c8cbd8]">
            {t.booking.subtitle}
          </p>
          <div className="relative mt-7 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton size="lg" onClick={() => enquire('stay')} icon={<ArrowUpRight className="h-4 w-4" />}>
              {t.hero.ctaPrimary}
            </MagneticButton>
            <a
              href="tel:+8801772224281"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-[0.85rem] font-semibold text-[#fdf8ee] transition-colors hover:border-[#f3ca86]/60 hover:text-[#f3ca86]"
            >
              <Phone className="h-4 w-4" />
              01772-224281
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
