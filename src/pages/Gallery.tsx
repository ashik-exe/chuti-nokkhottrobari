import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import { clsx } from 'clsx';
import { useLanguage } from '../context/LanguageContext.tsx';
import { galleryData, galleryCategories, type GalleryPhoto } from '../data/galleryImages.ts';
import { Picture } from '../components/ui/Picture.tsx';
import { SectionHead } from '../components/ui/SectionHead.tsx';

type Props = { onOpenLightbox: (index: number) => void };

const RATIO: Record<GalleryPhoto['aspect'], string> = {
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  square: 'aspect-square',
  panoramic: 'aspect-[16/9]',
};

export const Gallery: React.FC<Props> = ({ onOpenLightbox }) => {
  const { t, pick } = useLanguage();
  const [filter, setFilter] = useState('all');
  const reduce = useReducedMotion();

  const photos = useMemo(
    () => (filter === 'all' ? galleryData : galleryData.filter((p) => p.category === filter)),
    [filter],
  );

  const open = (photo: GalleryPhoto) => {
    const index = galleryData.findIndex((p) => p.id === photo.id);
    if (index >= 0) onOpenLightbox(index);
  };

  return (
    <div>
      <section className="border-b border-line bg-paper-2/40 pb-10 pt-32 md:pb-14 md:pt-40">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-8">
          <SectionHead
            eyebrow={t.nav.gallery}
            as="h1"
            title={
              <>
                {pick('The place, as it is', 'যেমন আছে, তেমনই')}
                <span className="italic text-ember">.</span>
              </>
            }
            lede={pick(
              'Every frame here comes from the resort’s own archive. No stock photography, no renders.',
              'এখানকার প্রতিটি ছবি রিসোর্টের নিজস্ব সংগ্রহ থেকে। কোনো স্টক ছবি নেই, কোনো রেন্ডার নেই।',
            )}
          />

          <div className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
            {galleryCategories.map((cat) => {
              const active = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFilter(cat.id)}
                  aria-pressed={active}
                  className={clsx(
                    'relative shrink-0 rounded-full border px-4 py-2 text-[0.76rem] font-semibold transition-colors duration-300',
                    active
                      ? 'border-ink text-paper'
                      : 'border-line text-ink-soft hover:border-ember/40 hover:text-ink',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-filter"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{pick(cat.nameEn, cat.nameBn)}</span>
                </button>
              );
            })}
            <span className="ml-auto hidden shrink-0 items-center font-mono text-[0.62rem] text-ink-faint sm:flex">
              {String(photos.length).padStart(2, '0')} frames
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1400px] px-5 py-10 md:px-8 md:py-14">
        <motion.div layout className="columns-2 gap-3 md:columns-3 lg:gap-4 [&>*]:mb-3 lg:[&>*]:mb-4">
          <AnimatePresence>
            {photos.map((photo, i) => (
              <motion.button
                key={photo.id}
                type="button"
                layout
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.45, delay: Math.min(i * 0.02, 0.2), ease: [0.22, 1, 0.36, 1] }}
                onClick={() => open(photo)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-xl text-left"
                aria-label={pick(photo.titleEn, photo.titleBn)}
              >
                <Picture
                  src={photo.src}
                  alt={pick(photo.titleEn, photo.titleBn)}
                  sizes="(min-width: 1024px) 440px, 50vw"
                  className={clsx('w-full', RATIO[photo.aspect])}
                  imgClassName="transition-transform duration-[900ms] ease-silk group-hover:scale-[1.05]"
                />

                <span className="absolute inset-0 bg-gradient-to-t from-[#070a14]/80 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95" />

                <span className="absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full border border-white/25 bg-black/25 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>

                <span className="absolute inset-x-0 bottom-0 p-3 md:p-3.5">
                  <span className="block text-[0.76rem] font-semibold leading-snug text-white">
                    {pick(photo.titleEn, photo.titleBn)}
                  </span>
                  <span className="mt-0.5 block max-h-0 overflow-hidden text-[0.66rem] leading-relaxed text-white/70 transition-all duration-500 group-hover:max-h-16">
                    {pick(photo.captionEn, photo.captionBn)}
                  </span>
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-8 text-center text-[0.68rem] text-ink-faint">
          {pick(
            'Two source files in the archive are 1900×200 banner strips and are not displayed.',
            'সংগ্রহে দুটি ফাইল ১৯০০×২০০ ব্যানার স্ট্রিপ, সেগুলো দেখানো হয়নি।',
          )}
        </p>
      </section>
    </div>
  );
};
