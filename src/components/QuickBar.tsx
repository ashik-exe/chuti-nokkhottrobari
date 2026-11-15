import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Users,
} from 'lucide-react';
import { clsx } from 'clsx';
import { useLanguage } from '../context/LanguageContext.tsx';
import { type EnquiryIntent } from './EnquiryModal.tsx';

type Props = { onEnquire: (intent: EnquiryIntent) => void };

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/**
 * The planner that sits inside the hero frame. Three intents, custom date
 * picker and steppers — no browser chrome, no fake availability: it hands
 * straight to the reservations desk.
 */
export const QuickBar: React.FC<Props> = ({ onEnquire }) => {
  const { t, language } = useLanguage();
  const [tab, setTab] = useState<'night' | 'day' | 'event'>('night');
  const [date, setDate] = useState<Date | null>(null);
  const [nights, setNights] = useState(1);
  const [guests, setGuests] = useState(2);
  const [shift, setShift] = useState<'morning' | 'evening'>('morning');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [view, setView] = useState(() => startOfDay(new Date()));
  const pickerRef = useRef<HTMLDivElement>(null);

  const locale = language === 'bn' ? 'bn-BD' : 'en-GB';
  const minGuests = tab === 'night' ? 1 : 10;

  const tabs = [
    { id: 'night' as const, label: t.quickBar.tabs.night },
    { id: 'day' as const, label: t.quickBar.tabs.day },
    { id: 'event' as const, label: t.quickBar.tabs.event },
  ];

  const intent: EnquiryIntent = tab === 'night' ? 'stay' : tab === 'day' ? 'dayOut' : 'conference';

  const dateLabel = date
    ? new Intl.DateTimeFormat(locale, { weekday: 'short', month: 'short', day: 'numeric' }).format(date)
    : t.quickBar.datePlaceholder;

  const nightsLabel = `${nights} ${
    nights === 1 ? t.quickBar.nightUnit : t.quickBar.nightUnitPlural
  }`;

  useEffect(() => {
    if (!pickerOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!pickerRef.current?.contains(e.target as Node)) setPickerOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPickerOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [pickerOpen]);

  const changeTab = (id: 'night' | 'day' | 'event') => {
    setTab(id);
    setGuests(id === 'night' ? 2 : 10);
  };

  return (
    <div className="relative z-20 mx-auto w-full">
      {/* Phones: one clean action, no half-filled form in 375px. */}
      <button
        type="button"
        onClick={() => onEnquire('stay')}
        className="dock-cta flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-4 text-[0.95rem] font-semibold md:hidden"
      >
        {t.nav.reserve}
        <ArrowRight className="h-4 w-4" />
      </button>

      <div className="glass-dock hidden overflow-visible rounded-[1.25rem] md:block">
        {/* ---------------------------------------------------- Tab strip */}
        <div className="flex border-b border-white/10">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => changeTab(item.id)}
              aria-pressed={tab === item.id}
              className={clsx(
                'relative flex-1 py-3.5 text-[0.74rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300',
                tab === item.id ? 'text-[#f7edda]' : 'text-white/55 hover:text-white/85',
              )}
            >
              {item.label}
              {tab === item.id && (
                <motion.span
                  layoutId="dock-tab"
                  className="absolute inset-x-6 bottom-0 h-[2px] rounded-full bg-[#e8b86d]"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* ------------------------------------------------- Field set */}
        <div className="flex items-stretch gap-1 p-2.5">
          {/* Custom date trigger + popover */}
          <div ref={pickerRef} className="relative flex-1">
            <button
              type="button"
              onClick={() => setPickerOpen((v) => !v)}
              aria-haspopup="dialog"
              aria-expanded={pickerOpen}
              className="group flex w-full items-center gap-3 rounded-[0.85rem] px-3.5 py-2.5 text-left transition-colors duration-300 hover:bg-white/[0.06]"
            >
              <CalendarDays className="h-4 w-4 shrink-0 text-[#e8b86d]" />
              <span className="min-w-0">
                <span className="block text-[0.52rem] font-semibold uppercase tracking-[0.2em] text-white/45">
                  {t.quickBar.date}
                </span>
                <span
                  className={clsx(
                    'mt-0.5 block truncate text-[0.9rem] font-medium',
                    date ? 'text-[#f7edda]' : 'text-white/70',
                  )}
                >
                  {dateLabel}
                </span>
              </span>
            </button>

            {pickerOpen && (
              <DatePopover
                locale={locale}
                view={view}
                setView={setView}
                selected={date}
                onSelect={(d) => {
                  setDate(d);
                  setPickerOpen(false);
                }}
              />
            )}
          </div>

          <span aria-hidden className="dock-divide my-2 hidden w-px sm:block" />

          {tab === 'night' ? (
            <Stepper
              label={t.quickBar.nights}
              valueLabel={nightsLabel}
              onDec={() => setNights((n) => Math.max(1, n - 1))}
              onInc={() => setNights((n) => Math.min(7, n + 1))}
            />
          ) : (
            <div className="flex shrink-0 flex-col justify-center rounded-[0.85rem] px-3 py-2">
              <span className="text-[0.52rem] font-semibold uppercase tracking-[0.2em] text-white/45">
                {t.common.perShift.replace('/', '')}
              </span>
              <div className="mt-1 flex items-center gap-1">
                {(['morning', 'evening'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setShift(s)}
                    aria-pressed={shift === s}
                    className={clsx(
                      'rounded-full px-2.5 py-1 text-[0.72rem] font-medium transition-colors duration-300',
                      shift === s
                        ? 'bg-[#e8b86d] text-[#17110a]'
                        : 'text-white/70 hover:bg-white/10 hover:text-white',
                    )}
                  >
                    {s === 'morning' ? (language === 'bn' ? 'সকাল' : 'Morning') : language === 'bn' ? 'সন্ধ্যা' : 'Evening'}
                  </button>
                ))}
              </div>
            </div>
          )}

          <span aria-hidden className="dock-divide my-2 hidden w-px sm:block" />

          <Stepper
            label={t.quickBar.guests}
            icon={<Users className="h-4 w-4 text-[#e8b86d]" />}
            onDec={() => setGuests((g) => Math.max(minGuests, g - 1))}
            onInc={() => setGuests((g) => Math.min(40, g + 1))}
            valueLabel={`${guests} ${t.quickBar.guestUnit}`}
          />

          <button
            type="button"
            onClick={() => onEnquire(intent)}
            className="dock-cta group ml-1 inline-flex shrink-0 items-center justify-center gap-2 rounded-[0.85rem] px-5 py-3 text-[0.88rem] font-semibold transition-all duration-300 hover:brightness-108"
          >
            {t.quickBar.submit}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* ------------------------------------------------ Reassurance */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-5 py-2.5">
          <p className="text-[12px] leading-none text-white/[0.78]">{t.quickBar.deskNote}</p>
          <a
            href="tel:+8801772224281"
            className="text-[12px] font-semibold leading-none text-[#e8b86d] transition-colors hover:text-[#f3ca86]"
          >
            {t.quickBar.deskPhone}
          </a>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ Stepper */
const Stepper: React.FC<{
  label: string;
  valueLabel: string;
  onDec: () => void;
  onInc: () => void;
  icon?: React.ReactNode;
}> = ({ label, valueLabel, onDec, onInc, icon }) => (
  <div className="flex shrink-0 flex-col justify-center rounded-[0.85rem] px-3 py-2">
    <span className="text-[0.52rem] font-semibold uppercase tracking-[0.2em] text-white/45">{label}</span>
    <div className="mt-1 flex items-center gap-1.5">
      <button
        type="button"
        onClick={onDec}
        aria-label={`${label} −`}
        className="grid h-7 w-7 place-items-center rounded-full border border-white/25 text-white/85 transition-colors hover:border-[#e8b86d]/60 hover:text-[#e8b86d]"
      >
        <Minus className="h-3 w-3" />
      </button>
      <span className="flex min-w-[3.2rem] items-center justify-center gap-1 text-[0.9rem] font-medium text-[#f7edda]">
        {icon}
        {valueLabel}
      </span>
      <button
        type="button"
        onClick={onInc}
        aria-label={`${label} +`}
        className="grid h-7 w-7 place-items-center rounded-full border border-white/25 text-white/85 transition-colors hover:border-[#e8b86d]/60 hover:text-[#e8b86d]"
      >
        <Plus className="h-3 w-3" />
      </button>
    </div>
  </div>
);

/* --------------------------------------------------------------- Date picker */
const DatePopover: React.FC<{
  locale: string;
  view: Date;
  setView: (d: Date) => void;
  selected: Date | null;
  onSelect: (d: Date) => void;
}> = ({ locale, view, setView, selected, onSelect }) => {
  const today = startOfDay(new Date());

  const cells = useMemo(() => {
    const first = new Date(view.getFullYear(), view.getMonth(), 1);
    const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    const lead = first.getDay();
    const out: (Date | null)[] = Array.from({ length: lead }, () => null);
    for (let d = 1; d <= daysInMonth; d += 1) out.push(new Date(view.getFullYear(), view.getMonth(), d));
    while (out.length % 7 !== 0) out.push(null);
    return out;
  }, [view]);

  const weekdays = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(locale, { weekday: 'narrow' });
    return Array.from({ length: 7 }, (_, i) => fmt.format(new Date(2024, 0, 7 + i)));
  }, [locale]);

  const monthLabel = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(view);
  const shiftMonth = (delta: number) =>
    setView(new Date(view.getFullYear(), view.getMonth() + delta, 1));

  return (
    <div
      role="dialog"
      aria-label={monthLabel}
      className="absolute bottom-[calc(100%+64px)] left-0 z-40 w-[20.5rem] rounded-2xl border border-[#e8b86d]/35 bg-[#0a1020] p-3.5 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.95)] backdrop-blur-xl"
    >
      <div className="mb-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => shiftMonth(-1)}
          aria-label="Previous month"
          className="grid h-7 w-7 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-[0.86rem] font-semibold text-[#f7edda]">{monthLabel}</span>
        <button
          type="button"
          onClick={() => shiftMonth(1)}
          aria-label="Next month"
          className="grid h-7 w-7 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 pb-1">
        {weekdays.map((d, i) => (
          <span key={i} className="text-center text-[0.6rem] font-semibold uppercase tracking-wide text-white/55">
            {d}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((cell, i) => {
          if (!cell) return <span key={`x${i}`} />;
          const disabled = cell < today;
          const isSelected = selected?.toDateString() === cell.toDateString();
          const isToday = cell.toDateString() === today.toDateString();
          return (
            <button
              key={cell.toISOString()}
              type="button"
              disabled={disabled}
              aria-pressed={isSelected}
              onClick={() => onSelect(cell)}
              className={clsx(
                'grid h-9 w-full place-items-center rounded-lg text-[0.82rem] transition-colors duration-200',
                disabled && 'cursor-not-allowed text-white/35',
                !disabled && !isSelected && 'text-[#ece4d4] hover:bg-white/10 hover:text-white',
                isSelected && 'bg-[#e8b86d] font-semibold text-[#17110a]',
                isToday && !isSelected && 'ring-1 ring-inset ring-white/30',
              )}
            >
              {new Intl.DateTimeFormat(locale, { day: 'numeric' }).format(cell)}
            </button>
          );
        })}
      </div>
    </div>
  );
};
