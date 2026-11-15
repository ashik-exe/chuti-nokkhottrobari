import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { clsx } from 'clsx';
import { useLanguage } from '../context/LanguageContext.tsx';
import { ThemeToggle } from './ui/ThemeToggle.tsx';
import { MagneticButton } from './ui/MagneticButton.tsx';

const PAGES = ['home', 'stay', 'experiences', 'gallery', 'visit'] as const;
type Page = (typeof PAGES)[number];

type NavLink = { id: Page; label: string; anchor?: string };

type NavbarProps = {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenEnquiry: () => void;
};

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, onOpenEnquiry }) => {
  const { t, language, toggleLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });
  // At the top of the home page the header sits on a photograph.
  const overHero = currentPage === 'home' && !scrolled;

  // Four links only — the header is a signpost, not a sitemap.
  const links: NavLink[] = [
    { id: 'stay', label: t.nav.stay },
    { id: 'experiences', label: t.nav.dayOut, anchor: 'day-out' },
    { id: 'experiences', label: t.nav.experiences },
    { id: 'visit', label: t.nav.visit },
  ];

  const sheetLinks: NavLink[] = [
    { id: 'home', label: t.nav.retreat },
    ...links,
    { id: 'gallery', label: t.nav.gallery },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPage]);

  const go = (id: string, anchor?: string) => {
    onNavigate(id);
    setMobileOpen(false);
    if (anchor) {
      window.setTimeout(() => {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 260);
    }
  };

  return (
    <>
      <header
        className={clsx(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-silk',
          scrolled
            ? 'border-b border-line bg-[color:color-mix(in_srgb,var(--paper)_86%,transparent)] backdrop-blur-xl'
            : overHero
              ? 'border-b border-transparent bg-gradient-to-b from-[#0a0d0a]/50 via-[#0a0d0a]/12 to-transparent'
              : 'border-b border-transparent',
        )}
      >
        <motion.div
          aria-hidden
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-ember"
          style={{ scaleX: progress }}
        />
        <div className="mx-auto grid h-[74px] w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 px-5 md:px-8 lg:grid-cols-[1fr_auto_1fr]">
          {/* ---------------------------------------------------- Brand mark */}
          <button
            type="button"
            onClick={() => go('home')}
            className="group flex shrink-0 items-center gap-3 text-left"
            aria-label={t.nav.brand}
          >
            <span
              aria-hidden
              className={clsx(
                'monogram transition-colors duration-500',
                overHero ? 'text-[#f3ca86]' : 'text-ember',
              )}
            >
              <span className="monogram-glyph">ন</span>
            </span>
            <span className="min-w-0 leading-none">
              <span
                className={clsx(
                  'block font-display text-[1.04rem] tracking-[-0.015em] transition-colors duration-500',
                  overHero ? 'text-[#fdf8ee]' : 'text-ink',
                )}
              >
                {t.nav.brand}
              </span>
              <span
                className={clsx(
                  'mt-[6px] block text-[0.55rem] font-semibold uppercase tracking-[0.26em] transition-colors duration-500',
                  overHero ? 'text-[#f3ca86]/85' : 'text-ink-faint',
                )}
              >
                {t.nav.tagline}
              </span>
            </span>
          </button>

          {/* -------------------------------------------------- Desktop links */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {links.map((link, i) => {
              const active = currentPage === link.id && !link.anchor;
              return (
                <button
                  key={`${link.id}-${i}`}
                  type="button"
                  onClick={() => go(link.id, link.anchor)}
                  aria-current={active ? 'page' : undefined}
                  className={clsx(
                    'group relative py-2 text-[0.84rem] font-medium tracking-[0.005em] transition-colors duration-300',
                    overHero
                      ? active
                        ? 'text-[#fdf8ee]'
                        : 'text-[#fdf8ee]/75 hover:text-[#fdf8ee]'
                      : active
                        ? 'text-ink'
                        : 'text-ink-soft hover:text-ink',
                  )}
                >
                  <span className="relative">
                    {link.label}
                    <span
                      aria-hidden
                      className={clsx(
                        'absolute -bottom-1.5 left-0 h-[1px] origin-left bg-current transition-transform duration-400',
                        active ? 'w-full scale-x-100' : 'w-full scale-x-0 group-hover:scale-x-100',
                      )}
                    />
                  </span>
                </button>
              );
            })}
          </nav>

          {/* ------------------------------------------------------ Utilities */}
          <div className="flex items-center justify-end gap-2">
            {/* বাং | EN inside a 36px glass pill so both scripts stay sharp. */}
            <div
              role="group"
              aria-label={t.meta.switchAria}
              className={clsx(
                'flex h-9 items-center rounded-full border p-1 transition-colors duration-500 ease-silk',
                overHero
                  ? 'border-white/[0.22] bg-[rgba(11,16,33,0.65)] backdrop-blur-sm'
                  : 'border-line bg-[color:color-mix(in_srgb,var(--paper-2)_72%,transparent)]',
              )}
            >
              {(['bn', 'en'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={language === lang ? undefined : toggleLanguage}
                  aria-pressed={language === lang}
                  aria-label={lang === 'bn' ? 'বাংলা' : 'English'}
                  className={clsx(
                    'rounded-full px-2.5 py-1 text-[0.7rem] font-semibold leading-none transition-colors duration-300',
                    language === lang
                      ? overHero
                        ? 'bg-white/[0.16] text-[#fdf8ee]'
                        : 'bg-[color:color-mix(in_srgb,var(--ink)_10%,transparent)] text-ink'
                      : overHero
                        ? 'text-white/60 hover:text-white/90'
                        : 'text-ink-faint hover:text-ink',
                  )}
                >
                  {lang === 'bn' ? 'বাং' : 'EN'}
                </button>
              ))}
            </div>

            <ThemeToggle onDark={overHero} className="ml-2" />

            {/* Quiet glass over the photograph; solid only once the header is frosted. */}
            <button
              type="button"
              onClick={onOpenEnquiry}
              className={clsx(
                'ml-2 hidden h-9 items-center gap-1.5 rounded-full px-4 text-[0.78rem] font-semibold transition-all duration-500 ease-silk md:inline-flex',
                overHero
                  ? 'border border-white/[0.28] bg-white/[0.12] text-[#fdf8ee] backdrop-blur-sm hover:bg-white/[0.2]'
                  : 'border border-transparent bg-ember text-[color:var(--on-ember)] hover:brightness-105',
              )}
            >
              {t.nav.reserve}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={clsx(
                'ml-1 grid h-9 w-9 place-items-center rounded-full border transition-colors lg:hidden',
                overHero ? 'border-white/25 text-[#fdf8ee]' : 'border-line text-ink',
              )}
              aria-label={t.nav.menu}
              aria-expanded={mobileOpen}
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* ------------------------------------------------------- Mobile sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="absolute inset-0 bg-night/45 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <motion.div
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              className="relative flex h-full max-h-[92vh] flex-col overflow-y-auto rounded-b-[2rem] border-b border-line bg-paper px-6 pb-8 pt-5"
            >
              <div className="flex items-center justify-between">
                <span className="eyebrow">{t.nav.menu}</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full border border-line"
                  aria-label={t.nav.close}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col" aria-label="Mobile">
                {sheetLinks.map((link, i) => (
                  <motion.button
                    key={`${link.id}-${i}`}
                    type="button"
                    onClick={() => go(link.id, link.anchor)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.045, duration: 0.35 }}
                    className="group flex items-baseline justify-between border-b border-line py-4 text-left"
                  >
                    <span
                      className={clsx(
                        'display text-[1.65rem]',
                        currentPage === link.id && !link.anchor ? 'text-ember' : 'text-ink',
                      )}
                    >
                      {link.label}
                    </span>
                    <span className="font-mono text-[0.62rem] text-ink-faint">0{i + 1}</span>
                  </motion.button>
                ))}
              </nav>

              <div className="mt-6 flex items-center justify-between gap-3">
                <ThemeToggle showLabel />
                <button type="button" onClick={toggleLanguage} className="pill" aria-label={t.meta.switchAria}>
                  {t.meta.switchLabel}
                </button>
              </div>

              <div className="mt-auto space-y-3 pt-8">
                <MagneticButton
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenEnquiry();
                  }}
                  icon={<ArrowUpRight className="h-4 w-4" />}
                >
                  {t.nav.reserve}
                </MagneticButton>
                <p className="text-center text-[0.68rem] text-ink-faint">{t.footer.hours}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
