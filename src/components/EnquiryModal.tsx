import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { accommodationsData } from '../data/accommodations.ts';
import { X, Calendar, Users, Phone, MessageSquare, CheckCircle, Info, ExternalLink } from 'lucide-react';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedRoomId?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  preselectedRoomId,
}) => {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    enquiryType: 'stay',
    roomId: preselectedRoomId || '',
    checkIn: '',
    checkOut: '',
    adults: '2',
    children: '0',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedRoomId) {
      setFormData(prev => ({ ...prev, roomId: preselectedRoomId, enquiryType: 'stay' }));
    }
  }, [preselectedRoomId]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Transparent simulation without claiming fake live inventory
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-charcoal/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="relative bg-warm-ivory w-full max-w-2xl border border-charcoal/20 shadow-2xl overflow-hidden my-8">
        
        {/* Architectural Modal Header */}
        <div className="bg-deep-forest text-warm-ivory px-6 py-5 flex items-start justify-between border-b border-sand/20">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-sand/80 block mb-1">
              GUEST RESERVATION DESK
            </span>
            <h2 id="modal-title" className={`text-xl sm:text-2xl font-editorial-display font-medium ${
              language === 'bn' ? 'font-editorial-display' : ''
            }`}>
              {t.enquiryForm.modalTitle}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 text-sand/80 hover:text-warm-ivory focus:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Transparent Demo Notice */}
        <div className="bg-sand/30 border-b border-charcoal/10 px-6 py-2.5 flex items-start gap-2.5 text-xs text-charcoal/80 font-mono">
          <Info className="w-4 h-4 text-pine-green shrink-0 mt-0.5" />
          <span>{t.enquiryForm.simulationNotice}</span>
        </div>

        {/* Modal Form Body */}
        <div className="p-6 sm:p-8">
          {isSubmitted ? (
            <div className="text-center py-6 space-y-5">
              <div className="w-12 h-12 bg-pine-green/10 text-pine-green rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-7 h-7" />
              </div>
              <h3 className={`text-2xl font-editorial-display font-medium text-deep-forest ${
                language === 'bn' ? 'font-editorial-display' : ''
              }`}>
                {t.enquiryForm.successTitle}
              </h3>
              <p className="text-xs sm:text-sm text-charcoal/80 max-w-md mx-auto leading-relaxed">
                {t.enquiryForm.successMessage}
              </p>

              {/* Submitted enquiry recap */}
              <div className="bg-sand/20 border border-charcoal/10 p-4 max-w-md mx-auto text-left text-xs font-mono space-y-1.5 text-charcoal/80">
                <p><strong>Guest:</strong> {formData.fullName}</p>
                <p><strong>Phone:</strong> {formData.phone}</p>
                <p><strong>Schedule:</strong> {formData.checkIn || 'Open'} to {formData.checkOut || 'Open'}</p>
                <p><strong>Party:</strong> {formData.adults} Adults, {formData.children} Children</p>
                {formData.roomId && (
                  <p>
                    <strong>Residence:</strong>{' '}
                    {accommodationsData.find(r => r.id === formData.roomId)?.[language === 'bn' ? 'nameBn' : 'nameEn']}
                  </p>
                )}
              </div>

              <div className="pt-2 border-t border-charcoal/10">
                <p className="text-xs text-charcoal/70 mb-3">
                  {t.enquiryForm.directContactNotice}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href="tel:+8801772224281"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-deep-forest text-warm-ivory text-xs font-mono uppercase tracking-wider hover:bg-pine-green transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-sand" />
                    <span>01772224281</span>
                  </a>
                  <a
                    href={`https://wa.me/8801772224281?text=Hello,%20I%20would%20like%20to%20enquire%20about%20booking%20at%20Chuti%20Nokkhottobari%20Resort`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 border border-pine-green text-pine-green hover:bg-pine-green/10 text-xs font-mono uppercase tracking-wider transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                    <ExternalLink className="w-3 h-3 ml-0.5 opacity-60" />
                  </a>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleReset}
                  className="px-6 py-2 bg-sand/40 hover:bg-sand/60 text-charcoal text-xs font-mono uppercase tracking-wider transition-colors"
                >
                  {t.enquiryForm.close}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Full Name */}
                <div>
                  <label htmlFor="modal-fullname" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                    {t.enquiryForm.fullName} <span className="text-pine-green">*</span>
                  </label>
                  <input
                    type="text"
                    id="modal-fullname"
                    required
                    autoComplete="name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder={t.enquiryForm.fullNamePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-warm-ivory border border-charcoal/20 focus:border-deep-forest focus:outline-none rounded-none transition-colors"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="modal-phone" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                    {t.enquiryForm.phone} <span className="text-pine-green">*</span>
                  </label>
                  <input
                    type="tel"
                    id="modal-phone"
                    required
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder={t.enquiryForm.phonePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-warm-ivory border border-charcoal/20 focus:border-deep-forest focus:outline-none rounded-none transition-colors"
                  />
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Email */}
                <div>
                  <label htmlFor="modal-email" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                    {t.enquiryForm.email}
                  </label>
                  <input
                    type="email"
                    id="modal-email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={t.enquiryForm.emailPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-warm-ivory border border-charcoal/20 focus:border-deep-forest focus:outline-none rounded-none transition-colors"
                  />
                </div>

                {/* Enquiry Type */}
                <div>
                  <label htmlFor="modal-enquiry-type" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                    {t.enquiryForm.enquiryType}
                  </label>
                  <select
                    id="modal-enquiry-type"
                    value={formData.enquiryType}
                    onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-warm-ivory border border-charcoal/20 focus:border-deep-forest focus:outline-none rounded-none transition-colors"
                  >
                    <option value="stay">{t.enquiryForm.typeStay}</option>
                    <option value="dayout">{t.enquiryForm.typeDayOut}</option>
                    <option value="conference">{t.enquiryForm.typeConference}</option>
                    <option value="general">{t.enquiryForm.typeGeneral}</option>
                  </select>
                </div>

              </div>

              {/* Preferred Room */}
              <div>
                <label htmlFor="modal-room" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                  {t.enquiryForm.preferredRoom}
                </label>
                <select
                  id="modal-room"
                  value={formData.roomId}
                  onChange={(e) => setFormData({ ...formData, roomId: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-warm-ivory border border-charcoal/20 focus:border-deep-forest focus:outline-none rounded-none transition-colors"
                >
                  <option value="">{t.enquiryForm.anyRoom}</option>
                  {accommodationsData.map((room) => (
                    <option key={room.id} value={room.id}>
                      {language === 'bn' ? room.nameBn : room.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Dates & Party Count */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label htmlFor="modal-checkin" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                    {t.enquiryForm.checkIn}
                  </label>
                  <input
                    type="date"
                    id="modal-checkin"
                    value={formData.checkIn}
                    onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                    className="w-full px-2.5 py-2 text-xs bg-warm-ivory border border-charcoal/20 focus:border-deep-forest focus:outline-none rounded-none font-mono"
                  />
                </div>

                <div>
                  <label htmlFor="modal-checkout" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                    {t.enquiryForm.checkOut}
                  </label>
                  <input
                    type="date"
                    id="modal-checkout"
                    value={formData.checkOut}
                    onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                    className="w-full px-2.5 py-2 text-xs bg-warm-ivory border border-charcoal/20 focus:border-deep-forest focus:outline-none rounded-none font-mono"
                  />
                </div>

                <div>
                  <label htmlFor="modal-adults" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                    {t.enquiryForm.guestsAdults}
                  </label>
                  <select
                    id="modal-adults"
                    value={formData.adults}
                    onChange={(e) => setFormData({ ...formData, adults: e.target.value })}
                    className="w-full px-2.5 py-2 text-xs bg-warm-ivory border border-charcoal/20 focus:border-deep-forest focus:outline-none rounded-none font-mono"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10, 15, 20].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Adult' : 'Adults'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="modal-children" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                    {t.enquiryForm.guestsChildren}
                  </label>
                  <select
                    id="modal-children"
                    value={formData.children}
                    onChange={(e) => setFormData({ ...formData, children: e.target.value })}
                    className="w-full px-2.5 py-2 text-xs bg-warm-ivory border border-charcoal/20 focus:border-deep-forest focus:outline-none rounded-none font-mono"
                  >
                    {[0, 1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label htmlFor="modal-notes" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                  {t.enquiryForm.notes}
                </label>
                <textarea
                  id="modal-notes"
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder={t.enquiryForm.notesPlaceholder}
                  className="w-full px-3.5 py-2 text-sm bg-warm-ivory border border-charcoal/20 focus:border-deep-forest focus:outline-none rounded-none transition-colors resize-none"
                />
              </div>

              {/* Submit Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-charcoal/10">
                <a
                  href="tel:+8801772224281"
                  className="text-xs font-mono text-charcoal/70 hover:text-deep-forest py-2 order-2 sm:order-1"
                >
                  Desk: +880 1772-224281
                </a>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-7 py-3.5 bg-deep-forest hover:bg-pine-green text-warm-ivory text-xs font-semibold uppercase tracking-[0.18em] transition-all disabled:opacity-60 order-1 sm:order-2"
                >
                  {isSubmitting ? t.enquiryForm.submitting : t.enquiryForm.submit}
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
