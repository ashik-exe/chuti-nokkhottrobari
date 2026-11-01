import React from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { ShieldCheck, MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
  onOpenEnquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenEnquiry }) => {
  const { language, t } = useLanguage();

  const handleNav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-deep-forest text-warm-ivory border-t border-sand/20 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Compact 4-Column Structured Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-10 border-b border-sand/15">
          
          {/* Col 1: Brand & Identity */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-sand/10 border border-muted-gold/50 flex items-center justify-center p-1 overflow-hidden shrink-0">
                <img
                  src="/images/resort/brand-logo-alt.png"
                  alt="Chuti Nokkhottobari Emblem"
                  className="w-full h-full object-contain filter brightness-125"
                />
              </div>
              <div>
                <h3 className={`font-display text-lg font-medium text-warm-ivory leading-tight ${
                  language === 'bn' ? 'font-bengali-display' : ''
                }`}>
                  {language === 'bn' ? 'ছুটি নক্ষত্রবাড়ি রিসোর্ট' : 'Chuti Nokkhottobari Resort'}
                </h3>
                <span className="text-[10px] text-sand/70 uppercase tracking-widest block font-sans">
                  Gazipur, Bangladesh
                </span>
              </div>
            </div>
            
            <p className="text-xs text-sand/85 font-light leading-relaxed">
              {language === 'bn'
                ? 'স্থপতি তৌকীর আহমেদ ও শিল্পী বিপাশা হায়াতের ভাবনায় নির্মিত এক আত্মমগ্ন নিসর্গ নিবাস।'
                : 'An introvert nature retreat in Gazipur conceived by architect Tauquir Ahmed and artist Bipasha Hayat.'}
            </p>

            <div className="flex items-center gap-1.5 text-[11px] text-muted-gold font-mono pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-muted-gold shrink-0" />
              <span>Verified Property Assets</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-muted-gold font-semibold mb-3">
              {language === 'bn' ? 'নেভিগেশন' : 'Navigation'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handleNav('home')}
                  className="text-warm-ivory/80 hover:text-muted-gold transition-colors text-left"
                >
                  {language === 'bn' ? 'মূলপাতা' : 'The Retreat (Home)'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('stay')}
                  className="text-warm-ivory/80 hover:text-muted-gold transition-colors text-left"
                >
                  {language === 'bn' ? 'আবাসন ও জলকুটির' : 'Stay & Accommodations'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('experiences')}
                  className="text-warm-ivory/80 hover:text-muted-gold transition-colors text-left"
                >
                  {language === 'bn' ? 'অভিজ্ঞতা ও বিনোদন' : 'Experiences & Day Out'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('gallery')}
                  className="text-warm-ivory/80 hover:text-muted-gold transition-colors text-left"
                >
                  {language === 'bn' ? 'চিত্রশালা' : 'Visual Gallery'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('visit')}
                  className="text-warm-ivory/80 hover:text-muted-gold transition-colors text-left"
                >
                  {language === 'bn' ? 'আগমন ও যোগাযোগ' : 'Visit & Directions'}
                </button>
              </li>
              <li className="pt-1">
                <button
                  onClick={onOpenEnquiry}
                  className="text-muted-gold hover:text-warm-ivory transition-colors text-left font-semibold inline-flex items-center gap-1"
                >
                  <span>{language === 'bn' ? 'বুকিং অনুসন্ধান' : 'Enquire for Stay'}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Verified Contact Info */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-muted-gold font-semibold mb-3">
              {language === 'bn' ? 'যোগাযোগ ও রিজার্ভেশন' : 'Reservations & Desk'}
            </h4>
            <ul className="space-y-2 text-xs text-sand/90">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-muted-gold shrink-0" />
                <span className="font-mono">01772-224281 · 01772-224282</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-muted-gold shrink-0" />
                <span className="font-mono">01977-356165 (Land: 02-9835173)</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-muted-gold shrink-0" />
                <a href="mailto:sales@nokkhottrobari.com" className="hover:text-warm-ivory transition-colors">
                  sales@nokkhottrobari.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-muted-gold shrink-0" />
                <span>10:00 AM – 6:00 PM (Hotlines till 10 PM)</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Locations */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-muted-gold font-semibold mb-3">
              {language === 'bn' ? 'ঠিকানা ও অবস্থান' : 'Resort & Office'}
            </h4>
            <div className="space-y-2.5 text-xs text-sand/90">
              <div>
                <strong className="text-warm-ivory block text-[11px] mb-0.5">
                  {language === 'bn' ? 'রিসোর্ট ক্যাম্পাস:' : 'Resort Campus:'}
                </strong>
                <span>Village: Chinashukhania, P.O. & Union: Rajabari Bazar, Sreepur, Gazipur</span>
              </div>
              <div>
                <strong className="text-warm-ivory block text-[11px] mb-0.5">
                  {language === 'bn' ? 'ঢাকা হেড অফিস:' : 'Dhaka Corporate Office:'}
                </strong>
                <span>House #268 (2nd Floor), Road #19, New DOHS, Mohakhali, Dhaka - 1206</span>
              </div>
            </div>
          </div>

        </div>

        {/* Compact Footer Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sand/70 font-sans">
          <p>
            © {new Date().getFullYear()} Chuti Nokkhottobari Resort. {language === 'bn' ? 'সর্বস্বত্ব সংরক্ষিত।' : 'All rights reserved.'}
          </p>
          <div className="flex items-center gap-4 text-[11px] text-sand/60">
            <span>Mushok 6.3 VAT Provided</span>
            <span>·</span>
            <span>Client Acquisition Demo</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
