import React from 'react';
import { ArrowUpRight, BedDouble, Clock, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { accommodationsData, accommodationCategories } from '../data/accommodations.ts';
import { residenceRates } from '../data/residenceRates.ts';
import { StayExplorer } from '../components/StayExplorer.tsx';
import { TrustLedger } from '../components/sections/TrustLedger.tsx';
import { SectionHead } from '../components/ui/SectionHead.tsx';
import { Reveal } from '../components/ui/Reveal.tsx';
import { MagneticButton } from '../components/ui/MagneticButton.tsx';

type Props = { onOpenEnquiry: (roomId?: string) => void };

export const Stay: React.FC<Props> = ({ onOpenEnquiry }) => {
  const { t, pick } = useLanguage();

  return (
    <div>
      {/* Page head */}
      <section className="border-b border-line bg-paper-2/40 pb-12 pt-32 md:pb-16 md:pt-40">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-8">
          <SectionHead
            eyebrow={t.stays.eyebrow}
            as="h1"
            title={
              <>
                {t.stays.title}
                <span className="italic text-ember">.</span>
              </>
            }
            lede={t.stays.lede}
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-3">
            {[
              { icon: Clock, label: t.stays.drawer.timing, value: t.nightStay.timing },
              { icon: Users, label: t.quickBar.guests, value: pick('1 – 10 per residence', 'প্রতি আবাসনে ১ – ১০ জন') },
              { icon: BedDouble, label: t.stays.priceFrom, value: t.nightStay.tiers[0].price },
            ].map((item, i) => (
              <Reveal key={item.label} delay={i * 0.05} className="rounded-2xl border border-line bg-paper px-4 py-3.5">
                <p className="flex items-center gap-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-ink-faint">
                  <item.icon className="h-3 w-3 text-ember" />
                  {item.label}
                </p>
                <p className="mt-1.5 text-[0.82rem] font-medium leading-snug text-ink">{item.value}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Explorer */}
      <section className="mx-auto w-full max-w-[1400px] px-5 py-14 md:px-8 md:py-20">
        <StayExplorer onEnquire={onOpenEnquiry} />
        <p className="mt-8 max-w-2xl text-[0.72rem] leading-relaxed text-ink-faint">{t.stays.priceNote}</p>
      </section>

      {/* Rate sheet */}
      <section className="border-y border-line bg-paper-2/40">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-16 md:px-8 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-2">{t.stays.priceFrom}</p>
              <h2 className="display text-[clamp(1.5rem,3vw,2.2rem)] text-ink">{t.stays.drawer.rateTitle}</h2>
            </div>
            <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[0.56rem] font-bold uppercase tracking-[0.14em] text-gold">
              {t.common.historic}
            </span>
          </div>

          <div className="mt-7 overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line">
                  {[pick('Residence', 'আবাসন'), pick('Sleeps', 'ধারণক্ষমতা'), pick('Size', 'আয়তন'), pick('Reference rate', 'নির্দেশক রেট'), ''].map((h) => (
                    <th key={h} className="py-2.5 pr-4 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-ink-faint">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {accommodationsData.map((room) => {
                  const rate = residenceRates[room.id];
                  const cat = accommodationCategories.find((c) => c.id === room.category);
                  return (
                    <tr key={room.id} className="group border-b border-line/70 transition-colors hover:bg-ember-soft/30">
                      <td className="py-3.5 pr-4">
                        <span className="block text-[0.84rem] font-semibold text-ink">{pick(room.nameEn, room.nameBn)}</span>
                        <span className="text-[0.62rem] uppercase tracking-[0.12em] text-ink-faint">
                          {pick(cat?.nameEn ?? '', cat?.nameBn ?? '')}
                        </span>
                      </td>
                      <td className="py-3.5 pr-4 text-[0.78rem] text-ink-soft">{pick(room.capacity, room.capacityBn)}</td>
                      <td className="py-3.5 pr-4 text-[0.78rem] text-ink-soft">{pick(room.size, room.sizeBn)}</td>
                      <td className="py-3.5 pr-4">
                        <span className="font-display text-[1rem] text-ember">{rate ? pick(rate.price, rate.priceBn) : '—'}</span>
                        {rate && <span className="ml-1.5 text-[0.62rem] text-ink-faint">{pick(rate.unit, rate.unitBn)}</span>}
                      </td>
                      <td className="py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => onOpenEnquiry(room.id)}
                          className="inline-flex items-center gap-1 text-[0.7rem] font-semibold text-ink-soft transition-colors hover:text-ember"
                        >
                          {t.common.enquire}
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-5 max-w-3xl text-[0.7rem] leading-relaxed text-ink-faint">{t.stays.priceNote}</p>
        </div>
      </section>

      {/* Policies */}
      <section className="mx-auto grid w-full max-w-[1400px] gap-10 px-5 py-16 md:px-8 md:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHead eyebrow={t.faq.eyebrow} title={t.nightStay.eyebrow} lede={t.nightStay.lede} />
          <ul className="mt-6 space-y-2.5">
            {t.nightStay.terms.map((term) => (
              <li key={term} className="flex items-start gap-2.5 text-[0.84rem] leading-relaxed text-ink-soft">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ember" aria-hidden />
                {term}
              </li>
            ))}
          </ul>
          <MagneticButton
            className="mt-6"
            onClick={() => onOpenEnquiry()}
            icon={<ArrowUpRight className="h-4 w-4" />}
          >
            {t.stays.drawer.cta}
          </MagneticButton>
        </div>
        <TrustLedger />
      </section>
    </div>
  );
};
