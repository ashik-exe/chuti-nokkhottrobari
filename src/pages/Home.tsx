import React from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { accommodationsData } from '../data/accommodations.ts';
import { galleryData } from '../data/galleryImages.ts';
import {
  CalendarCheck,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Waves,
  Trees,
  UtensilsCrossed,
  Film,
  MapPin,
  Phone,
  Mail,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
  onOpenEnquiry: (roomId?: string) => void;
  onOpenLightbox: (index: number) => void;
}

export const Home: React.FC<HomeProps> = ({
  onNavigate,
  onOpenEnquiry,
  onOpenLightbox,
}) => {
  const { language, t } = useLanguage();

  // 3 Signature accommodations to highlight
  const featuredRooms = accommodationsData.filter(
    (r) => r.id === 'deluxe-cottage' || r.id === 'couple-regular-hotel' || r.id === 'family-suite'
  );

  // 6 preview gallery photos
  const previewGallery = galleryData.slice(0, 6);

  return (
    <div className="w-full bg-warm-ivory text-charcoal">
      
      {/* ========================================================
          1. RESTORED CINEMATIC HOMEPAGE HERO SECTION
         ======================================================== */}
      <section className="relative min-h-[90vh] sm:min-h-screen flex items-end pb-16 sm:pb-24 pt-32 overflow-hidden bg-charcoal">
        {/* Authentic High-Resolution Photography Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/resort/hero-water-cottages-opt.jpg"
            alt="Chuti Nokkhottobari Resort Water Cottages over Lake"
            fetchPriority="high"
            className="w-full h-full object-cover object-center filter brightness-[0.75] contrast-[1.05]"
          />
          {/* Architectural gradient overlays ensuring crisp readability without washing out nature */}
          <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/95 via-deep-forest/40 to-black/40" />
        </div>

        {/* Hero Content Grid */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            
            {/* Eyebrow / Kicker */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-sand/15 backdrop-blur-sm border border-sand/30 text-sand text-xs uppercase tracking-widest mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-muted-gold" />
              <span>
                {language === 'bn'
                  ? 'শালবনের নিভৃত নিসর্গ নিবাস · রাজেন্দ্রপুর, গাজীপুর'
                  : 'LAKESIDE NATURE SANCTUARY · RAJENDRAPUR, GAZIPUR'}
              </span>
            </div>

            {/* Master Editorial Headline */}
            <h1 className={`text-3xl sm:text-5xl lg:text-6xl text-warm-ivory font-display font-medium leading-[1.12] mb-5 tracking-tight text-balance ${
              language === 'bn' ? 'font-bengali-display' : ''
            }`}>
              {language === 'bn'
                ? 'শহুরে ক্লান্তি ভুলে প্রকৃতির নিবিড় কোলে ফিরে আসুন নিজের কাছে।'
                : 'Escape the Ordinary. Find Your Quiet in Nature.'}
            </h1>

            {/* Supporting Description */}
            <p className="text-base sm:text-lg text-sand/90 font-light leading-relaxed mb-8 max-w-2xl text-balance">
              {language === 'bn'
                ? 'স্থপতি তৌকীর আহমেদ ও শিল্পী বিপাশা হায়াতের ভাবনায় নির্মিত এক আত্মমগ্ন নিসর্গ নিবাস। শালবনের ছায়ায় শান্ত লেকের পানির ওপর সম্পূর্ণ কাঠের ঐতিহ্যবাহী জলকুটিরে প্রকৃতির স্নিগ্ধ অবসর।'
                : 'An introvert nature retreat conceived by architect Tauquir Ahmed and artist Bipasha Hayat. Handcrafted timber bungalows hover over tranquil village waters, shaded by the Gazipur sal forest canopy.'}
            </p>

            {/* Primary & Secondary Action CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={() => onOpenEnquiry()}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-sm bg-muted-gold hover:bg-muted-gold-dark text-deep-forest text-xs font-semibold uppercase tracking-wider transition-all shadow-md focus-ring"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>{language === 'bn' ? 'বুকিং প্রাপ্যতা অনুসন্ধান' : 'Enquire Availability'}</span>
              </button>

              <button
                onClick={() => onNavigate('stay')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-warm-ivory/10 hover:bg-warm-ivory/20 text-warm-ivory border border-sand/30 text-xs font-medium uppercase tracking-wider transition-all backdrop-blur-sm focus-ring"
              >
                <span>{language === 'bn' ? 'আবাসন ও জলকুটির দেখুন' : 'Explore Residences'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Verified Photography Notice */}
            <div className="mt-8 pt-5 border-t border-sand/20 flex items-center gap-2 text-xs text-sand/75">
              <ShieldCheck className="w-4 h-4 text-muted-gold shrink-0" />
              <span>
                {language === 'bn'
                  ? 'রিসোর্টের যাচাইকৃত আসল আলোকচিত্র · চিনাশুকহানিয়া, গাজীপুর'
                  : 'Authentic Property Photography · Chinashukhania Village, Gazipur'}
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          2. THE ARCHITECTURAL THESIS & FOUNDERS ESSAY
         ======================================================== */}
      <section className="py-20 sm:py-28 border-b border-sand/40 bg-warm-ivory text-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left 7 Columns: Story, Pull-Quote & Pillars */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-semibold tracking-widest uppercase text-pine-green block">
                {language === 'bn' ? 'স্থাপত্যিক ভাবনা ও ইতিহাস' : 'THE ARCHITECTURAL THESIS'}
              </span>

              <h2 className={`text-2xl sm:text-4xl text-deep-forest font-display font-medium leading-tight ${
                language === 'bn' ? 'font-bengali-display' : ''
              }`}>
                {language === 'bn'
                  ? 'শহুরে কোলাহল থেকে দূরে এক আত্মমগ্ন সবুজ ঠিকানা'
                  : 'An Introvert Sanctuary Far From The City’s Gray Enclosure'}
              </h2>

              <blockquote className="border-l-2 border-muted-gold pl-5 py-1.5 my-4 italic text-base sm:text-lg text-charcoal/85 leading-relaxed font-serif">
                {language === 'bn'
                  ? '“নক্ষত্রবাড়ি আমাদের একটি আত্মমগ্ন ভাবনা—যেখানে পরিবারের প্রতিটি মানুষ প্রকৃতির সান্নিধ্যে খুঁজে পাবে অনাবিল শান্তি ও নির্মল আনন্দ। এটি কাঠ আর জলের মায়ায় বোনা আমাদের এক স্বপ্নপ্রকল্প।”'
                  : '“Nokkhottrobari is an introvert concept designed to offer people a true haven of natural peace and leisurely joy for every member of the family — our dream realized in timber and water.”'}
                <cite className="block not-italic text-xs font-sans text-soft-grey font-medium uppercase tracking-wider mt-3">
                  — Tauquir Ahmed & Bipasha Hayat · <span className="text-charcoal/60">Architect & Artist Founders</span>
                </cite>
              </blockquote>

              <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed font-light">
                {language === 'bn'
                  ? 'গাজীপুরের রাজেন্দ্রপুর সংলগ্ন নিবিড় সবুজ গ্রাম চিনাশুকহানিয়ায় গড়ে উঠেছে নক্ষত্রবাড়ি। শহুরে কংক্রিটের একঘেয়েমি ছেড়ে এখানে প্রবেশ করলেই চোখে পড়ে শালবনের সবুজের ছায়া, শান্ত লেক আর জলের ওপর তৈরি কাঠের নান্দনিক কটেজ।'
                  : 'Hidden within the lush green village of Chinashukhania near Rajendrapur, Nokkhottrobari was envisioned as an antidote to urban confinement. Here, high-density concrete gives way to indigenous sal forest canopies, natural lakes, and timber walkways built on stilts so the wetlands breathe freely underneath.'}
              </p>

              {/* 4 Core Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-sand/40">
                <div className="p-4 bg-sand/20 border border-sand/40 rounded-sm">
                  <h4 className="text-sm font-semibold text-deep-forest flex items-center gap-2 mb-1">
                    <Waves className="w-4 h-4 text-pine-green" />
                    <span>{language === 'bn' ? 'জলের ওপর কাঠের কুটির' : 'Overwater Timber Living'}</span>
                  </h4>
                  <p className="text-xs text-charcoal/70 leading-normal">
                    {language === 'bn'
                      ? 'লেকের শান্ত পানির ওপর সম্পূর্ণ কাঠের স্তম্ভে তৈরি ঐতিহ্যবাহী জলকুটির।'
                      : 'Handcrafted timber bungalows built on piles directly over the resort lagoon.'}
                  </p>
                </div>

                <div className="p-4 bg-sand/20 border border-sand/40 rounded-sm">
                  <h4 className="text-sm font-semibold text-deep-forest flex items-center gap-2 mb-1">
                    <Trees className="w-4 h-4 text-pine-green" />
                    <span>{language === 'bn' ? 'আমেরিকান হেওয়ার্ড পুল' : 'Hayward Aquatic Hygiene'}</span>
                  </h4>
                  <p className="text-xs text-charcoal/70 leading-normal">
                    {language === 'bn'
                      ? 'আমেরিকান হেওয়ার্ড ফিল্টারযুক্ত স্ফটিক স্বচ্ছ সুইমিং পুল ও জাকুজি।'
                      : 'Hayward (USA) commercial pumps, decorative fountains, and jacuzzi corner.'}
                  </p>
                </div>

                <div className="p-4 bg-sand/20 border border-sand/40 rounded-sm">
                  <h4 className="text-sm font-semibold text-deep-forest flex items-center gap-2 mb-1">
                    <Film className="w-4 h-4 text-pine-green" />
                    <span>{language === 'bn' ? 'চলচ্চিত্র শুটিং স্পট ঐতিহ্য' : 'Cinema & Screen Heritage'}</span>
                  </h4>
                  <p className="text-xs text-charcoal/70 leading-normal">
                    {language === 'bn'
                      ? 'তৌকীর আহমেদ নির্মিত ঐতিহাসিক যুগের সেট, লাইব্রেরি ও সিনেমা প্রদর্শনীর ব্যবস্থা।'
                      : 'Preserved period film sets, cultural library, and private screening theater.'}
                  </p>
                </div>

                <div className="p-4 bg-sand/20 border border-sand/40 rounded-sm">
                  <h4 className="text-sm font-semibold text-deep-forest flex items-center gap-2 mb-1">
                    <UtensilsCrossed className="w-4 h-4 text-pine-green" />
                    <span>{language === 'bn' ? 'খাঁটি বাংলা ভোজের আতিথেয়তা' : 'Authentic Slow Dining'}</span>
                  </h4>
                  <p className="text-xs text-charcoal/70 leading-normal">
                    {language === 'bn'
                      ? 'দেশীয় মাছ, নানা পদের ভর্তা ও তাজা শাকসবজির তৃপ্তিদায়ক খাবারের আয়োজন।'
                      : 'Fresh local river fish, seasonal bhortas, and authentic slow-cooked dining.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Authentic Photographs */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative rounded-sm overflow-hidden border border-sand/60 shadow-sm bg-warm-ivory p-2">
                <div className="aspect-[16/10] overflow-hidden bg-white/60">
                  <img
                    src="/images/resort/founders-family-portrait.png"
                    alt="Founders Tauquir Ahmed and Bipasha Hayat with their children at Nokkhottrobari Resort"
                    className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="pt-2 px-1 text-xs text-charcoal/80 flex justify-between items-center">
                  <span className="font-semibold text-deep-forest font-mono text-[11px]">
                    {language === 'bn' ? 'তৌকীর আহমেদ, বিপাশা হায়াত ও পরিবার' : 'Tauquir Ahmed & Bipasha Hayat with Family'}
                  </span>
                  <span className="text-soft-grey text-[10px] font-mono uppercase tracking-wider">
                    {language === 'bn' ? 'প্রতিষ্ঠাতা আর্কাইভ' : 'Founders Archive'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="overflow-hidden rounded-sm border border-sand/50 aspect-[4/3]">
                  <img
                    src="/images/resort/lake-walkway-cottages.jpg"
                    alt="Lakeside walkway cottages"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden rounded-sm border border-sand/50 aspect-[4/3]">
                  <img
                    src="/images/resort/facility-swimming-pool.jpg"
                    alt="Hayward swimming pool"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          3. SIGNATURE ACCOMMODATIONS PREVIEW
         ======================================================== */}
      <section className="py-20 sm:py-28 bg-sand-light/40 border-b border-sand/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 border-b border-sand/40 pb-6">
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase text-pine-green block mb-1">
                {language === 'bn' ? 'আবাসন ও জলকুটির' : 'THE LIVING CATALOGUE'}
              </span>
              <h2 className={`text-2xl sm:text-4xl text-deep-forest font-display font-medium ${
                language === 'bn' ? 'font-bengali-display' : ''
              }`}>
                {language === 'bn' ? 'আমাদের বিশিষ্ট আবাসনসমূহ' : 'Featured Residences'}
              </h2>
            </div>
            <button
              onClick={() => onNavigate('stay')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-pine-green hover:text-deep-forest transition-colors"
            >
              <span>{language === 'bn' ? 'সকল আবাসন তালিকা' : 'View Complete Catalogue'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 3 Structured Room Showcase Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredRooms.map((room) => (
              <div
                key={room.id}
                className="bg-warm-ivory border border-sand/60 rounded-sm overflow-hidden flex flex-col justify-between hover:border-muted-gold/70 transition-all duration-300 shadow-sm"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-sand/20">
                    <img
                      src={room.image}
                      alt={language === 'bn' ? room.nameBn : room.nameEn}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-deep-forest/90 text-sand text-[10px] px-2.5 py-1 rounded-sm uppercase tracking-wider font-semibold">
                      {room.category === 'water-bungalow'
                        ? (language === 'bn' ? 'জলকুটির' : 'Water Bungalow')
                        : (language === 'bn' ? 'হোটেল কমপ্লেক্স' : 'Hotel Complex')}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className={`text-xl font-display font-medium text-deep-forest mb-2 ${
                      language === 'bn' ? 'font-bengali-display' : ''
                    }`}>
                      {language === 'bn' ? room.nameBn : room.nameEn}
                    </h3>
                    <p className="text-xs text-charcoal/75 leading-relaxed mb-4 line-clamp-3">
                      {language === 'bn' ? room.descriptionBn : room.descriptionEn}
                    </p>

                    <div className="space-y-1.5 text-xs text-charcoal/80 border-t border-sand/40 pt-3">
                      <div className="flex justify-between">
                        <span className="text-soft-grey">{language === 'bn' ? 'ধারণক্ষমতা:' : 'Capacity:'}</span>
                        <span className="font-semibold text-deep-forest">{language === 'bn' ? room.capacityBn : room.capacity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-soft-grey">{language === 'bn' ? 'আয়তন:' : 'Area:'}</span>
                        <span className="font-semibold text-deep-forest">{language === 'bn' ? room.sizeBn : room.size}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-soft-grey">{language === 'bn' ? 'ভিউ:' : 'View:'}</span>
                        <span className="font-semibold text-deep-forest">{language === 'bn' ? room.viewBn : room.view}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-sand/20 mt-4 flex items-center justify-between gap-3">
                  <button
                    onClick={() => onNavigate('stay')}
                    className="text-xs text-pine-green hover:underline font-medium"
                  >
                    {language === 'bn' ? 'বিবরণ দেখুন' : 'Room Details'}
                  </button>
                  <button
                    onClick={() => onOpenEnquiry(room.id)}
                    className="px-4 py-2 bg-deep-forest hover:bg-pine-green text-warm-ivory text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors"
                  >
                    {language === 'bn' ? 'বুকিং অনুসন্ধান' : 'Enquire'}
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================
          4. EXPERIENCES & LEISURE SECTION
         ======================================================== */}
      <section className="py-20 sm:py-28 bg-deep-forest text-warm-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold tracking-widest uppercase text-muted-gold block mb-1">
              {language === 'bn' ? 'প্রকৃতির সান্নিধ্যে বিনোদন' : 'CURATED LEISURE & RETREATS'}
            </span>
            <h2 className={`text-2xl sm:text-4xl font-display font-medium text-warm-ivory mb-3 ${
              language === 'bn' ? 'font-bengali-display' : ''
            }`}>
              {language === 'bn' ? 'বিশেষ অভিজ্ঞতা ও আয়োজন' : 'Day Outs, Night Stays & Aquatics'}
            </h2>
            <p className="text-sm text-sand/80 font-light leading-relaxed">
              {language === 'bn'
                ? 'পরিবার কিংবা কর্পোরেট টিমের সারাদিনের ডে-আউট থেকে শুরু করে লেকের ওপর স্নিগ্ধ রাত্রিকালীন অবকাশ।'
                : 'Experience full-day group retreats with three-course dining, couple full-board night stays, and crystal-clear pool leisure.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Day Out */}
            <div className="bg-pine-green/30 border border-sand/20 rounded-sm p-6 flex flex-col justify-between">
              <div>
                <div className="aspect-[16/10] overflow-hidden rounded-sm mb-4">
                  <img
                    src="/images/resort/dining-waterside-restaurant.jpg"
                    alt="Waterside restaurant"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <h3 className={`text-xl font-display font-medium text-sand mb-2 ${language === 'bn' ? 'font-bengali-display' : ''}`}>
                  {language === 'bn' ? 'প্রকৃতির মাঝে ডে-আউট' : 'Day Outing in Nature'}
                </h3>
                <p className="text-xs text-warm-ivory/80 leading-relaxed font-light mb-4">
                  {language === 'bn'
                    ? '১০ বা ততোধিক জনের গ্রুপের জন্য বিশ্রাম কক্ষ, তিন বেলার খাবার (বাংলা, ইন্ডিয়ান বা চাইনিজ মেনু), সুইমিং পুল, বোটিং ও খেলার মাঠ।'
                    : 'Groups of 10+ adults receive complimentary refreshment rooms, three verified menu tiers (Bengali, Indian, Chinese), pool and boating access.'}
                </p>
              </div>
              <button
                onClick={() => onNavigate('experiences')}
                className="inline-flex items-center gap-1.5 text-xs text-muted-gold hover:text-sand font-medium uppercase tracking-wider pt-3 border-t border-sand/15"
              >
                <span>{language === 'bn' ? 'ডে-আউট প্যাকেজ দেখুন' : 'Explore Day Out'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Night Stay */}
            <div className="bg-pine-green/30 border border-sand/20 rounded-sm p-6 flex flex-col justify-between">
              <div>
                <div className="aspect-[16/10] overflow-hidden rounded-sm mb-4">
                  <img
                    src="/images/resort/water-reflections-twilight.jpg"
                    alt="Twilight water reflections"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <h3 className={`text-xl font-display font-medium text-sand mb-2 ${language === 'bn' ? 'font-bengali-display' : ''}`}>
                  {language === 'bn' ? 'রাত্রিকালীন অবকাশ যাপন' : 'Night Stay Retreats'}
                </h3>
                <p className="text-xs text-warm-ivory/80 leading-relaxed font-light mb-4">
                  {language === 'bn'
                    ? 'তিন বেলার সুস্বাদু খাবার (সকালের নাস্তা, লাঞ্চ ও ডিনার), সুইমিং পুল ও লেকে নৌকা ভ্রমণ অন্তর্ভুক্ত যুগল ও পারিবারিক প্যাকেজ।'
                    : 'Immersive full-board packages including breakfast, lunch, and dinner for 2 adults, unlimited pool access, and tranquil evening lake boating.'}
                </p>
              </div>
              <button
                onClick={() => onNavigate('experiences')}
                className="inline-flex items-center gap-1.5 text-xs text-muted-gold hover:text-sand font-medium uppercase tracking-wider pt-3 border-t border-sand/15"
              >
                <span>{language === 'bn' ? 'রাত্রিকালীন প্যাকেজ দেখুন' : 'Night Stay Details'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Hayward Pool & Recreation */}
            <div className="bg-pine-green/30 border border-sand/20 rounded-sm p-6 flex flex-col justify-between">
              <div>
                <div className="aspect-[16/10] overflow-hidden rounded-sm mb-4">
                  <img
                    src="/images/resort/facility-swimming-pool.jpg"
                    alt="Swimming pool"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <h3 className={`text-xl font-display font-medium text-sand mb-2 ${language === 'bn' ? 'font-bengali-display' : ''}`}>
                  {language === 'bn' ? 'আমেরিকান হেওয়ার্ড পুল ও বিনোদন' : 'Hayward Pool & Recreation'}
                </h3>
                <p className="text-xs text-warm-ivory/80 leading-relaxed font-light mb-4">
                  {language === 'bn'
                    ? 'আমেরিকান প্রযুক্তির নিরাপদ সুইমিং পুল, জাকুজি, ৫টি কাঠের নৌকা, বিলিয়ার্ড ও টেবিল টেনিস ক্লাব এবং সংরক্ষিত শুটিং সেট।'
                    : 'American Hayward pumps & filtration, jacuzzi hydrotherapy, 5 lake rowboats, tournament billiards, table tennis, and film heritage sets.'}
                </p>
              </div>
              <button
                onClick={() => onNavigate('experiences')}
                className="inline-flex items-center gap-1.5 text-xs text-muted-gold hover:text-sand font-medium uppercase tracking-wider pt-3 border-t border-sand/15"
              >
                <span>{language === 'bn' ? 'সকল বিনোদন দেখুন' : 'View Recreations'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          5. GALLERY PREVIEW SECTION
         ======================================================== */}
      <section className="py-20 sm:py-28 bg-warm-ivory border-b border-sand/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 border-b border-sand/40 pb-6">
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase text-pine-green block mb-1">
                {language === 'bn' ? 'আসল মুহূর্তগুলো' : 'VISUAL ARCHIVE'}
              </span>
              <h2 className={`text-2xl sm:text-4xl text-deep-forest font-display font-medium ${
                language === 'bn' ? 'font-bengali-display' : ''
              }`}>
                {language === 'bn' ? 'নক্ষত্রবাড়ির স্নিগ্ধ রূপ' : 'Life at the Sanctuary'}
              </h2>
            </div>
            <button
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-pine-green hover:text-deep-forest transition-colors"
            >
              <span>{language === 'bn' ? 'সম্পূর্ণ চিত্রশালা দেখুন' : 'Open Full Gallery'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 6 Clean Responsive Photo Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {previewGallery.map((photo, index) => (
              <div
                key={photo.id}
                onClick={() => onOpenLightbox(index)}
                className={`relative rounded-sm overflow-hidden cursor-pointer group bg-sand/30 border border-sand/40 ${
                  index === 0 ? 'col-span-2 md:col-span-2 lg:col-span-3 aspect-[16/10]' :
                  index === 1 ? 'col-span-2 md:col-span-1 lg:col-span-3 aspect-[16/10]' :
                  'col-span-1 md:col-span-1 lg:col-span-2 aspect-[4/3]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={language === 'bn' ? photo.titleBn : photo.titleEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-warm-ivory">
                  <span className="text-[10px] text-muted-gold uppercase tracking-widest">{photo.category}</span>
                  <p className="text-sm font-display font-medium leading-tight">{language === 'bn' ? photo.titleBn : photo.titleEn}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================
          6. LOCATION, ROADMAP & VISIT
         ======================================================== */}
      <section className="py-20 sm:py-24 bg-sand-light/50 border-b border-sand/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-semibold tracking-widest uppercase text-pine-green block">
                {language === 'bn' ? 'যাতায়াত নির্দেশিকা' : 'LOCATION & ARRIVAL'}
              </span>
              <h2 className={`text-2xl sm:text-4xl text-deep-forest font-display font-medium ${
                language === 'bn' ? 'font-bengali-display' : ''
              }`}>
                {language === 'bn'
                  ? 'কাছেই অবস্থান, অথচ কোলাহলমুক্ত শান্ত পরিবেশ'
                  : 'Easily Reachable, Completely Untouched'}
              </h2>
              <p className="text-sm text-charcoal/80 leading-relaxed font-light">
                {language === 'bn'
                  ? 'ঢাকা-ময়মনসিংহ মহাসড়ক হয়ে রাজেন্দ্রপুর চৌরাস্তা পার হয়ে রাজাবাড়ী বাজার দিয়ে চিনাশুকহানিয়া গ্রামে ছুটি নক্ষত্রবাড়ি রিসোর্ট অবস্থিত।'
                  : 'Located just beyond the bustling fringe of Dhaka in Gazipur’s peaceful Rajabari region, accessible via the Dhaka-Mymensingh Highway and Rajendrapur.'}
              </p>

              <div className="space-y-4 pt-2 border-t border-sand/40 text-xs text-charcoal/85">
                <div>
                  <span className="font-semibold text-deep-forest block mb-0.5">
                    {language === 'bn' ? 'রিসোর্টের ঠিকানা:' : 'Resort Campus:'}
                  </span>
                  <span>Village: Chinashukhania, P.O. & Union: Rajabari Bazar, P.S.: Sreepur, District: Gazipur</span>
                </div>

                <div>
                  <span className="font-semibold text-deep-forest block mb-0.5">
                    {language === 'bn' ? 'ঢাকা হেড অফিস:' : 'Dhaka Corporate Office:'}
                  </span>
                  <span>House #268 (2nd Floor), Road #19, New DOHS, Mohakhali, Dhaka - 1206</span>
                </div>

                <div>
                  <span className="font-semibold text-deep-forest block mb-0.5">
                    {language === 'bn' ? 'বুকিং হটলাইন:' : 'Reservation Hotlines:'}
                  </span>
                  <p className="font-mono text-pine-green font-semibold">01772-224281 · 01772-224282 · 01977-356165</p>
                  <p className="text-[11px] text-soft-grey mt-0.5">T&T: +88-02-9835173 (10:00 AM – 10:00 PM)</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={() => onNavigate('visit')}
                  className="px-6 py-3 rounded-sm bg-deep-forest hover:bg-pine-green text-warm-ivory text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
                >
                  {language === 'bn' ? 'যাতায়াত নির্দেশিকা ও ম্যাপ' : 'View Travel Guide'}
                </button>
                <a
                  href="https://maps.google.com/?q=Nokkhottrobari+Resort+Chinashukhania+Gazipur"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-sm border border-sand bg-white hover:bg-sand/20 text-xs font-semibold text-charcoal transition-colors"
                >
                  <span>{language === 'bn' ? 'গুগল ম্যাপে দেখুন' : 'Google Maps Directions'}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-soft-grey" />
                </a>
              </div>
            </div>

            {/* Embedded Google Map Card */}
            <div className="lg:col-span-7 bg-warm-ivory p-3 border border-sand/60 rounded-sm shadow-sm">
              <div className="aspect-[16/10] overflow-hidden rounded-sm bg-sand/20">
                <iframe
                  title="Chuti Nokkhottobari Map Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58284.1578335359!2d90.41400263687593!3d24.074744749008986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755db004f268f7b%3A0xc48c081e8aa97f0a!2sNokkhottrobari%20Resort!5e0!3m2!1sen!2sbd!4v1714500000000!5m2!1sen!2sbd"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="pt-2 px-1 text-[11px] text-soft-grey flex justify-between">
                <span>Chinashukhania Village, Rajabari Bazar, Gazipur</span>
                <span className="font-semibold text-deep-forest">GPS: 24.0747° N, 90.4140° E</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          7. REFINED FINAL ENQUIRY INVITATION SECTION
         ======================================================== */}
      <section className="py-20 sm:py-24 bg-deep-forest text-warm-ivory">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs font-semibold tracking-widest uppercase text-muted-gold block">
            {language === 'bn' ? 'নিভৃত নিসর্গে আমন্ত্রণ' : 'AN INVITATION TO QUIETUDE'}
          </span>

          <h2 className={`text-3xl sm:text-4xl font-display font-medium text-warm-ivory ${
            language === 'bn' ? 'font-bengali-display' : ''
          }`}>
            {language === 'bn'
              ? 'পরবর্তী ছুটির দিনে শালবনের স্নিগ্ধতায় স্বাগত জানাই আপনাকে।'
              : 'Find Your Stillness Between the Trees and the Water.'}
          </h2>

          <p className="text-sm text-sand/85 font-light leading-relaxed">
            {language === 'bn'
              ? 'আপনার পরিবারের অবকাশ, যুগল রাত্রিযাপন কিংবা কর্পোরেট সম্মেলনের জন্য ছুটি নক্ষত্রবাড়ি প্রস্তুত। আপনার সুবিধাজনক তারিখের বিষয়ে আমাদের সাথে যোগাযোগ করুন।'
              : 'Whether you plan a peaceful weekend in an overwater bungalow, a family day out, or a corporate retreat, our desk welcomes your enquiry.'}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onOpenEnquiry()}
              className="w-full sm:w-auto px-8 py-3.5 bg-muted-gold hover:bg-muted-gold-dark text-deep-forest text-xs font-semibold uppercase tracking-wider rounded-sm transition-all shadow-md focus-ring"
            >
              {language === 'bn' ? 'বুকিং প্রাপ্যতা অনুসন্ধান' : 'Enquire About Availability'}
            </button>

            <a
              href="tel:+8801772224281"
              className="w-full sm:w-auto px-6 py-3.5 border border-sand/30 hover:border-sand text-warm-ivory text-xs tracking-wider rounded-sm transition-colors text-center font-mono"
            >
              Call Desk: 01772-224281
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
