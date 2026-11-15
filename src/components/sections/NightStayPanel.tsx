import React from 'react';
import { ArrowUpRight, Check, MoonStar } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { Picture } from '../ui/Picture.tsx';
import { MagneticButton } from '../ui/MagneticButton.tsx';
import { Reveal } from '../ui/Reveal.tsx';

export const NightStayPanel: React.FC<{ onEnquire: (roomId?: string) => void }> = ({ onEnquire }) => {
  const { t } = useLanguage();

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr]">
      <Reveal className="relative overflow-hidden rounded-[1.5rem]">
        <Picture
          src="/images/resort/water-reflections-twilight.jpg"
          alt={t.nightStay.title}
          sizes="(min-width: 1024px) 620px, 100vw"
          className="h-full min-h-[340px] w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070a14]/85 via-[#070a14]/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f3ca86]/35 bg-white/10 px-2.5 py-1 text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-[#f3ca86] backdrop-blur-md">
            <MoonStar className="h-3 w-3" />
            {t.nightStay.eyebrow}
          </span>
          <p className="mt-3 max-w-md font-display text-[clamp(1.25rem,2.4vw,1.75rem)] leading-tight text-white">
            {t.nightStay.title}
          </p>
          <p className="mt-2 max-w-sm text-[0.8rem] leading-relaxed text-white/70">{t.nightStay.timing}</p>
        </div>
      </Reveal>

      <div>
        <p className="max-w-md text-[0.88rem] leading-relaxed text-ink-soft">{t.nightStay.lede}</p>

        <div className="mt-5 space-y-2.5">
          {t.nightStay.tiers.map((tier, i) => (
            <Reveal
              key={tier.name}
              delay={i * 0.06}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-paper-2/60 p-4 transition-colors duration-300 hover:border-ember/40"
            >
              <div>
                <p className="text-[0.86rem] font-semibold text-ink">{tier.name}</p>
                <p className="mt-0.5 text-[0.72rem] text-ink-faint">{tier.note}</p>
              </div>
              <div className="text-right">
                <p className="font-display text-[1.3rem] leading-none text-ember">{tier.price}</p>
                <p className="mt-1 text-[0.55rem] uppercase tracking-[0.12em] text-ink-faint">
                  {t.common.perNight.trim()}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {t.nightStay.terms.map((term) => (
            <li key={term} className="flex items-start gap-2 text-[0.74rem] leading-relaxed text-ink-soft">
              <Check className="mt-0.5 h-3 w-3 shrink-0 text-moss" strokeWidth={2.6} />
              {term}
            </li>
          ))}
        </ul>

        <MagneticButton
          className="mt-5"
          onClick={() => onEnquire('deluxe-cottage')}
          icon={<ArrowUpRight className="h-4 w-4" />}
        >
          {t.stays.drawer.cta}
        </MagneticButton>
      </div>
    </div>
  );
};
