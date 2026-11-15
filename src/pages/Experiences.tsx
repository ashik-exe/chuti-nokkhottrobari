import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { clsx } from 'clsx';
import { useLanguage } from '../context/LanguageContext.tsx';
import { experiencesData } from '../data/experiences.ts';
import { ActivityBento } from '../components/sections/ActivityBento.tsx';
import { DayOutPanel } from '../components/sections/DayOutPanel.tsx';
import { NightStayPanel } from '../components/sections/NightStayPanel.tsx';
import { SectionHead } from '../components/ui/SectionHead.tsx';
import { Picture } from '../components/ui/Picture.tsx';
import { Reveal } from '../components/ui/Reveal.tsx';
import { MagneticButton } from '../components/ui/MagneticButton.tsx';

type Props = { onOpenEnquiry: (roomId?: string) => void };

/**
 * Two source photographs in the archive are unusable 1900×200 banner strips
 * (facility-swimming-pool.jpg, recreation-boating-lake.jpg). Real poolside and
 * lakeside frames stand in for them here.
 */
const IMAGE_OVERRIDES: Record<string, string> = {
  'swimming-wellness': '/images/resort/event-poolside-party.jpg',
  'lake-boating-angling': '/images/resort/wooden-bridge-lake.jpg',
  'heritage-film-sets': '/images/resort/cottage-deck-panorama.jpg',
};

export const Experiences: React.FC<Props> = ({ onOpenEnquiry }) => {
  const { t, pick } = useLanguage();

  const secondary = experiencesData.filter((e) =>
    ['swimming-wellness', 'lake-boating-angling', 'heritage-film-sets', 'indoor-games-leisure'].includes(e.id),
  );

  return (
    <div>
      {/* Page head */}
      <section className="border-b border-line bg-paper-2/40 pb-12 pt-32 md:pb-16 md:pt-40">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-8">
          <SectionHead
            eyebrow={t.experiences.eyebrow}
            as="h1"
            title={
              <>
                {t.experiences.title}
                <span className="italic text-ember">.</span>
              </>
            }
            lede={t.experiences.lede}
          />
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.68rem] text-ink-faint">
            {t.marquee.slice(0, 6).map((item) => (
              <span key={item} className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-ember" />
                {item}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* Bento */}
      <section className="mx-auto w-full max-w-[1400px] px-5 py-12 md:px-8 md:py-16">
        <ActivityBento onEnquire={() => onOpenEnquiry()} />
      </section>

      {/* Day out */}
      <section className="border-y border-line bg-paper-2/40">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-16 md:px-8 md:py-24">
          <SectionHead eyebrow={t.dayOut.eyebrow} title={t.dayOut.title} lede={t.dayOut.lede} className="mb-10" />
          <DayOutPanel onEnquire={() => onOpenEnquiry()} />
        </div>
      </section>

      {/* Night stay */}
      <section className="mx-auto w-full max-w-[1400px] px-5 py-16 md:px-8 md:py-24">
        <SectionHead eyebrow={t.nightStay.eyebrow} title={t.nightStay.title} lede={t.nightStay.lede} className="mb-10" />
        <NightStayPanel onEnquire={onOpenEnquiry} />
      </section>

      {/* Detail rows */}
      <section className="border-t border-line">
        <div className="mx-auto w-full max-w-[1400px] space-y-4 px-5 py-16 md:px-8 md:py-24">
          {secondary.map((exp, i) => (
            <Reveal
              key={exp.id}
              delay={i * 0.05}
              className={clsx(
                'group grid overflow-hidden rounded-[1.5rem] border border-line bg-paper-2/50 transition-colors duration-500 hover:border-ember/35',
                'md:grid-cols-2',
              )}
            >
              <div className={clsx('relative', i % 2 === 1 && 'md:order-2')}>
                <Picture
                  src={IMAGE_OVERRIDES[exp.id] ?? exp.image}
                  alt={pick(exp.titleEn, exp.titleBn)}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="aspect-[16/10] w-full md:h-full md:min-h-[300px]"
                  imgClassName="transition-transform duration-[1000ms] ease-silk group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-col justify-center p-6 md:p-9">
                <p className="flex items-center gap-2 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-ember">
                  <span className="h-px w-5 bg-ember/50" />
                  {String(i + 1).padStart(2, '0')} · {t.experiences.eyebrow}
                </p>
                <h3 className="display mt-3 text-[clamp(1.3rem,2.4vw,1.85rem)] text-ink">
                  {pick(exp.titleEn, exp.titleBn)}
                </h3>
                <p className="mt-1.5 text-[0.82rem] text-ink-soft">{pick(exp.subtitleEn, exp.subtitleBn)}</p>
                <p className="mt-3 line-clamp-3 text-[0.85rem] leading-relaxed text-ink-soft">
                  {pick(exp.descriptionEn, exp.descriptionBn)}
                </p>

                <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                  {exp.highlights.slice(0, 4).map((h) => (
                    <li key={h.en} className="flex items-start gap-1.5 text-[0.72rem] leading-relaxed text-ink-soft">
                      <Check className="mt-0.5 h-3 w-3 shrink-0 text-moss" strokeWidth={2.6} />
                      {pick(h.en, h.bn)}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onOpenEnquiry()}
                  className="mt-5 inline-flex w-fit items-center gap-1.5 text-[0.76rem] font-semibold text-ember transition-colors hover:text-ink"
                >
                  {t.common.enquireThis}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </Reveal>
          ))}

          <div className="flex justify-center pt-4">
            <MagneticButton onClick={() => onOpenEnquiry()} icon={<ArrowUpRight className="h-4 w-4" />}>
              {t.hero.ctaPrimary}
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
};
