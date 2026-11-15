import React from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { ThemeToggle } from './ui/ThemeToggle.tsx';

type FooterProps = {
  onNavigate: (page: string) => void;
  onOpenEnquiry: () => void;
};

const STARFIELD = [
  { top: '12%', left: '6%', size: 2, delay: 0 },
  { top: '26%', left: '18%', size: 1.4, delay: 1.1 },
  { top: '8%', left: '72%', size: 1.8, delay: 0.6 },
  { top: '34%', left: '88%', size: 2.2, delay: 1.8 },
  { top: '62%', left: '94%', size: 1.4, delay: 0.3 },
  { top: '78%', left: '12%', size: 1.6, delay: 2.2 },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenEnquiry }) => {
  const { t } = useLanguage();

  const explore = [
    { id: 'home', label: t.nav.retreat },
    { id: 'stay', label: t.nav.stay },
    { id: 'experiences', label: t.nav.experiences },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'visit', label: t.nav.visit },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#0a0e1c] text-[#efe6d4]">
      {/* starlight */}
      {STARFIELD.map((s, i) => (
        <span
          key={i}
          aria-hidden
          className="absolute rounded-full bg-[#f3ca86] animate-twinkle"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-64 opacity-50"
        style={{
          background:
            'radial-gradient(60% 100% at 50% 0%, rgba(96,124,212,0.28), transparent 70%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-8 pt-16 md:px-8 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_0.7fr_1fr_1.1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/opt/brand-logo-256.webp"
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 object-contain"
              />
              <div>
                <p className="font-display text-[1.15rem] leading-tight text-[#f7edda]">
                  {t.nav.brand}
                </p>
                <p className="text-[0.62rem] uppercase tracking-[0.2em] text-[#f3ca86]/70">
                  {t.nav.tagline}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-[0.86rem] leading-relaxed text-[#c8cbd8]">
              {t.footer.about}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <ThemeToggle showLabel />
            </div>
          </div>

          {/* Explore */}
          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[#8f97b2]">
              {t.footer.explore}
            </p>
            <ul className="mt-4 space-y-2.5">
              {explore.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="group flex items-center gap-1.5 text-[0.86rem] text-[#e3dccd] transition-colors hover:text-[#f3ca86]"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Practical */}
          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[#8f97b2]">
              {t.footer.practical}
            </p>
            <ul className="mt-4 space-y-2.5 text-[0.86rem] text-[#c8cbd8]">
              <li>{t.nightStay.timing}</li>
              <li>{t.nightStay.terms[0]}</li>
              <li>{t.nightStay.terms[3]}</li>
              <li>{t.common.historic}</li>
            </ul>
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#f3ca86]/40 px-3.5 py-1.5 text-[0.75rem] font-semibold text-[#f3ca86] transition-colors hover:bg-[#f3ca86] hover:text-[#0a0e1c]"
            >
              {t.nav.enquire}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[#8f97b2]">
              {t.footer.contact}
            </p>
            <a
              href="tel:+8801772224281"
              className="mt-4 flex items-center gap-2 text-[0.95rem] font-semibold text-[#f7edda] transition-colors hover:text-[#f3ca86]"
            >
              <Phone className="h-4 w-4 text-[#f3ca86]" />
              01772-224281
            </a>
            <p className="mt-1 pl-6 text-[0.74rem] text-[#8f97b2]">{t.footer.hours}</p>
            <a
              href="mailto:sales@nokkhottrobari.com"
              className="mt-3 flex items-center gap-2 text-[0.82rem] text-[#c8cbd8] transition-colors hover:text-[#f3ca86]"
            >
              <Mail className="h-3.5 w-3.5 text-[#f3ca86]" />
              sales@nokkhottrobari.com
            </a>
            <p className="mt-3 flex items-start gap-2 text-[0.78rem] leading-relaxed text-[#8f97b2]">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f3ca86]" />
              {t.location.address}
            </p>
          </div>
        </div>

        {/* Oversized wordmark */}
        <div className="mt-16 select-none overflow-hidden border-t border-white/10 pt-8">
          <p className="display whitespace-nowrap text-[clamp(2.6rem,10vw,7.5rem)] leading-[0.85] text-[#f7edda]/12">
            চুটি নক্ষত্রবাড়ি
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-[0.68rem] text-[#7c85a0] md:flex-row md:items-center md:justify-between">
          <p>{t.footer.rights}</p>
          <p className="max-w-xl md:text-right">{t.footer.notice}</p>
        </div>
      </div>
    </footer>
  );
};
