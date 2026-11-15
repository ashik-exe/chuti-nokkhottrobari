import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CalendarDays, Users } from 'lucide-react';
import { clsx } from 'clsx';
import { useLanguage } from '../context/LanguageContext.tsx';
import { type EnquiryIntent } from './EnquiryModal.tsx';

type Props = { onEnquire: (intent: EnquiryIntent) => void };

/**
 * The one-line planner under the hero. Three intents, three field sets,
 * no fake availability — it hands straight to the reservations desk.
 */
export const QuickBar: React.FC<Props> = ({ onEnquire }) => {
  const { t, language } = useLanguage();
  const [tab, setTab] = useState<'night' | 'day' | 'event'>('night');
  const [date, setDate] = useState('');
  const [nights, setNights] = useState('1');
  const [guests, setGuests] = useState(tab === 'night' ? '2' : '10');
  const [shift, setShift] = useState<'morning' | 'evening'>('morning');

  const tabs = [
    { id: 'night' as const, label: t.quickBar.tabs.night },
    { id: 'day' as const, label: t.quickBar.tabs.day },
    { id: 'event' as const, label: t.quickBar.tabs.event },
  ];

  const hint =
    tab === 'night' ? t.quickBar.hint : tab === 'day' ? t.quickBar.dayHint : t.quickBar.eventHint;

  const intent: EnquiryIntent = tab === 'night' ? 'stay' : tab === 'day' ? 'dayOut' : 'conference';

  return (
    <div className="relative z-20 mx-auto w-full max-w-[46rem]">
      {/* Phones get one clean action — no half-filled form squeezed into 375px. */}
      <button
        type="button"
        onClick={() => onEnquire('stay')}
        className="flex w-full items-center justify-center gap-2.5 rounded-full border border-white/20 bg-[#0b1021]/78 px-6 py-4 text-[0.95rem] font-semibold text-[#fdf8ee] backdrop-blur-xl transition-colors duration-300 active:bg-[#0b1021]/90 md:hidden"
      >
        {t.nav.reserve}
        <ArrowRight className="h-4 w-4 text-[#f3ca86]" />
      </button>

      <div className="hidden overflow-hidden rounded-[1.4rem] border border-line bg-[color:color-mix(in_srgb,var(--paper)_82%,transparent)] shadow-card backdrop-blur-xl md:block">
        <div className="flex border-b border-line">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setGuests(item.id === 'night' ? '2' : '10');
              }}
              aria-pressed={tab === item.id}
              className={clsx(
                'relative flex-1 py-3.5 text-[0.78rem] font-semibold transition-colors duration-300',
                tab === item.id ? 'text-ink' : 'text-ink-faint hover:text-ink-soft',
              )}
            >
              {tab === item.id && (
                <motion.span
                  layoutId="quickbar-tab"
                  className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-ember"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              {item.label}
            </button>
          ))}
        </div>

        <div className="grid gap-2 p-4 sm:grid-cols-[1.3fr_0.8fr_0.8fr_auto] sm:items-end sm:gap-4">
          <label className="block">
            <span className="mb-1 flex items-center gap-1.5 px-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-faint">
              <CalendarDays className="h-3 w-3" />
              {t.quickBar.date}
            </span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-lg bg-transparent px-1 py-1.5 text-[0.86rem] font-medium text-ink outline-none focus:bg-ember-soft"
            />
          </label>

          <label className="block">
            <span className="mb-1 block px-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-faint">
              {tab === 'night' ? t.quickBar.nights : t.common.perShift.replace('/', '')}
            </span>
            <select
              value={tab === 'night' ? nights : shift}
              onChange={(e) =>
                tab === 'night' ? setNights(e.target.value) : setShift(e.target.value as 'morning' | 'evening')
              }
              className="w-full rounded-lg bg-transparent px-1 py-1.5 text-[0.86rem] font-medium text-ink outline-none focus:bg-ember-soft"
            >
              {tab === 'night' ? (
                ['1', '2', '3'].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))
              ) : (
                <>
                  <option value="morning">{language === 'bn' ? 'সকাল' : 'Morning'}</option>
                  <option value="evening">{language === 'bn' ? 'সন্ধ্যা' : 'Evening'}</option>
                </>
              )}
            </select>
          </label>

          <label className="block">
            <span className="mb-1 flex items-center gap-1.5 px-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-faint">
              <Users className="h-3 w-3" />
              {t.quickBar.guests}
            </span>
            <input
              type="number"
              min={tab === 'night' ? 1 : 10}
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full rounded-lg bg-transparent px-1 py-1.5 text-[0.86rem] font-medium text-ink outline-none focus:bg-ember-soft"
            />
          </label>

          <button
            type="button"
            onClick={() => onEnquire(intent)}
            className="group flex items-center justify-center gap-1.5 rounded-xl bg-ink px-4 py-2.5 text-[0.8rem] font-semibold text-paper transition-colors duration-300 hover:bg-ember"
          >
            {t.quickBar.submit}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>

        <p className="border-t border-line px-4 py-2 text-[0.66rem] leading-relaxed text-ink-faint">
          {hint}
        </p>
      </div>
    </div>
  );
};
