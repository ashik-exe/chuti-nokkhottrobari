import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Info } from 'lucide-react';
import { clsx } from 'clsx';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { experiencesData } from '../../data/experiences.ts';
import { MagneticButton } from '../ui/MagneticButton.tsx';

const dayOut = experiencesData.find((e) => e.id === 'day-out-packages')!;

/** Split "Breakfast: 2 parathas…" into a label and a body, in either language. */
function splitMeal(item: string) {
  const idx = item.indexOf(':');
  if (idx === -1) return { label: '', body: item };
  return { label: item.slice(0, idx), body: item.slice(idx + 1).trim() };
}

export const DayOutPanel: React.FC<{ onEnquire: () => void }> = ({ onEnquire }) => {
  const { t, pick } = useLanguage();
  const [active, setActive] = useState(0);
  const tiers = dayOut.menuTiers ?? [];
  const tier = tiers[active];

  return (
    <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
      {/* What the day includes */}
      <div>
        <ul className="space-y-3">
          {t.dayOut.includes.map((line) => (
            <li key={line} className="flex items-start gap-3 text-[0.86rem] leading-relaxed text-ink-soft">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-moss/12 text-moss">
                <Check className="h-3 w-3" strokeWidth={2.6} />
              </span>
              {line}
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-2xl border border-line bg-paper-2/60 p-4">
          <p className="flex items-center gap-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink-faint">
            <Info className="h-3 w-3" />
            {t.dayOut.childPolicy}
          </p>
          <p className="mt-2 text-[0.8rem] leading-relaxed text-ink-soft">{t.dayOut.childBody}</p>
        </div>

        <p className="mt-4 text-[0.68rem] leading-relaxed text-ink-faint">{t.dayOut.menuNote}</p>
      </div>

      {/* Menu picker */}
      <div>
        <p className="eyebrow mb-3">{t.dayOut.menuTitle}</p>

        <div role="tablist" aria-label={t.dayOut.menuTitle} className="grid gap-2 sm:grid-cols-3">
          {tiers.map((item, i) => {
            const selected = i === active;
            return (
              <button
                key={item.nameEn}
                role="tab"
                aria-selected={selected}
                type="button"
                onClick={() => setActive(i)}
                className={clsx(
                  'relative overflow-hidden rounded-xl border p-3 text-left transition-colors duration-300',
                  selected ? 'border-ember bg-ember-soft' : 'border-line hover:border-ember/40',
                )}
              >
                <span className="block text-[0.76rem] font-semibold leading-snug text-ink">
                  {pick(item.nameEn, item.nameBn)}
                </span>
                <span className="mt-1 block font-display text-[0.95rem] text-ember">
                  {pick(item.priceEn, item.priceBn).replace(/^(Historic:|ঐতিহাসিক:)\s*/, '')}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative mt-4 overflow-hidden rounded-[1.4rem] border border-line bg-paper">
          <div className="perf absolute inset-x-0 top-0 h-1.5 opacity-60" aria-hidden />
          <AnimatePresence mode="wait">
            <motion.div
              key={tier.nameEn}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="p-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-[1.2rem] leading-tight text-ink">
                  {pick(tier.nameEn, tier.nameBn)}
                </h3>
                <span className="rounded-full border border-gold/40 bg-gold/10 px-2.5 py-1 text-[0.56rem] font-bold uppercase tracking-[0.12em] text-gold">
                  {t.common.historic}
                </span>
              </div>

              <div className="mt-4 divide-y divide-line">
                {(pick(tier.itemsEn, tier.itemsBn) as string[]).map((raw) => {
                  const { label, body } = splitMeal(raw);
                  return (
                    <div key={raw} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-4">
                      <span className="w-24 shrink-0 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-ember">
                        {label}
                      </span>
                      <span className="text-[0.8rem] leading-relaxed text-ink-soft">{body}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <p className="text-[0.7rem] text-ink-faint">{t.dayOut.menuNote}</p>
                <MagneticButton size="sm" onClick={onEnquire} icon={<ArrowUpRight className="h-3.5 w-3.5" />}>
                  {t.common.enquireThis}
                </MagneticButton>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
