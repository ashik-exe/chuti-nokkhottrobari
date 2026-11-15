import React from 'react';
import { clsx } from 'clsx';

type MarqueeProps = {
  items: string[];
  /** seconds for a full loop */
  speed?: number;
  className?: string;
  separator?: React.ReactNode;
  reverse?: boolean;
};

/**
 * Kinetic editorial divider. Two identical tracks translate -50% so the seam
 * is invisible; hover pauses it so the words stay readable.
 */
export const Marquee: React.FC<MarqueeProps> = ({
  items,
  speed = 38,
  className,
  separator,
  reverse = false,
}) => {
  const track = (
    <div className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <React.Fragment key={`${item}-${i}`}>
          <span className="whitespace-nowrap px-5 font-display text-[clamp(0.95rem,1.5vw,1.15rem)] italic text-ink-soft">
            {item}
          </span>
          <span aria-hidden className="text-[0.7rem] text-ember">
            {separator ?? '✦'}
          </span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div
      className={clsx('group relative overflow-hidden py-3.5 mask-fade-x', className)}
      aria-hidden
    >
      <div
        className="flex w-max items-center animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={{
          animationDuration: `${speed}s`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        {track}
        {track}
      </div>
    </div>
  );
};
