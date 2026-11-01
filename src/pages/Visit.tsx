import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { accommodationsData } from '../data/accommodations.ts';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Calendar,
  Users,
  Send,
  MessageSquare,
  CheckCircle,
  Info,
  ExternalLink,
  ShieldCheck,
  Building
} from 'lucide-react';

export const Visit: React.FC = () => {
  const { language, t } = useLanguage();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    enquiryType: 'stay',
    roomId: '',
    checkIn: '',
    checkOut: '',
    adults: '2',
    children: '0',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Transparent simulation without claiming fake live inventory
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <div className="w-full pt-28 sm:pt-36 pb-28 bg-warm-ivory text-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Reception & Contact Header */}
        <div className="max-w-3xl mb-12 sm:mb-16 border-b border-charcoal/10 pb-8">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-pine-green block mb-2 font-medium">
            {language === 'bn' ? 'আগমন ও রিজার্ভেশন নির্দেশিকা' : 'RESERVATIONS & VISITOR DIRECTORY · CHUTI NOKKHOTTOBARI'}
          </span>
          <h1 className={`text-3xl sm:text-5xl font-editorial-display font-medium text-deep-forest leading-tight mb-4 ${
            language === 'bn' ? 'font-editorial-display' : ''
          }`}>
            {language === 'bn'
              ? 'ছুটি নক্ষত্রবাড়িতে আগমন ও প্রাপ্যতা অনুসন্ধান'
              : 'Plan Your Journey to the Nature Sanctuary'}
          </h1>
          <p className="text-sm sm:text-base text-charcoal/80 font-light leading-relaxed measure-prose">
            {language === 'bn'
              ? 'আমাদের রিজার্ভেশন টিম প্রতিদিন সকাল ১০:০০ থেকে সন্ধ্যা ৬:০০ টা পর্যন্ত আপনার প্রশ্নের উত্তর দিতে প্রস্তুত (হটলাইন সক্রিয় রাত ১০:০০ টা পর্যন্ত)। নিচে আপনার কাঙ্ক্ষিত তারিখ বা গ্রুপের বিবরণ দিয়ে প্রাপ্যতা অনুসন্ধান করতে পারেন।'
              : 'Located in Chinashukhania near Rajabari Bazar, Gazipur. Our reservation desk welcomes availability enquiries, group day-out coordinations, and corporate retreat requests.'}
          </p>
        </div>

        {/* Main Grid: Form Column (Left) & Verified Contact Data (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Enquiry Form Column */}
          <div className="lg:col-span-7 bg-sand/20 border border-charcoal/15 p-6 sm:p-10 shadow-sm">
            
            <div className="mb-6 pb-4 border-b border-charcoal/10">
              <span className="text-[10px] font-mono uppercase tracking-widest text-muted-gold block mb-1">
                ACCOMMODATION & DAY RETREAT ENQUIRY
              </span>
              <h2 className={`text-2xl font-editorial-display font-medium text-deep-forest ${
                language === 'bn' ? 'font-editorial-display' : ''
              }`}>
                {language === 'bn' ? 'রিসোর্ট প্রাপ্যতা ও কোটেশন অনুসন্ধান' : 'Availability & Custom Tariff Enquiry'}
              </h2>
            </div>

            {/* Clear Simulation Notice */}
            <div className="mb-6 p-3.5 bg-sand/40 border border-charcoal/10 text-xs text-charcoal/80 flex items-start gap-2.5 font-mono">
              <Info className="w-4 h-4 text-pine-green shrink-0 mt-0.5" />
              <span>{t.enquiryForm.simulationNotice}</span>
            </div>

            {isSubmitted ? (
              <div className="py-8 text-center space-y-5">
                <div className="w-14 h-14 bg-pine-green/10 text-pine-green rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className={`text-2xl font-editorial-display font-medium text-deep-forest ${
                  language === 'bn' ? 'font-editorial-display' : ''
                }`}>
                  {t.enquiryForm.successTitle}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal/80 max-w-md mx-auto leading-relaxed">
                  {t.enquiryForm.successMessage}
                </p>

                <div className="bg-warm-ivory border border-charcoal/15 p-4 max-w-md mx-auto text-left text-xs font-mono space-y-1.5 text-charcoal/80">
                  <p><strong>Guest:</strong> {formData.fullName}</p>
                  <p><strong>Contact:</strong> {formData.phone}</p>
                  <p><strong>Dates:</strong> {formData.checkIn || 'Open'} to {formData.checkOut || 'Open'}</p>
                  <p><strong>Party:</strong> {formData.adults} Adults, {formData.children} Children</p>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 bg-deep-forest text-warm-ivory text-xs font-semibold uppercase tracking-[0.16em] hover:bg-pine-green transition-colors"
                  >
                    {language === 'bn' ? 'আরেকটি অনুসন্ধান পাঠান' : 'Submit Another Request'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Full Name */}
                <div>
                  <label htmlFor="visit-name" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                    {t.enquiryForm.fullName} <span className="text-pine-green">*</span>
                  </label>
                  <input
                    type="text"
                    id="visit-name"
                    required
                    autoComplete="name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder={t.enquiryForm.fullNamePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-warm-ivory border border-charcoal/20 focus:border-deep-forest focus:outline-none rounded-none transition-colors"
                  />
                </div>

                {/* Phone & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="visit-phone" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                      {t.enquiryForm.phone} <span className="text-pine-green">*</span>
                    </label>
                    <input
                      type="tel"
                      id="visit-phone"
                      required
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={t.enquiryForm.phonePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-warm-ivory border border-charcoal/20 focus:border-deep-forest focus:outline-none rounded-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="visit-email" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                      {t.enquiryForm.email}
                    </label>
                    <input
                      type="email"
                      id="visit-email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={t.enquiryForm.emailPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-warm-ivory border border-charcoal/20 focus:border-deep-forest focus:outline-none rounded-none transition-colors"
                    />
                  </div>
                </div>

                {/* Enquiry Type & Room */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="visit-enquiry-type" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                      {t.enquiryForm.enquiryType}
                    </label>
                    <select
                      id="visit-enquiry-type"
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

                  <div>
                    <label htmlFor="visit-room" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                      {t.enquiryForm.preferredRoom}
                    </label>
                    <select
                      id="visit-room"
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
                </div>

                {/* Dates & Party Count */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label htmlFor="visit-checkin" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                      {t.enquiryForm.checkIn}
                    </label>
                    <input
                      type="date"
                      id="visit-checkin"
                      value={formData.checkIn}
                      onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                      className="w-full px-2.5 py-2 text-xs bg-warm-ivory border border-charcoal/20 focus:border-deep-forest focus:outline-none rounded-none font-mono"
                    />
                  </div>

                  <div>
                    <label htmlFor="visit-checkout" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                      {t.enquiryForm.checkOut}
                    </label>
                    <input
                      type="date"
                      id="visit-checkout"
                      value={formData.checkOut}
                      onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                      className="w-full px-2.5 py-2 text-xs bg-warm-ivory border border-charcoal/20 focus:border-deep-forest focus:outline-none rounded-none font-mono"
                    />
                  </div>

                  <div>
                    <label htmlFor="visit-adults" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                      {t.enquiryForm.guestsAdults}
                    </label>
                    <select
                      id="visit-adults"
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
                    <label htmlFor="visit-children" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                      {t.enquiryForm.guestsChildren}
                    </label>
                    <select
                      id="visit-children"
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
                  <label htmlFor="visit-notes" className="block text-xs font-mono uppercase tracking-wider text-charcoal/90 mb-1">
                    {t.enquiryForm.notes}
                  </label>
                  <textarea
                    id="visit-notes"
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder={t.enquiryForm.notesPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-warm-ivory border border-charcoal/20 focus:border-deep-forest focus:outline-none rounded-none transition-colors resize-none"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-deep-forest hover:bg-pine-green text-warm-ivory text-xs font-semibold uppercase tracking-[0.18em] transition-colors shadow-sm disabled:opacity-60"
                  >
                    {isSubmitting ? t.enquiryForm.submitting : t.enquiryForm.submit}
                  </button>
                </div>

              </form>
            )}

          </div>

          {/* Right Column: Verified Address, Direct Hotlines & Map */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Verified Contact Card */}
            <div className="bg-sand/20 border border-charcoal/15 p-6 sm:p-8 space-y-5 shadow-sm">
              <span className="text-[10px] font-mono uppercase tracking-widest text-muted-gold block">
                DIRECT RESORT COMMUNICATIONS
              </span>
              <h3 className={`text-xl font-editorial-display font-medium text-deep-forest ${
                language === 'bn' ? 'font-editorial-display' : ''
              }`}>
                {language === 'bn' ? 'যাচাইকৃত যোগাযোগ বিবরণী' : 'Verified Property Directory'}
              </h3>

              <div className="space-y-4 text-xs font-mono text-charcoal/85">
                <div>
                  <span className="text-soft-grey block text-[10px] uppercase tracking-wider mb-0.5">RESORT GROUNDS</span>
                  <span>Village: Chinashukhania, P.O. & Union: Rajabari Bazar, P.S.: Sreepur, District: Gazipur</span>
                </div>

                <div>
                  <span className="text-soft-grey block text-[10px] uppercase tracking-wider mb-0.5">HEAD OFFICE (DHAKA)</span>
                  <span>House #268 (2nd Floor), Road #19, New DOHS, Mohakhali, Dhaka - 1206</span>
                </div>

                <div>
                  <span className="text-soft-grey block text-[10px] uppercase tracking-wider mb-0.5">DIRECT HOTLINES</span>
                  <p className="text-deep-forest font-bold">01772-224281 · 01772-224282</p>
                  <p className="text-deep-forest font-bold">01771-799410 · 01977-356165</p>
                  <p className="text-soft-grey text-[11px] mt-0.5">T&T: +88-02-9835173</p>
                </div>

                <div>
                  <span className="text-soft-grey block text-[10px] uppercase tracking-wider mb-0.5">OFFICIAL SALES INQUIRIES</span>
                  <a href="mailto:sales@nokkhottrobari.com" className="text-pine-green hover:underline">
                    sales@nokkhottrobari.com
                  </a>
                </div>

                <div>
                  <span className="text-soft-grey block text-[10px] uppercase tracking-wider mb-0.5">ACTIVE DESK HOURS</span>
                  <span>10:00 AM – 6:00 PM Daily (Reservations to 10:00 PM)</span>
                </div>
              </div>

              {/* Instant Call / WhatsApp triggers */}
              <div className="pt-4 border-t border-charcoal/10 flex flex-col sm:flex-row gap-2.5">
                <a
                  href="tel:+8801772224281"
                  className="flex-1 py-2.5 px-4 bg-deep-forest text-warm-ivory text-xs font-mono uppercase tracking-wider text-center hover:bg-pine-green transition-colors"
                >
                  Call 01772224281
                </a>
                <a
                  href="https://wa.me/8801772224281?text=Hello,%20I%20would%20like%20to%20enquire%20about%20booking%20at%20Chuti%20Nokkhottobari%20Resort"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-4 border border-charcoal/30 text-charcoal text-xs font-mono uppercase tracking-wider text-center hover:border-deep-forest hover:text-deep-forest transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>WhatsApp</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="bg-sand/20 border border-charcoal/15 p-2">
              <div className="aspect-[16/9] w-full bg-sand/30">
                <iframe
                  title="Chuti Nokkhottobari Resort Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58284.1578335359!2d90.41400263687593!3d24.074744749008986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755db004f268f7b%3A0xc48c081e8aa97f0a!2sNokkhottrobari%20Resort!5e0!3m2!1sen!2sbd!4v1714500000000!5m2!1sen!2sbd"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="pt-2 px-1 text-[11px] font-mono text-soft-grey flex justify-between">
                <span>Directions via Rajendrapur & Rajabari</span>
                <a
                  href="https://maps.google.com/?q=Nokkhottrobari+Resort+Chinashukhania+Gazipur"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-deep-forest font-bold hover:underline"
                >
                  Map Pin ↗
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
