import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, BedDouble, Check, Clock, Maximize2, Users, X } from 'lucide-react';
import { clsx } from 'clsx';
import { useLanguage } from '../context/LanguageContext.tsx';
import { type RoomItem } from '../data/accommodations.ts';
import { residenceRates } from '../data/residenceRates.ts';
import { Picture } from './ui/Picture.tsx';
import { MagneticButton } from './ui/MagneticButton.tsx';

type Props = {
  room: RoomItem | null;
  onClose: () => void;
  onEnquire: (roomId: string) => void;
};

export const StayDrawer: React.FC<Props> = ({ room, onClose, onEnquire }) => {
  const { t, pick } = useLanguage();
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setActive(0);
    setExpanded(false);
  }, [room?.id]);

  useEffect(() => {
    if (!room) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [room, onClose]);

  const images = room ? [room.image, ...(room.additionalImages ?? [])].slice(0, 4) : [];
  const rate = room ? residenceRates[room.id] : undefined;

  return (
    <AnimatePresence>
      {room && (
        <motion.div
          className="fixed inset-0 z-[80]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={pick(room.nameEn, room.nameBn)}
        >
          <div
            className="absolute inset-0 bg-[#070a14]/55 backdrop-blur-[3px]"
            onClick={onClose}
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 240, damping: 30 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[560px] flex-col overflow-y-auto border-l border-line bg-paper shadow-2xl"
          >
            {/* Image stack */}
            <div className="relative">
              <Picture
                src={images[active]}
                alt={pick(room.nameEn, room.nameBn)}
                sizes="(min-width: 768px) 560px, 100vw"
                className="aspect-[4/3] w-full"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />

              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-black/35 text-white backdrop-blur-md transition-colors hover:bg-black/60"
                aria-label={t.common.close}
              >
                <X className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setExpanded(true)}
                className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-black/35 px-3 py-1.5 text-[0.68rem] font-semibold text-white backdrop-blur-md transition-colors hover:bg-black/60"
              >
                <Maximize2 className="h-3 w-3" />
                {t.stays.drawer.gallery}
              </button>

              <div className="absolute bottom-4 left-4 flex gap-1.5">
                {images.map((src, i) => (
                  <button
                    key={src + i}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Image ${i + 1}`}
                    className={clsx(
                      'h-1.5 rounded-full transition-all duration-300',
                      i === active ? 'w-6 bg-white' : 'w-1.5 bg-white/55 hover:bg-white/80',
                    )}
                  />
                ))}
              </div>
            </div>

            <div className="flex-1 px-6 pb-8 pt-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow mb-1.5">{pick(room.taglineEn, room.taglineBn)}</p>
                  <h2 className="display text-[1.7rem] leading-tight text-ink">
                    {pick(room.nameEn, room.nameBn)}
                  </h2>
                </div>
                {rate && (
                  <div className="shrink-0 rounded-2xl border border-line bg-paper-2 px-3.5 py-2 text-right">
                    <p className="font-display text-[1.15rem] leading-none text-ember">{pick(rate.price, rate.priceBn)}</p>
                    <p className="mt-1 text-[0.6rem] uppercase tracking-wider text-ink-faint">
                      {pick(rate.unit, rate.unitBn)}
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-4 text-[0.9rem] leading-relaxed text-ink-soft">
                {pick(room.descriptionEn, room.descriptionBn)}
              </p>

              {/* Fact strip */}
              <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
                {[
                  { icon: Users, label: t.common.guests, value: pick(room.capacity, room.capacityBn) },
                  { icon: BedDouble, label: t.common.bed, value: pick(room.bedConfig, room.bedConfigBn) },
                  { icon: Maximize2, label: t.common.size, value: pick(room.size, room.sizeBn) },
                  { icon: ArrowUpRight, label: t.common.view, value: pick(room.view, room.viewBn) },
                ].map((fact) => (
                  <div key={fact.label} className="bg-paper-2 p-3.5">
                    <dt className="flex items-center gap-1.5 text-[0.6rem] uppercase tracking-[0.14em] text-ink-faint">
                      <fact.icon className="h-3 w-3" />
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-[0.8rem] font-medium leading-snug text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6">
                <p className="eyebrow mb-3">{t.stays.drawer.included}</p>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {room.amenities.map((a) => (
                    <li key={a.en} className="flex items-start gap-2 text-[0.82rem] text-ink-soft">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-moss" strokeWidth={2.4} />
                      {pick(a.en, a.bn)}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-line px-4 py-3 text-[0.78rem] text-ink-soft">
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-ember" />
                  <span className="font-semibold text-ink">{t.stays.drawer.timing}</span>
                </span>
                <span>
                  {room.checkInOut.checkIn} → {room.checkInOut.checkOut}
                </span>
              </div>

              <p className="mt-5 rounded-2xl bg-gold/10 px-4 py-3 text-[0.76rem] leading-relaxed text-ink-soft">
                {pick(room.rateNoteEn, room.rateNoteBn)}
              </p>

              <MagneticButton
                size="lg"
                className="mt-6 w-full"
                onClick={() => onEnquire(room.id)}
                icon={<ArrowUpRight className="h-4 w-4" />}
              >
                {t.stays.drawer.cta}
              </MagneticButton>
            </div>
          </motion.div>

          {/* Full-bleed gallery overlay */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                className="absolute inset-0 z-10 flex flex-col bg-[#070a14]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="flex items-center justify-between px-5 py-4 text-[#f7edda]">
                  <span className="eyebrow !text-[#f3ca86]">{pick(room.nameEn, room.nameBn)}</span>
                  <button
                    type="button"
                    onClick={() => setExpanded(false)}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/20"
                    aria-label={t.common.close}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto px-5 pb-6">
                  <div className="grid gap-3">
                    {images.map((src, i) => (
                      <Picture
                        key={src + i}
                        src={src}
                        alt={`${pick(room.nameEn, room.nameBn)} ${i + 1}`}
                        sizes="(min-width: 768px) 540px, 100vw"
                        className="aspect-[4/3] w-full rounded-2xl"
                        priority={i === 0}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
