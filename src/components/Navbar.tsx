import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { Menu, X, Phone, CalendarCheck } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenEnquiry: (preselectedRoom?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, onOpenEnquiry }) => {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', labelEn: 'The Retreat', labelBn: 'মূলপাতা' },
    { id: 'stay', labelEn: 'Stay & Villas', labelBn: 'আবাসন ও জলকুটির' },
    { id: 'experiences', labelEn: 'Experiences', labelBn: 'অভিজ্ঞতা ও বিনোদন' },
    { id: 'gallery', labelEn: 'Gallery', labelBn: 'চিত্রশালা' },
    { id: 'visit', labelEn: 'Visit & Enquire', labelBn: 'আগমন ও বুকিং' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-deep-forest/95 backdrop-blur-md text-warm-ivory shadow-lg py-3 border-b border-sand/15'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent text-warm-ivory py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          
          {/* Brand Identity / Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group focus-ring rounded"
          >
            <div className="w-9 h-9 rounded-full bg-sand/10 border border-muted-gold/50 flex items-center justify-center p-1 overflow-hidden transition-transform group-hover:scale-105 shrink-0">
              <img
                src="/images/resort/brand-logo-alt.png"
                alt="Chuti Nokkhottobari Logo"
                className="w-full h-full object-contain filter brightness-125"
              />
            </div>
            <div>
              <span className={`block font-display tracking-wide text-lg sm:text-xl font-medium leading-tight text-warm-ivory group-hover:text-sand transition-colors ${
                language === 'bn' ? 'font-bengali-display' : ''
              }`}>
                {language === 'bn' ? 'ছুটি নক্ষত্রবাড়ি' : 'Chuti Nokkhottobari'}
              </span>
              <span className="block text-[10px] sm:text-[11px] text-sand/80 tracking-widest uppercase font-sans">
                {language === 'bn' ? 'রিসোর্ট ও নিসর্গ নিবাস · গাজীপুর' : 'Resort & Nature Sanctuary · Gazipur'}
              </span>
            </div>
          </button>

          {/* Desktop Center Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-xs font-medium tracking-wider uppercase transition-colors py-1.5 relative focus-ring rounded-sm ${
                  currentPage === item.id
                    ? 'text-muted-gold font-semibold'
                    : 'text-warm-ivory/85 hover:text-warm-ivory'
                }`}
              >
                <span>{language === 'bn' ? item.labelBn : item.labelEn}</span>
                {currentPage === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-muted-gold rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Desktop Right Controls: Language Switcher + Call Hotline + Primary CTA */}
          <div className="hidden lg:flex items-center gap-4">
            
            {/* Language Switcher */}
            <div className="flex items-center border border-sand/30 rounded text-xs bg-black/20 overflow-hidden">
              <button
                onClick={() => setLanguage('en')}
                aria-label="Switch to English"
                className={`px-2.5 py-1 transition-all ${
                  language === 'en'
                    ? 'bg-muted-gold text-deep-forest font-bold'
                    : 'text-warm-ivory/80 hover:text-warm-ivory'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('bn')}
                aria-label="Switch to Bengali"
                className={`px-2.5 py-1 transition-all font-bengali-body ${
                  language === 'bn'
                    ? 'bg-muted-gold text-deep-forest font-bold'
                    : 'text-warm-ivory/80 hover:text-warm-ivory'
                }`}
              >
                বাং
              </button>
            </div>

            {/* Direct Telephone */}
            <a
              href="tel:+8801772224281"
              className="flex items-center gap-1.5 text-xs text-sand/90 hover:text-warm-ivory transition-colors px-2 py-1 rounded border border-sand/20"
              title="Direct Hotline"
            >
              <Phone className="w-3.5 h-3.5 text-muted-gold" />
              <span>01772-224281</span>
            </a>

            {/* Primary Action Button */}
            <button
              onClick={() => onOpenEnquiry()}
              className="inline-flex items-center gap-2 px-4 py-2 bg-muted-gold hover:bg-muted-gold-dark text-deep-forest text-xs font-semibold tracking-wider uppercase rounded-sm transition-all shadow-sm focus-ring"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'বুকিং অনুসন্ধান' : 'Enquire Now'}</span>
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
              className="px-2 py-1 text-xs border border-sand/30 rounded text-warm-ivory font-mono bg-black/30"
              aria-label="Toggle Language"
            >
              {language === 'en' ? 'বাং' : 'EN'}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-warm-ivory hover:text-muted-gold focus-ring rounded"
              aria-expanded={mobileMenuOpen}
              aria-label={t.nav.menuToggle}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-deep-forest/98 border-t border-sand/15 text-warm-ivory px-4 pt-4 pb-6 shadow-2xl transition-all">
          <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left py-2.5 px-3 rounded text-sm transition-colors flex items-center justify-between ${
                  currentPage === item.id
                    ? 'bg-pine-green/60 text-muted-gold font-semibold'
                    : 'text-warm-ivory/85 hover:bg-pine-green/30'
                }`}
              >
                <span>{language === 'bn' ? item.labelBn : item.labelEn}</span>
                {currentPage === item.id && (
                  <span className="w-2 h-2 rounded-full bg-muted-gold" />
                )}
              </button>
            ))}

            <div className="pt-4 mt-2 border-t border-sand/15 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-sm bg-muted-gold text-deep-forest text-xs font-semibold tracking-wider uppercase shadow-md"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>{language === 'bn' ? 'বুকিং ও প্রাপ্যতা অনুসন্ধান' : 'Enquire Availability'}</span>
              </button>

              <div className="flex items-center justify-between px-1 text-xs text-sand/80">
                <span>Hotline: 01772-224281</span>
                <a href="tel:+8801772224281" className="text-muted-gold underline font-medium">
                  {language === 'bn' ? 'কল করুন' : 'Call Now'}
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
