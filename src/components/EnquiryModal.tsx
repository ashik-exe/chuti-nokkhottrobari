import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Phone, X } from 'lucide-react';
import { clsx } from 'clsx';
import { useLanguage } from '../context/LanguageContext.tsx';
import { accommodationsData } from '../data/accommodations.ts';
import { MagneticButton } from './ui/MagneticButton.tsx';

export type EnquiryIntent = 'stay' | 'dayOut' | 'conference' | 'general';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  preselectedRoomId?: string;
  intent?: EnquiryIntent;
};

type Errors = Partial<Record<'name' | 'phone', string>>;

const fieldClass =
  'w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-[0.86rem] text-ink placeholder:text-ink-faint/70 outline-none transition-colors focus:border-ember/60';

export const EnquiryModal: React.FC<Props> = ({ isOpen, onClose, preselectedRoomId, intent = 'stay' }) => {
  const { t, pick } = useLanguage();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    type: intent,
    room: preselectedRoomId ?? '',
    checkIn: '',
    checkOut: '',
    adults: '2',
    children: '0',
    notes: '',
  });
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setSent(false);
    setSending(false);
    setErrors({});
    setForm((f) => ({ ...f, type: intent, room: preselectedRoomId ?? f.room }));
    const timer = window.setTimeout(() => nameRef.current?.focus(), 280);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, intent, preselectedRoomId, onClose]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!form.name.trim()) next.name = t.booking.errorName;
    if (!/^[0-9+\-\s()]{7,}$/.test(form.phone.trim())) next.phone = t.booking.errorPhone;
    setErrors(next);
    if (Object.keys(next).length) return;
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 900);
  };

  const types: { id: EnquiryIntent; label: string }[] = [
    { id: 'stay', label: t.booking.typeStay },
    { id: 'dayOut', label: t.booking.typeDayOut },
    { id: 'conference', label: t.booking.typeConference },
    { id: 'general', label: t.booking.typeGeneral },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-title"
        >
          <div className="absolute inset-0 bg-[#070a14]/60 backdrop-blur-[3px]" onClick={onClose} />

          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.99 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.99 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative flex max-h-[94vh] w-full max-w-[620px] flex-col overflow-y-auto rounded-t-[1.75rem] border border-line bg-paper-2 shadow-2xl sm:rounded-[1.75rem]"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-[color:color-mix(in_srgb,var(--paper-2)_92%,transparent)] px-6 py-5 backdrop-blur-md">
              <div>
                <h2 id="enquiry-title" className="display text-[1.45rem] leading-tight text-ink">
                  {t.booking.title}
                </h2>
                <p className="mt-1 max-w-sm text-[0.78rem] leading-relaxed text-ink-soft">
                  {t.booking.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:text-ink"
                aria-label={t.booking.close}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {sent ? (
              <div className="flex flex-col items-center px-6 py-12 text-center">
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className="grid h-16 w-16 place-items-center rounded-full bg-moss/15 text-moss"
                >
                  <Check className="h-8 w-8" strokeWidth={2.4} />
                </motion.span>
                <h3 className="display mt-5 text-[1.5rem] text-ink">{t.booking.successTitle}</h3>
                <p className="mt-2 max-w-sm text-[0.86rem] leading-relaxed text-ink-soft">
                  {t.booking.successBody}
                </p>
                <a
                  href="tel:+8801772224281"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-ember px-5 py-2.5 text-[0.85rem] font-semibold text-[color:var(--on-ember)]"
                >
                  <Phone className="h-4 w-4" />
                  {t.booking.callNow} · 01772-224281
                </a>
                <p className="mt-5 text-[0.68rem] text-ink-faint">{t.booking.demoNote}</p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 text-[0.75rem] font-semibold text-ink-soft underline decoration-line underline-offset-4"
                >
                  {t.booking.close}
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="px-6 py-5" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                      {t.booking.name}
                    </span>
                    <input
                      ref={nameRef}
                      className={clsx(fieldClass, errors.name && 'border-ember')}
                      placeholder={t.booking.namePlaceholder}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && <span className="mt-1 block text-[0.68rem] text-ember">{errors.name}</span>}
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                      {t.booking.phone}
                    </span>
                    <input
                      className={clsx(fieldClass, errors.phone && 'border-ember')}
                      placeholder={t.booking.phonePlaceholder}
                      inputMode="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      aria-invalid={!!errors.phone}
                    />
                    {errors.phone && <span className="mt-1 block text-[0.68rem] text-ember">{errors.phone}</span>}
                  </label>
                </div>

                <label className="mt-4 block">
                  <span className="mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                    {t.booking.email}
                  </span>
                  <input
                    type="email"
                    className={fieldClass}
                    placeholder={t.booking.emailPlaceholder}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </label>

                <fieldset className="mt-4">
                  <legend className="mb-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                    {t.booking.type}
                  </legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {types.map((type) => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setForm({ ...form, type: type.id })}
                        aria-pressed={form.type === type.id}
                        className={clsx(
                          'rounded-xl border px-3 py-2 text-left text-[0.78rem] transition-all duration-300',
                          form.type === type.id
                            ? 'border-ember bg-ember-soft font-semibold text-ink'
                            : 'border-line text-ink-soft hover:border-ember/40',
                        )}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <label className="mt-4 block">
                  <span className="mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                    {t.booking.room}
                  </span>
                  <select
                    className={fieldClass}
                    value={form.room}
                    onChange={(e) => setForm({ ...form, room: e.target.value })}
                  >
                    <option value="">{t.booking.anyRoom}</option>
                    {accommodationsData.map((room) => (
                      <option key={room.id} value={room.id}>
                        {pick(room.nameEn, room.nameBn)}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <label className="block">
                    <span className="mb-1.5 block text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-ink-faint">
                      {t.booking.checkIn}
                    </span>
                    <input
                      type="date"
                      className={fieldClass}
                      value={form.checkIn}
                      onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-ink-faint">
                      {t.booking.checkOut}
                    </span>
                    <input
                      type="date"
                      className={fieldClass}
                      value={form.checkOut}
                      onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-ink-faint">
                      {t.booking.adults}
                    </span>
                    <input
                      type="number"
                      min="1"
                      className={fieldClass}
                      value={form.adults}
                      onChange={(e) => setForm({ ...form, adults: e.target.value })}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-ink-faint">
                      {t.booking.children}
                    </span>
                    <input
                      type="number"
                      min="0"
                      className={fieldClass}
                      value={form.children}
                      onChange={(e) => setForm({ ...form, children: e.target.value })}
                    />
                  </label>
                </div>

                <label className="mt-4 block">
                  <span className="mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                    {t.booking.notes}
                  </span>
                  <textarea
                    rows={2}
                    className={clsx(fieldClass, 'resize-none')}
                    placeholder={t.booking.notesPlaceholder}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  />
                </label>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <MagneticButton
                    type="submit"
                    size="lg"
                    className="w-full sm:w-auto"
                    disabled={sending}
                    icon={<ArrowUpRight className="h-4 w-4" />}
                  >
                    {sending ? t.booking.sending : t.booking.submit}
                  </MagneticButton>
                  <a
                    href="tel:+8801772224281"
                    className="inline-flex items-center justify-center gap-2 text-[0.8rem] font-semibold text-ink-soft transition-colors hover:text-ember"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {t.booking.callNow} · 01772-224281
                  </a>
                </div>
                <p className="mt-4 text-[0.66rem] leading-relaxed text-ink-faint">{t.booking.demoNote}</p>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
