import React, { useState, useEffect, useCallback } from 'react';
import { LanguageProvider } from './context/LanguageContext.tsx';
import { ThemeProvider } from './context/ThemeContext.tsx';
import { useLanguage } from './context/LanguageContext.tsx';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { EnquiryModal, type EnquiryIntent } from './components/EnquiryModal.tsx';
import { Lightbox } from './components/Lightbox.tsx';
import { galleryData } from './data/galleryImages.ts';

import { Home } from './pages/Home.tsx';
import { Stay } from './pages/Stay.tsx';
import { Experiences } from './pages/Experiences.tsx';
import { Gallery } from './pages/Gallery.tsx';
import { Visit } from './pages/Visit.tsx';

const PAGES = ['home', 'stay', 'experiences', 'gallery', 'visit'];

const PAGE_TITLES: Record<string, (brand: string, sub: string) => string> = {
  home: (brand, sub) => `${brand} — ${sub}`,
  stay: (brand, sub) => `${sub} · ${brand}`,
  experiences: (brand, sub) => `${sub} · ${brand}`,
  gallery: (brand, sub) => `${sub} · ${brand}`,
  visit: (brand, sub) => `${sub} · ${brand}`,
};

export const AppContent: React.FC = () => {
  const { t } = useLanguage();
  const [currentPage, setCurrentPage] = useState<string>(() => {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    return PAGES.includes(hash) ? hash : 'home';
  });
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [preselectedRoomId, setPreselectedRoomId] = useState<string | undefined>(undefined);
  const [enquiryIntent, setEnquiryIntent] = useState<EnquiryIntent>('stay');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (PAGES.includes(hash)) setCurrentPage(hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const sub =
      currentPage === 'home'
        ? `${t.hero.title} ${t.hero.titleItalic}`
        : currentPage === 'stay'
        ? t.stays.title
        : currentPage === 'experiences'
          ? t.experiences.title
          : currentPage === 'gallery'
            ? t.nav.gallery
            : currentPage === 'visit'
              ? t.location.title
              : '';
    document.title = PAGE_TITLES[currentPage]?.(t.nav.brand, sub) ?? t.nav.brand;
  }, [currentPage, t]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentPage]);

  const navigateTo = useCallback((page: string) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenEnquiry = useCallback((roomId?: string) => {
    setPreselectedRoomId(roomId);
    setEnquiryIntent(roomId ? 'stay' : 'general');
    setEnquiryOpen(true);
  }, []);

  const handleOpenEnquiryIntent = useCallback((intent: EnquiryIntent) => {
    setPreselectedRoomId(undefined);
    setEnquiryIntent(intent);
    setEnquiryOpen(true);
  }, []);

  const handleCloseEnquiry = useCallback(() => {
    setEnquiryOpen(false);
    setPreselectedRoomId(undefined);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <Navbar currentPage={currentPage} onNavigate={navigateTo} onOpenEnquiry={() => handleOpenEnquiry()} />

      <main className="w-full flex-1">
        {currentPage === 'home' && (
          <Home
            onNavigate={navigateTo}
            onOpenEnquiry={handleOpenEnquiry}
            onOpenEnquiryIntent={handleOpenEnquiryIntent}
          />
        )}
        {currentPage === 'stay' && <Stay onOpenEnquiry={handleOpenEnquiry} />}
        {currentPage === 'experiences' && <Experiences onOpenEnquiry={handleOpenEnquiry} />}
        {currentPage === 'gallery' && <Gallery onOpenLightbox={setLightboxIndex} />}
        {currentPage === 'visit' && <Visit onOpenEnquiry={handleOpenEnquiry} />}
      </main>

      <Footer onNavigate={navigateTo} onOpenEnquiry={() => handleOpenEnquiry()} />

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={handleCloseEnquiry}
        preselectedRoomId={preselectedRoomId}
        intent={enquiryIntent}
      />

      <Lightbox
        photos={galleryData}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
};

export const App: React.FC = () => (
  <ThemeProvider>
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  </ThemeProvider>
);

export default App;
