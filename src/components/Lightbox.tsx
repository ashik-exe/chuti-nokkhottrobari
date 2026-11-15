import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { galleryCategories, type GalleryPhoto } from '../data/galleryImages.ts';
import { Picture } from './ui/Picture.tsx';

type Props = {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export const Lightbox: React.FC<Props> = ({ photos, currentIndex, onClose, onNavigate }) => {
  const { pick } = useLanguage();
  const photo = currentIndex === null ? null : photos[currentIndex];

  useEffect(() => {
    if (currentIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + photos.length) % photos.length);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [currentIndex, photos.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          className="fixed inset-0 z-[95] flex flex-col bg-[#070a14]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={pick(photo.titleEn, photo.titleBn)}
        >
          <div className="flex items-center justify-between px-5 py-4 md:px-8">
            <div className="text-[#f7edda]">
              <p className="text-[0.6rem] uppercase tracking-[0.2em] text-[#f3ca86]/70">
                {(() => {
                  const cat = galleryCategories.find((c) => c.id === photo.category);
                  return cat ? pick(cat.nameEn, cat.nameBn) : '';
                })()}
              </p>
              <p className="mt-1 font-display text-[1.05rem]">{pick(photo.titleEn, photo.titleBn)}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[0.7rem] text-[#8f97b2]">
                {String((currentIndex ?? 0) + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-[#f7edda] transition-colors hover:border-white/40"
                aria-label={"Close"}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-3 pb-2 md:px-16">
            <button
              type="button"
              onClick={() => onNavigate((currentIndex! - 1 + photos.length) % photos.length)}
              className="absolute left-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-black/30 text-white backdrop-blur-md transition-colors hover:bg-white/15 md:left-6"
              aria-label="Previous image"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-full w-full max-w-5xl"
            >
              <Picture
                src={photo.src}
                alt={pick(photo.titleEn, photo.titleBn)}
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="max-h-[68vh] w-full rounded-xl"
                imgClassName="max-h-[68vh] object-contain"
                priority
                blurUp={false}
              />
            </motion.div>

            <button
              type="button"
              onClick={() => onNavigate((currentIndex! + 1) % photos.length)}
              className="absolute right-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-black/30 text-white backdrop-blur-md transition-colors hover:bg-white/15 md:right-6"
              aria-label="Next image"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="px-5 pb-6 pt-3 md:px-16">
            <p className="mx-auto max-w-3xl text-center text-[0.82rem] leading-relaxed text-[#b9bfd2]">
              {pick(photo.captionEn, photo.captionBn)}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
