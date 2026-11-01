import React, { useEffect, useCallback } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { type GalleryPhoto } from '../data/galleryImages.ts';
import { X, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';

interface LightboxProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  photos,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  const { language } = useLanguage();

  const handlePrev = useCallback(() => {
    if (currentIndex !== null) {
      const prev = currentIndex === 0 ? photos.length - 1 : currentIndex - 1;
      onNavigate(prev);
    }
  }, [currentIndex, photos.length, onNavigate]);

  const handleNext = useCallback(() => {
    if (currentIndex !== null) {
      const next = currentIndex === photos.length - 1 ? 0 : currentIndex + 1;
      onNavigate(next);
    }
  }, [currentIndex, photos.length, onNavigate]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (currentIndex === null) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, onClose, handlePrev, handleNext]);

  if (currentIndex === null || !photos[currentIndex]) return null;

  const currentPhoto = photos[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0e120f]/98 flex flex-col justify-between p-4 sm:p-8 backdrop-blur-md select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Resort Photography Gallery Lightbox"
    >
      {/* Top Gallery Bar */}
      <div className="flex items-center justify-between text-warm-ivory text-xs font-mono py-2 border-b border-white/10">
        <div className="flex items-center gap-3">
          <span className="text-sand font-bold tracking-widest">
            PHOTO {currentIndex + 1 < 10 ? `0${currentIndex + 1}` : currentIndex + 1} / {photos.length < 10 ? `0${photos.length}` : photos.length}
          </span>
          <span className="hidden sm:inline-block text-white/20">|</span>
          <span className="hidden sm:inline-block text-sand/60 uppercase tracking-[0.2em]">
            CATEGORY: {currentPhoto.category}
          </span>
        </div>

        <button
          onClick={onClose}
          aria-label="Close Lightbox (Esc)"
          className="p-1.5 text-sand/80 hover:text-warm-ivory transition-colors font-mono uppercase tracking-wider text-xs flex items-center gap-1.5"
        >
          <span>CLOSE [ESC]</span>
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
        {/* Prev Arrow */}
        <button
          onClick={handlePrev}
          aria-label="Previous plate (Left arrow)"
          className="absolute left-2 sm:left-6 z-10 p-3 bg-black/60 hover:bg-black/90 text-warm-ivory border border-white/15 transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Plate Frame */}
        <div className="max-w-5xl max-h-[74vh] w-full flex items-center justify-center p-2">
          <img
            src={currentPhoto.src}
            alt={language === 'bn' ? currentPhoto.titleBn : currentPhoto.titleEn}
            className="max-h-[70vh] max-w-full object-contain border border-white/10 shadow-2xl"
          />
        </div>

        {/* Next Arrow */}
        <button
          onClick={handleNext}
          aria-label="Next plate (Right arrow)"
          className="absolute right-2 sm:right-6 z-10 p-3 bg-black/60 hover:bg-black/90 text-warm-ivory border border-white/15 transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Editorial Caption Dossier */}
      <div className="bg-[#181d19] border border-white/10 p-4 sm:p-5 max-w-3xl mx-auto w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-warm-ivory">
        <div>
          <h4 className={`text-base sm:text-lg font-editorial-display font-medium text-warm-ivory ${
            language === 'bn' ? 'font-editorial-display' : ''
          }`}>
            {language === 'bn' ? currentPhoto.titleBn : currentPhoto.titleEn}
          </h4>
          <p className="text-xs text-sand/80 mt-1 font-light leading-relaxed">
            {language === 'bn' ? currentPhoto.captionBn : currentPhoto.captionEn}
          </p>
        </div>

        <div className="shrink-0 text-left sm:text-right font-mono text-[11px] text-muted-gold">
          <span className="inline-flex items-center gap-1.5 bg-black/40 px-2.5 py-1 border border-white/10">
            <ShieldCheck className="w-3.5 h-3.5 text-pine-green" />
            <span>Verified Property Record</span>
          </span>
        </div>
      </div>

    </div>
  );
};
