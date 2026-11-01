import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import {
  accommodationsData,
  accommodationCategories,
  type RoomItem
} from '../data/accommodations.ts';
import {
  Users,
  Bed,
  Maximize2,
  Eye,
  Check,
  CalendarCheck,
  Clock,
  Info,
  ShieldCheck,
  Image as ImageIcon
} from 'lucide-react';

interface StayProps {
  onOpenEnquiry: (roomId?: string) => void;
  onOpenLightboxWithImage: (src: string, titleEn: string, titleBn: string) => void;
}

export const Stay: React.FC<StayProps> = ({ onOpenEnquiry, onOpenLightboxWithImage }) => {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredRooms = selectedCategory === 'all'
    ? accommodationsData
    : accommodationsData.filter(r => r.category === selectedCategory);

  return (
    <div className="w-full pt-28 sm:pt-36 pb-24 bg-warm-ivory text-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <span className="text-xs font-semibold tracking-widest uppercase text-pine-green block mb-2">
            {language === 'bn' ? 'আবাসন ও জলকুটির সংগ্রহ' : 'ACCOMMODATIONS & RESIDENCES'}
          </span>
          <h1 className={`text-3xl sm:text-5xl font-display font-medium text-deep-forest leading-tight mb-4 ${
            language === 'bn' ? 'font-bengali-display' : ''
          }`}>
            {language === 'bn'
              ? 'লেকের স্নিগ্ধ জল আর শালবনের বুকে নিভৃত ঠিকানা'
              : 'Sanctuaries Crafted in Timber, Stone & Natural Light'}
          </h1>
          <p className="text-sm sm:text-base text-charcoal/80 font-light leading-relaxed">
            {language === 'bn'
              ? 'লেকের শান্ত জলের ওপর কাঠের ঐতিহ্যবাহী জলকুটির, আধুনিক হোটেল কমপ্লেক্সের সাজানো কক্ষ কিংবা পরিবারের জন্য সম্পূর্ণ নিরিবিলি ফ্যামিলি বাংলো—আপনার পছন্দের আবাসন বেছে নিন।'
              : 'Choose between our hallmark timber water bungalows suspended directly over the resort lagoon, or modern comfort inside the hotel complex and secluded private family bungalows.'}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-12 border-b border-sand/40 pb-4">
          {accommodationCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider transition-all ${
                selectedCategory === cat.id
                  ? 'bg-deep-forest text-warm-ivory shadow-sm'
                  : 'bg-sand/20 text-charcoal/80 hover:bg-sand/40 border border-sand/40'
              }`}
            >
              {language === 'bn' ? cat.nameBn : cat.nameEn}
            </button>
          ))}
        </div>

        {/* Detailed Room Presentations */}
        <div className="space-y-16 sm:space-y-20">
          {filteredRooms.map((room: RoomItem, index: number) => {
            const isReversed = index % 2 === 1;

            return (
              <article
                key={room.id}
                className="bg-sand-light/30 border border-sand/60 rounded-sm overflow-hidden shadow-sm hover:border-muted-gold/60 transition-all duration-300"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-0 ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
                  
                  {/* Image Column */}
                  <div className={`lg:col-span-6 relative bg-sand/20 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="relative aspect-[16/10] lg:h-full w-full overflow-hidden group">
                      <img
                        src={room.image}
                        alt={language === 'bn' ? room.nameBn : room.nameEn}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      
                      {/* Enlarge Plate Button */}
                      <button
                        onClick={() => onOpenLightboxWithImage(room.image, room.nameEn, room.nameBn)}
                        className="absolute bottom-3 right-3 bg-black/60 hover:bg-black/80 text-warm-ivory text-xs px-3 py-1.5 rounded-sm flex items-center gap-1.5 backdrop-blur-sm transition-colors"
                        aria-label="View room photograph full screen"
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>{language === 'en' ? 'Enlarge Photo' : 'বড় করে দেখুন'}</span>
                      </button>

                      {/* Category Badge */}
                      <div className="absolute top-4 left-4 bg-deep-forest/90 backdrop-blur-sm text-sand text-xs px-3 py-1 rounded-sm uppercase tracking-wider font-semibold">
                        {room.category === 'water-bungalow' && (language === 'bn' ? 'জলকুটির' : 'Water Bungalow')}
                        {room.category === 'hotel-complex' && (language === 'bn' ? 'হোটেল কমপ্লেক্স' : 'Hotel Complex')}
                        {room.category === 'family-bungalow' && (language === 'bn' ? 'ফ্যামিলি বাংলো' : 'Family Sanctuary')}
                        {room.category === 'conference-center' && (language === 'bn' ? 'কনফারেন্স সেন্টার' : 'Conference Center')}
                      </div>
                    </div>
                  </div>

                  {/* Room Details & Specifications Column */}
                  <div className={`lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div>
                      <h2 className={`text-2xl sm:text-3xl font-display font-medium text-deep-forest mb-2 ${
                        language === 'bn' ? 'font-bengali-display' : ''
                      }`}>
                        {language === 'bn' ? room.nameBn : room.nameEn}
                      </h2>

                      <p className="text-xs uppercase tracking-wider text-pine-green font-medium mb-4">
                        {language === 'bn' ? room.taglineBn : room.taglineEn}
                      </p>

                      <p className="text-sm text-charcoal/80 leading-relaxed font-light mb-6">
                        {language === 'bn' ? room.descriptionBn : room.descriptionEn}
                      </p>

                      {/* 4 Core Metric Badges */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3.5 border-y border-sand/40 mb-6 bg-warm-ivory/80 rounded-sm p-3">
                        <div>
                          <span className="text-[11px] text-soft-grey flex items-center gap-1 mb-0.5">
                            <Users className="w-3 h-3 text-pine-green" />
                            <span>{language === 'en' ? 'Capacity' : 'ধারণক্ষমতা'}</span>
                          </span>
                          <span className="text-xs font-semibold text-deep-forest block">
                            {language === 'bn' ? room.capacityBn : room.capacity}
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] text-soft-grey flex items-center gap-1 mb-0.5">
                            <Bed className="w-3 h-3 text-pine-green" />
                            <span>{language === 'en' ? 'Beds' : 'বেড বিন্যাস'}</span>
                          </span>
                          <span className="text-xs font-semibold text-deep-forest block">
                            {language === 'bn' ? room.bedConfigBn : room.bedConfig}
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] text-soft-grey flex items-center gap-1 mb-0.5">
                            <Maximize2 className="w-3 h-3 text-pine-green" />
                            <span>{language === 'en' ? 'Area' : 'আয়তন'}</span>
                          </span>
                          <span className="text-xs font-semibold text-deep-forest block">
                            {language === 'bn' ? room.sizeBn : room.size}
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] text-soft-grey flex items-center gap-1 mb-0.5">
                            <Eye className="w-3 h-3 text-pine-green" />
                            <span>{language === 'en' ? 'View' : 'ভিউ'}</span>
                          </span>
                          <span className="text-xs font-semibold text-deep-forest block">
                            {language === 'bn' ? room.viewBn : room.view}
                          </span>
                        </div>
                      </div>

                      {/* Verified Inclusions */}
                      <div className="mb-6">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal/90 mb-2.5">
                          {language === 'en' ? 'Verified Facilities & Inclusions' : 'যাচাইকৃত সুযোগ-সুবিধা'}
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-charcoal/80">
                          {room.amenities.map((amenity, aIdx) => (
                            <div key={aIdx} className="flex items-center gap-2">
                              <Check className="w-3.5 h-3.5 text-pine-green shrink-0" />
                              <span>{language === 'bn' ? amenity.bn : amenity.en}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Check-in / Check-out */}
                      <div className="flex items-center gap-2 text-xs text-charcoal/70 mb-4 bg-sand/30 px-3 py-1.5 rounded">
                        <Clock className="w-3.5 h-3.5 text-pine-green shrink-0" />
                        <span>
                          <strong>{language === 'en' ? 'Schedule:' : 'সময়সূচি:'}</strong> Check-in {room.checkInOut.checkIn} · Check-out {room.checkInOut.checkOut}
                        </span>
                      </div>

                      {/* Rate Caveat Note */}
                      <div className="flex items-start gap-2 text-[11px] text-charcoal/70 p-3 bg-warm-ivory border border-sand/40 rounded">
                        <Info className="w-3.5 h-3.5 text-muted-gold shrink-0 mt-0.5" />
                        <span>{language === 'bn' ? room.rateNoteBn : room.rateNoteEn}</span>
                      </div>
                    </div>

                    {/* Enquiry CTA */}
                    <div className="pt-6 mt-6 border-t border-sand/30 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                      <div className="text-xs text-soft-grey">
                        <ShieldCheck className="w-3.5 h-3.5 inline mr-1 text-muted-gold" />
                        <span>{language === 'en' ? 'Direct reservation desk response' : 'সরাসরি ফ্রন্ট ডেস্ক রেসপন্স'}</span>
                      </div>

                      <button
                        onClick={() => onOpenEnquiry(room.id)}
                        className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-sm bg-deep-forest hover:bg-pine-green text-warm-ivory text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
                      >
                        <CalendarCheck className="w-3.5 h-3.5" />
                        <span>{language === 'en' ? 'Enquire for this Residence' : 'এই রুমের জন্য অনুসন্ধান'}</span>
                      </button>
                    </div>

                  </div>

                </div>
              </article>
            );
          })}
        </div>

      </div>
    </div>
  );
};
