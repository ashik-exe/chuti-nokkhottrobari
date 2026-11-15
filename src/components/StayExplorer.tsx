import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Users } from 'lucide-react';
import { clsx } from 'clsx';
import { accommodationsData, accommodationCategories, type RoomItem } from '../data/accommodations.ts';
import { residenceRates } from '../data/residenceRates.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { Picture } from './ui/Picture.tsx';
import { StayDrawer } from './StayDrawer.tsx';
import { MagneticButton } from './ui/MagneticButton.tsx';

type Props = {
  limit?: number;
  showFilters?: boolean;
  onEnquire: (roomId?: string) => void;
  onSeeAll?: () => void;
};

export const StayExplorer: React.FC<Props> = ({ limit, showFilters = true, onEnquire, onSeeAll }) => {
  const { t, pick } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState<RoomItem | null>(null);
  const reduce = useReducedMotion();

  const rooms = useMemo(() => {
    const list = filter === 'all'
      ? accommodationsData
      : accommodationsData.filter((r) => r.category === filter);
    return limit ? list.slice(0, limit) : list;
  }, [filter, limit]);

  const openEnquiry = (roomId?: string) => {
    setSelected(null);
    onEnquire(roomId);
  };

  return (
    <div>
      {showFilters && (
        <div className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
          {accommodationCategories.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                aria-pressed={active}
                className={clsx(
                  'relative shrink-0 rounded-full border px-4 py-2 text-[0.78rem] font-semibold transition-colors duration-300',
                  active
                    ? 'border-ember text-[color:var(--on-ember)]'
                    : 'border-line text-ink-soft hover:border-ember/40 hover:text-ink',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="stay-filter"
                    className="absolute inset-0 rounded-full bg-ember"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{pick(cat.nameEn, cat.nameBn)}</span>
              </button>
            );
          })}
        </div>
      )}

      <motion.div layout className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {rooms.map((room, i) => {
            const rate = residenceRates[room.id];
            const featured = i === 0 && filter === 'all' && !limit;
            return (
              <motion.article
                key={room.id}
                layout
                initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={clsx(
                  'group relative flex flex-col overflow-hidden rounded-[1.6rem] border border-line bg-paper-2/60',
                  'transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-ember/35 hover:shadow-lift',
                  featured && 'sm:col-span-2 xl:col-span-2',
                )}
              >
                <button
                  type="button"
                  onClick={() => setSelected(room)}
                  className="relative block w-full text-left"
                  aria-label={pick(room.nameEn, room.nameBn)}
                >
                  <Picture
                    src={room.image}
                    alt={pick(room.nameEn, room.nameBn)}
                    sizes={featured ? '(min-width: 1280px) 720px, (min-width: 640px) 50vw, 100vw' : '(min-width: 1280px) 380px, (min-width: 640px) 50vw, 100vw'}
                    className={clsx('w-full', featured ? 'aspect-[16/10]' : 'aspect-[4/3]')}
                    imgClassName="transition-transform duration-[900ms] ease-silk group-hover:scale-[1.045]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1c]/70 via-[#0a0e1c]/5 to-transparent" />

                  <span className="absolute left-3.5 top-3.5 rounded-full bg-black/30 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white/90 backdrop-blur-md">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {rate && (
                    <span className="absolute bottom-3.5 left-3.5 inline-flex items-baseline gap-1 rounded-full bg-[color:color-mix(in_srgb,var(--paper)_92%,transparent)] px-3 py-1.5 backdrop-blur-md">
                      <span className="font-display text-[1rem] font-semibold leading-none text-ember">
                        {pick(rate.price, rate.priceBn)}
                      </span>
                      <span className="text-[0.6rem] text-ink-faint">{pick(rate.unit, rate.unitBn)}</span>
                    </span>
                  )}
                  {rate?.approx && (
                    <span className="absolute bottom-3.5 right-3.5 rounded-full bg-black/30 px-2 py-1 text-[0.55rem] font-medium uppercase tracking-[0.1em] text-white/80 backdrop-blur-md">
                      {t.common.historic}
                    </span>
                  )}
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <p className="eyebrow mb-1.5 !text-[0.6rem]">
                    {pick(
                      accommodationCategories.find((c) => c.id === room.category)?.nameEn ?? '',
                      accommodationCategories.find((c) => c.id === room.category)?.nameBn ?? '',
                    )}
                  </p>
                  <h3 className="display text-[1.2rem] leading-snug text-ink">
                    {pick(room.nameEn, room.nameBn)}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[0.82rem] leading-relaxed text-ink-soft">
                    {pick(room.taglineEn, room.taglineBn)}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                    <span className="flex items-center gap-1.5 text-[0.72rem] text-ink-faint">
                      <Users className="h-3.5 w-3.5" />
                      {pick(room.capacity, room.capacityBn)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelected(room)}
                      className="inline-flex items-center gap-1 text-[0.72rem] font-semibold text-ember transition-colors hover:text-ink"
                    >
                      {t.common.details}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {onSeeAll && (
        <div className="mt-8 flex justify-center">
          <MagneticButton variant="ghost" onClick={onSeeAll} icon={<ArrowUpRight className="h-4 w-4" />}>
            {t.common.seeAll}
          </MagneticButton>
        </div>
      )}

      <StayDrawer room={selected} onClose={() => setSelected(null)} onEnquire={openEnquiry} />
    </div>
  );
};
