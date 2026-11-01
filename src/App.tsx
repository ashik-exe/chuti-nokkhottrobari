import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext.tsx';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { EnquiryModal } from './components/EnquiryModal.tsx';
import { Lightbox } from './components/Lightbox.tsx';
import { galleryData, type GalleryPhoto } from './data/galleryImages.ts';

// Pages
import { Home } from './pages/Home.tsx';
import { Stay } from './pages/Stay.tsx';
import { Experiences } from './pages/Experiences.tsx';
import { Gallery } from './pages/Gallery.tsx';
import { Visit } from './pages/Visit.tsx';

export const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [enquiryModalOpen, setEnquiryModalOpen] = useState<boolean>(false);
  const [preselectedRoomId, setPreselectedRoomId] = useState<string | undefined>(undefined);
  
  // Lightbox state
  const [lightboxPhotos, setLightboxPhotos] = useState<GalleryPhoto[]>(galleryData);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Sync with window.location.hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (['home', 'stay', 'experiences', 'gallery', 'visit'].includes(hash)) {
        setCurrentPage(hash);
      }
    };

    if (window.location.hash) {
      handleHashChange();
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: string) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEnquiry = (roomId?: string) => {
    setPreselectedRoomId(roomId);
    setEnquiryModalOpen(true);
  };

  const handleCloseEnquiry = () => {
    setEnquiryModalOpen(false);
    setPreselectedRoomId(undefined);
  };

  // Open Lightbox with full gallery photo index
  const handleOpenLightbox = (index: number) => {
    setLightboxPhotos(galleryData);
    setLightboxIndex(index);
  };

  // Open Lightbox with single custom image (e.g. from Stay page)
  const handleOpenLightboxWithImage = (src: string, titleEn: string, titleBn: string) => {
    const singlePhoto: GalleryPhoto = {
      id: 'custom-view',
      src,
      category: 'cottages',
      titleEn,
      titleBn,
      captionEn: 'Detailed room and residence photograph from verified resort archive.',
      captionBn: 'রিসোর্ট অফিশিয়াল রেকর্ড থেকে সংগৃহীত যাচাইকৃত আবাসন আলোকচিত্র।',
      aspect: 'landscape',
      verifiedSource: 'Chuti Nokkhottobari Verified Records'
    };
    setLightboxPhotos([singlePhoto]);
    setLightboxIndex(0);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-warm-ivory text-charcoal">
      {/* Global Navigation */}
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenEnquiry={handleOpenEnquiry}
      />

      {/* Main Page Content */}
      <main className="flex-1 w-full">
        {currentPage === 'home' && (
          <Home
            onNavigate={navigateTo}
            onOpenEnquiry={handleOpenEnquiry}
            onOpenLightbox={handleOpenLightbox}
          />
        )}
        {currentPage === 'stay' && (
          <Stay
            onOpenEnquiry={handleOpenEnquiry}
            onOpenLightboxWithImage={handleOpenLightboxWithImage}
          />
        )}
        {currentPage === 'experiences' && (
          <Experiences
            onOpenEnquiry={handleOpenEnquiry}
          />
        )}
        {currentPage === 'gallery' && (
          <Gallery
            onOpenLightbox={handleOpenLightbox}
          />
        )}
        {currentPage === 'visit' && (
          <Visit />
        )}
      </main>

      {/* Global Footer */}
      <Footer
        onNavigate={navigateTo}
        onOpenEnquiry={() => handleOpenEnquiry()}
      />

      {/* Global Enquiry Modal */}
      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={handleCloseEnquiry}
        preselectedRoomId={preselectedRoomId}
      />

      {/* Global Lightbox */}
      <Lightbox
        photos={lightboxPhotos}
        currentIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
