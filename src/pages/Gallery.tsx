import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { galleryData, galleryCategories, type GalleryPhoto } from '../data/galleryImages.ts';
import { Maximize2, ShieldCheck, ArrowRight } from 'lucide-react';

interface GalleryProps {
  onOpenLightbox: (index: number) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ onOpenLightbox }) => {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredPhotos = selectedCategory === 'all'
    ? galleryData
    : galleryData.filter(p => p.category === selectedCategory);

  return (
    <div className="w-full pt-28 sm:pt-36 pb-28 bg-warm-ivory text-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Gallery Header */}
        <div className="max-w-3xl mb-12 sm:mb-16 border-b border-charcoal/10 pb-8">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-pine-green block mb-2 font-medium">
            {language === 'bn' ? 'আলোকচিত্র সংগ্রহ · যাচাইকৃত ফটোগ্রাফি' : 'VISUAL ARCHIVE · AUTHENTIC RESORT PHOTOGRAPHY'}
          </span>
          <h1 className={`text-3xl sm:text-5xl font-editorial-display font-medium text-deep-forest leading-tight mb-4 ${
            language === 'bn' ? 'font-editorial-display' : ''
          }`}>
            {language === 'bn'
              ? 'নক্ষত্রবাড়ির নিসর্গ, কাঠের স্থাপত্য ও স্নিগ্ধ জলের প্রতিচ্ছবি'
              : 'The Natural & Architectural Gallery'}
          </h1>
          <p className="text-sm sm:text-base text-charcoal/80 font-light leading-relaxed measure-prose">
            {language === 'bn'
              ? 'এখানে প্রদর্শিত প্রতিটি ছবি ছুটি নক্ষত্রবাড়ি রিসোর্টের সরাসরি অফিশিয়াল রেকর্ড থেকে যাচাইকৃত। কোনো কৃত্রিম স্টক ছবি বা এআই-জেনারেটেড ইমেজ ব্যবহার করা হয়নি।'
              : 'A curated visual archive capturing the morning mist on the lake, handcrafted wooden stilt cottages, and the deep forest canopy of Gazipur. All photographs are documented from verified property records.'}
          </p>
        </div>

        {/* Category Filter Selector */}
        <div className="flex flex-wrap items-center gap-2 mb-14 border-b border-charcoal/15 pb-4 text-xs font-mono">
          {galleryCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 transition-all uppercase tracking-wider text-[11px] ${
                selectedCategory === cat.id
                  ? 'bg-deep-forest text-warm-ivory font-semibold'
                  : 'text-charcoal/70 hover:text-deep-forest hover:bg-sand/30'
              }`}
            >
              {language === 'bn' ? cat.nameBn : cat.nameEn}
            </button>
          ))}
        </div>

        {/* Balanced Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
          {filteredPhotos.map((photo: GalleryPhoto, idx: number) => {
            const globalIndex = galleryData.findIndex(p => p.id === photo.id);

            return (
              <div
                key={photo.id}
                onClick={() => onOpenLightbox(globalIndex)}
                className="group cursor-pointer bg-sand/30 p-2 sm:p-3 border border-charcoal/15 transition-all duration-300 hover:border-deep-forest hover:shadow-md flex flex-col justify-between"
              >
                <div className="relative aspect-[16/11] overflow-hidden bg-sand/20">
                  <img
                    src={photo.src}
                    alt={language === 'bn' ? photo.titleBn : photo.titleEn}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-black/65 backdrop-blur-sm text-warm-ivory text-[10px] font-mono px-2 py-0.5 uppercase tracking-widest">
                    {photo.category}
                  </div>
                </div>

                <div className="pt-3 px-1 flex flex-col justify-between flex-1">
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <h3 className={`text-base font-editorial-display font-medium text-deep-forest group-hover:text-pine-green transition-colors ${
                      language === 'bn' ? 'font-editorial-display text-base' : ''
                    }`}>
                      {language === 'bn' ? photo.titleBn : photo.titleEn}
                    </h3>
                    <span className="font-mono text-[10px] text-muted-gold shrink-0">
                      #{idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                    </span>
                  </div>

                  <p className="text-xs text-charcoal/75 font-light leading-relaxed mb-3 line-clamp-2">
                    {language === 'bn' ? photo.captionBn : photo.captionEn}
                  </p>

                  <div className="pt-2 border-t border-charcoal/10 flex items-center justify-between text-[10px] font-mono text-soft-grey mt-auto">
                    <span className="inline-flex items-center gap-1 text-pine-green">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Verified Record</span>
                    </span>
                    <span className="group-hover:text-deep-forest transition-colors flex items-center gap-0.5 font-medium">
                      {language === 'bn' ? 'বড় করে দেখুন ↗' : 'Expand View ↗'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
