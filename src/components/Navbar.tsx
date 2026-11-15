import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, Phone, X, ArrowUpRight } from 'lucide-react';
import { clsx } from 'clsx';
import { useLanguage } from '../context/LanguageContext.tsx';
import { ThemeToggle } from './ui/ThemeToggle.tsx';
import { MagneticButton } from './ui/MagneticButton.tsx';

const PAGES = ['home', 'stay', 'experiences', 'gallery', 'visit'] as const;
type Page = (typeof PAGES)[number];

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
  // At the top of the home page the header sits on a dark photograph.
  const overHero = currentPage === 'home' && !scrolled;

  const links: { id: Page; label: string }[] = [
    { id: 'home', label: t.nav.retreat },
    { id: 'stay', label: t.nav.stay },
    { id: 'experiences', label: t.nav.experiences },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'visit', label: t.nav.visit },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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

  const go = (id: string) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={clsx(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'border-b border-line bg-[color:color-mix(in_srgb,var(--paper)_88%,transparent)] backdrop-blur-xl'
            : overHero
              ? 'border-b border-transparent bg-gradient-to-b from-black/45 via-black/15 to-transparent'
              : 'border-b border-transparent bg-transparent',
        )}
      >
        <motion.div
          aria-hidden
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-ember"
          style={{ scaleX: progress }}
        />
        <div className="mx-auto flex h-[70px] w-full max-w-[1400px] items-center gap-4 px-5 md:px-8">
          {/* Brand */}
          <button
            type="button"
            onClick={() => go('home')}
            className="group flex shrink-0 items-center gap-2.5 text-left"
            aria-label={t.nav.brand}
          >
            <img
              src="/images/opt/brand-logo-128.webp"
              alt=""
              width={34}
              height={34}
              className="h-[34px] w-[34px] object-contain transition-transform duration-500 group-hover:-rotate-6"
            />
            <span className="hidden min-w-0 leading-none sm:block">
              <span
                className={clsx(
                  'block font-display text-[1.02rem] tracking-[-0.02em] transition-colors duration-500',
                  overHero ? 'text-[#fdf8ee]' : 'text-ink',
                )}
              >
                {t.nav.brand}
              </span>
              <span
                className={clsx(
                  'mt-1 hidden text-[0.6rem] font-medium uppercase tracking-[0.18em] transition-colors duration-500 sm:block',
                  overHero ? 'text-[#f3ca86]/80' : 'text-ink-faint',
                )}
              >
                {t.nav.tagline}
              </span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="mx-auto hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {links.map((link) => {
              const active = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => go(link.id)}
                  aria-current={active ? 'page' : undefined}
                  className={clsx(
                    'relative rounded-full px-3.5 py-2 text-[0.86rem] font-medium transition-colors duration-300',
                    overHero
                      ? active
                        ? 'text-[#fdf8ee]'
                        : 'text-[#fdf8ee]/80 hover:text-[#fdf8ee]'
                      : active
                        ? 'text-ink'
                        : 'text-ink-soft hover:text-ink',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className={clsx(
                        'absolute inset-0 rounded-full border',
                        overHero
                          ? 'border-white/25 bg-white/10'
                          : 'border-line bg-[color:color-mix(in_srgb,var(--paper-2)_80%,transparent)]',
                      )}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Utilities */}
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <ThemeToggle onDark={overHero} className="mr-1" />

            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t.meta.switchAria}
              className={clsx(
                'relative flex h-8 items-center gap-0.5 rounded-full border px-1 text-[0.68rem] font-semibold transition-colors duration-500',
                overHero ? 'border-white/25' : 'border-line',
              )}
            >
              {(['bn', 'en'] as const).map((lang) => (
                <span key={lang} className="relative px-2 py-1">
                  {language === lang && (
                    <motion.span
                      layoutId="lang-active"
                      className="absolute inset-0 rounded-full bg-ember"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span
                    className={clsx(
                      'relative z-10 transition-colors duration-300',
                      language === lang
                        ? 'text-[color:var(--on-ember)]'
                        : overHero
                          ? 'text-[#fdf8ee]/70'
                          : 'text-ink-soft',
                    )}
                  >
                    {lang === 'bn' ? 'বাং' : 'EN'}
                  </span>
                </span>
              ))}
            </button>

            <a
              href="tel:+8801772224281"
              className={clsx(
                'ml-1 hidden items-center gap-1.5 text-[0.78rem] font-semibold transition-colors xl:flex',
                overHero ? 'text-[#fdf8ee]/75 hover:text-[#f3ca86]' : 'text-ink-soft hover:text-ember',
              )}
            >
              <Phone className="h-3.5 w-3.5" />
              01772-224281
            </a>

            <MagneticButton
              size="sm"
              onClick={onOpenEnquiry}
              className="ml-1 hidden md:inline-flex"
              icon={<ArrowUpRight className="h-3.5 w-3.5" />}
            >
              {t.nav.enquire}
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={clsx(
                'grid h-9 w-9 place-items-center rounded-full border transition-colors lg:hidden',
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

      {/* Mobile sheet */}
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
                {links.map((link, i) => (
                  <motion.button
                    key={link.id}
                    type="button"
                    onClick={() => go(link.id)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.045, duration: 0.35 }}
                    className="group flex items-baseline justify-between border-b border-line py-4 text-left"
                  >
                    <span
                      className={clsx(
                        'display text-[1.65rem]',
                        currentPage === link.id ? 'text-ember' : 'text-ink',
                      )}
                    >
                      {link.label}
                    </span>
                    <span className="font-mono text-[0.62rem] text-ink-faint">
                      0{i + 1}
                    </span>
                  </motion.button>
                ))}
              </nav>

              <div className="mt-6 flex items-center justify-between gap-3">
                <ThemeToggle showLabel />
                <button
                  type="button"
                  onClick={toggleLanguage}
                  className="pill"
                  aria-label={t.meta.switchAria}
                >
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
                  {t.nav.enquire}
                </MagneticButton>
                <a
                  href="tel:+8801772224281"
                  className="flex items-center justify-center gap-2 rounded-full border border-line py-3 text-sm font-semibold text-ink"
                >
                  <Phone className="h-4 w-4 text-ember" />
                  01772-224281
                </a>
                <p className="text-center text-[0.68rem] text-ink-faint">{t.footer.hours}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
