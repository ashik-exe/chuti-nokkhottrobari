import React from 'react';
import { clsx } from 'clsx';
import { Reveal } from './Reveal.tsx';

type SectionHeadProps = {
  eyebrow?: string;
  title: React.ReactNode;
  lede?: string;
  align?: 'left' | 'center';
  action?: React.ReactNode;
  className?: string;
  /** Heading level — pages use h1, in-page sections use h2. */
  as?: 'h1' | 'h2';
};

export const SectionHead: React.FC<SectionHeadProps> = ({
  eyebrow,
  title,
  lede,
  align = 'left',
  action,
  className,
  as: Heading = 'h2',
}) => (
  <div
    className={clsx(
      'flex flex-col gap-6 md:flex-row md:items-end md:justify-between',
      align === 'center' && 'md:flex-col md:items-center',
      className,
    )}
  >
    <div className={clsx('max-w-2xl', align === 'center' && 'text-center')}>
      {eyebrow && (
        <Reveal className="mb-4">
          <div
            className={clsx(
              'flex items-center gap-3',
              align === 'center' && 'justify-center',
            )}
          >
            <span className="h-px w-8 bg-ember/60" aria-hidden />
            <span className="eyebrow">{eyebrow}</span>
          </div>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <Heading className="display text-[clamp(1.85rem,4.2vw,3.25rem)] text-ink">{title}</Heading>
      </Reveal>
      {lede && (
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft text-pretty">
            {lede}
          </p>
        </Reveal>
      )}
    </div>
    {action && <Reveal delay={0.15} className="shrink-0">{action}</Reveal>}
  </div>
);
