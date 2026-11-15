import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { Reveal } from '../ui/Reveal.tsx';

/**
 * A ledger, not a testimonial wall. Every claim is something a guest can
 * physically check at the desk or read on the VAT invoice.
 */
export const TrustLedger: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { t } = useLanguage();

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-paper-2/70">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--line) 1px, transparent 1px), linear-gradient(to bottom, var(--line) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(80% 70% at 80% 0%, #000, transparent 75%)',
        }}
      />

      <div className="relative flex items-center justify-between gap-4 border-b border-line px-5 py-4 md:px-7">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-4 w-4 text-moss" />
          <span className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-ink-faint">
            Property record · Ref CNB-25
          </span>
        </div>
        <span className="hidden rounded-full border border-moss/40 px-2.5 py-1 text-[0.55rem] font-bold uppercase tracking-[0.16em] text-moss sm:inline">
          Verifiable at desk
        </span>
      </div>

      <div className="relative divide-y divide-line">
        {t.trust.ledger.map((row, i) => (
          <Reveal
            key={row.label}
            delay={i * 0.04}
            className="group grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 px-5 py-4 transition-colors duration-300 hover:bg-ember-soft/40 md:grid-cols-[7rem_1fr_auto] md:px-7"
          >
            <span className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-faint">
              {row.label}
            </span>
            <span className="col-span-2 order-3 flex items-baseline gap-2 md:order-none md:col-span-1">
              <span className="hidden h-px flex-1 bg-line md:block" aria-hidden />
              <span className="text-[0.76rem] leading-relaxed text-ink-soft">{row.note}</span>
            </span>
            <span className="order-2 font-display text-[1.05rem] leading-none text-ink md:order-none">
              {row.value}
            </span>
          </Reveal>
        ))}
      </div>

      {!compact && (
        <div className="relative flex items-start gap-2 border-t border-line px-5 py-4 text-[0.72rem] leading-relaxed text-ink-faint md:px-7">
          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-ember" aria-hidden />
          {t.common.verifyNote}
        </div>
      )}
    </div>
  );
};
