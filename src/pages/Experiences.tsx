import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { experiencesData, type ExperienceItem } from '../data/experiences.ts';
import {
  CalendarCheck,
  Utensils,
  Info,
  Clock,
  Sparkles,
  Waves,
  Film,
  Compass,
  ArrowUpRight
} from 'lucide-react';

interface ExperiencesProps {
  onOpenEnquiry: (roomId?: string) => void;
}

export const Experiences: React.FC<ExperiencesProps> = ({ onOpenEnquiry }) => {
  const { language } = useLanguage();
  const [activeChapter, setActiveChapter] = useState<'all' | 'day-out' | 'night-stay' | 'recreation' | 'heritage'>('all');

  const filteredChapters = activeChapter === 'all'
    ? experiencesData
    : experiencesData.filter(e => {
        if (activeChapter === 'recreation') return e.category === 'recreation';
        if (activeChapter === 'heritage') return e.category === 'heritage';
        return e.category === activeChapter;
      });

  return (
    <div className="w-full pt-28 sm:pt-36 pb-28 bg-warm-ivory text-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Resort Experiences Masthead */}
        <div className="max-w-3xl mb-12 sm:mb-16 border-b border-charcoal/10 pb-8">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-pine-green block mb-2 font-medium">
            {language === 'bn' ? 'অবসর ও রিসোর্ট প্যাকেজ' : 'EXPERIENCES & RETREATS · CHUTI NOKKHOTTOBARI'}
          </span>
          <h1 className={`text-3xl sm:text-5xl font-editorial-display font-medium text-deep-forest leading-tight mb-4 ${
            language === 'bn' ? 'font-editorial-display' : ''
          }`}>
            {language === 'bn'
              ? 'নিসর্গের সান্নিধ্যে সারাদিনের আনন্দ ও শান্ত অবকাশ'
              : 'Curated Encounters in Nature, Cinema & Aquatic Stillness'}
          </h1>
          <p className="text-sm sm:text-base text-charcoal/80 font-light leading-relaxed measure-prose">
            {language === 'bn'
              ? 'নক্ষত্রবাড়ির প্রতিটি আয়োজন নাগরিক ক্লান্তি দূর করার জন্য নিবেদিত। পরিবার ও সহকর্মীদের নিয়ে সারাদিনের ডে-আউট, শান্ত লেকের বুকে রাত্রিযাপন, আমেরিকান হেওয়ার্ড সুইমিং পুলের নির্মল আনন্দ কিংবা তৌকীর আহমেদের শুটিং স্পটের ইতিহাস—সবকিছুই তুলে ধরা হয়েছে বাস্তব তথ্যের ভিত্তিতে।'
              : 'Every experience at Chuti Nokkhottobari is anchored in nature retreat living. Explore our full-day group outings with three-course dining, immersive couple night stays, technical Hayward pool hydrotherapy, and preserved architectural film sets.'}
          </p>
        </div>

        {/* Experience Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-16 border-b border-charcoal/15 pb-4 text-xs font-mono">
          {[
            { id: 'all', labelEn: 'All Experiences', labelBn: 'সকল আয়োজন' },
            { id: 'day-out', labelEn: 'Day Out Packages', labelBn: 'ডে-আউট প্যাকেজ' },
            { id: 'night-stay', labelEn: 'Night Stay Retreats', labelBn: 'রাত্রিযাপন প্যাকেজ' },
            { id: 'recreation', labelEn: 'Swimming & Recreation', labelBn: 'পুল ও খেলাধুলা' },
            { id: 'heritage', labelEn: 'Film Heritage & Sets', labelBn: 'শুটিং স্পট ও ঐতিহ্য' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveChapter(tab.id as any)}
              className={`px-4 py-2 transition-all uppercase tracking-wider text-[11px] ${
                activeChapter === tab.id
                  ? 'bg-deep-forest text-warm-ivory font-semibold'
                  : 'text-charcoal/70 hover:text-deep-forest hover:bg-sand/30'
              }`}
            >
              {language === 'bn' ? tab.labelBn : tab.labelEn}
            </button>
          ))}
        </div>

        {/* Varied Experience Sections */}
        <div className="space-y-24">
          {filteredChapters.map((exp: ExperienceItem, idx: number) => {
            const isAlt = idx % 2 === 1;

            return (
              <section
                key={exp.id}
                className="border-b border-charcoal/15 pb-20 last:border-b-0"
              >
                {/* Experience Category Indicator */}
                <div className="flex items-center justify-between text-xs font-mono text-soft-grey mb-6">
                  <span className="uppercase tracking-widest text-pine-green font-semibold">
                    {exp.category === 'day-out' && (language === 'bn' ? 'ডে-আউট প্যাকেজ · সকাল ৯:০০ - সন্ধ্যা ৬:০০' : 'DAY-OUT RETREAT · 9:00 AM – 6:00 PM')}
                    {exp.category === 'night-stay' && (language === 'bn' ? 'কাপল ও ফ্যামিলি রাত্রিযাপন · ২৪ ঘণ্টা' : 'COUPLE & FAMILY OVERNIGHT · 24-HR EXPERIENCE')}
                    {exp.category === 'recreation' && (language === 'bn' ? 'সুইমিং পুল ও ওয়াটার রিক্রিয়েশন' : 'HAYWARD HYDROTHERAPY & ACTIVITIES')}
                    {exp.category === 'heritage' && (language === 'bn' ? 'স্থাপত্য ও চলচ্চিত্র হেরিটেজ' : 'CINEMA HERITAGE & FILM LOCATIONS')}
                  </span>
                  <span className="hidden sm:inline text-charcoal/40 text-[11px]">
                    CHUTI NOKKHOTTOBARI RESORT
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
                  
                  {/* Left Column (or right when alternating) */}
                  <div className={`lg:col-span-6 space-y-6 ${isAlt ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div>
                      <h2 className={`text-2xl sm:text-3xl font-editorial-display font-medium text-deep-forest mb-2 ${
                        language === 'bn' ? 'font-editorial-display' : ''
                      }`}>
                        {language === 'bn' ? exp.titleBn : exp.titleEn}
                      </h2>
                      <p className="text-xs uppercase tracking-[0.16em] text-pine-green font-mono">
                        {language === 'bn' ? exp.subtitleBn : exp.subtitleEn}
                      </p>
                    </div>

                    <p className="text-sm text-charcoal/80 font-light leading-relaxed measure-prose">
                      {language === 'bn' ? exp.descriptionBn : exp.descriptionEn}
                    </p>

                    {/* Verified Package Highlights */}
                    <div className="bg-sand-light/50 border border-charcoal/15 p-5 space-y-3">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-deep-forest font-semibold block">
                        {language === 'bn' ? 'প্যাকেজ বৈশিষ্ট্য ও অন্তর্ভুক্তি' : 'VERIFIED INCLUSIONS & PRIVILEGES'}
                      </span>
                      <div className="space-y-2">
                        {exp.highlights.map((h, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-2.5 text-xs text-charcoal/80">
                            <span className="text-pine-green font-mono text-xs">✦</span>
                            <span className="leading-snug">{language === 'bn' ? h.bn : h.en}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Day-Out Menu Cards (Presented as an Editorial Menu Card) */}
                    {exp.menuTiers && (
                      <div className="pt-2 space-y-4">
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-deep-forest font-semibold">
                          <Utensils className="w-3.5 h-3.5 text-pine-green" />
                          <span>{language === 'bn' ? 'তিনটি নির্দিষ্ট মেনু বিকল্প' : 'Three Curated Menu Selections'}</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {exp.menuTiers.map((menu, mIdx) => (
                            <div key={mIdx} className="bg-warm-ivory border border-charcoal/15 p-3.5 flex flex-col justify-between">
                              <div>
                                <h4 className="text-xs font-bold text-deep-forest mb-1 font-mono">
                                  {language === 'bn' ? menu.nameBn : menu.nameEn}
                                </h4>
                                <span className="inline-block text-[11px] font-mono text-pine-green bg-sand/30 px-2 py-0.5 mb-2.5">
                                  {language === 'bn' ? menu.priceBn : menu.priceEn}
                                </span>
                                <ul className="text-[11px] text-charcoal/75 space-y-1.5 leading-relaxed font-light">
                                  {(language === 'bn' ? menu.itemsBn : menu.itemsEn).map((item, iIdx) => (
                                    <li key={iIdx} className="border-t border-charcoal/5 pt-1">
                                      {item}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Policy Disclaimer */}
                    {exp.policyNoteEn && (
                      <div className="p-3 bg-sand/20 border border-charcoal/10 text-[11px] text-charcoal/70 flex items-start gap-2 font-mono">
                        <Info className="w-3.5 h-3.5 text-muted-gold shrink-0 mt-0.5" />
                        <span>{language === 'bn' ? exp.policyNoteBn : exp.policyNoteEn}</span>
                      </div>
                    )}

                    {/* Action */}
                    <div className="pt-2 flex items-center gap-4">
                      <button
                        onClick={() => onOpenEnquiry()}
                        className="px-6 py-3 bg-deep-forest hover:bg-pine-green text-warm-ivory text-xs font-semibold uppercase tracking-[0.16em] transition-colors flex items-center gap-2"
                      >
                        <CalendarCheck className="w-3.5 h-3.5 text-sand" />
                        <span>{language === 'bn' ? 'প্যাকেজের জন্য যোগাযোগ' : 'Request Package Quote'}</span>
                      </button>

                      <a
                        href="tel:+8801772224281"
                        className="text-xs font-mono text-charcoal/70 hover:text-deep-forest"
                      >
                        Desk: 01772224281
                      </a>
                    </div>
                  </div>

                  {/* Right Column: Photography Frame */}
                  <div className={`lg:col-span-6 ${isAlt ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="bg-sand/30 p-2 sm:p-3 border border-charcoal/15 shadow-sm">
                      <div className="aspect-[16/10] overflow-hidden bg-sand/20">
                        <img
                          src={exp.image}
                          alt={language === 'bn' ? exp.titleBn : exp.titleEn}
                          className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-700"
                          loading="lazy"
                        />
                      </div>
                      <div className="pt-2 px-1 text-[11px] font-mono text-soft-grey flex justify-between">
                        <span>{language === 'bn' ? exp.titleBn : exp.titleEn}</span>
                        <span className="text-pine-green font-medium">Chuti Nokkhottobari Resort</span>
                      </div>
                    </div>
                  </div>

                </div>
              </section>
            );
          })}
        </div>

      </div>
    </div>
  );
};
