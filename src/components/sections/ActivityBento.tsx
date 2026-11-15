import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { clsx } from 'clsx';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { Picture } from '../ui/Picture.tsx';
import { Reveal } from '../ui/Reveal.tsx';

type Tile = {
  key: 'pool' | 'boats' | 'dining' | 'heritage' | 'games' | 'night';
  image: string;
  span: string;
  height: string;
  position?: string;
};

/**
 * Authentic resort photography only. The two 1900×200 banner strips in the
 * source archive are deliberately not used; the pool and boating tiles use
 * real poolside and lakeside frames instead.
 */
const TILES: Tile[] = [
  { key: 'pool', image: '/images/resort/event-poolside-party.jpg', span: 'md:col-span-3 md:row-span-2', height: 'min-h-[300px] md:min-h-[460px]', position: 'center 42%' },
  { key: 'boats', image: '/images/resort/lake-walkway-cottages.jpg', span: 'md:col-span-3', height: 'min-h-[210px]', position: 'center 55%' },
  { key: 'dining', image: '/images/resort/dining-waterside-restaurant.jpg', span: 'md:col-span-3', height: 'min-h-[210px]' },
  { key: 'heritage', image: '/images/resort/serene-resort-pathway.jpg', span: 'md:col-span-2', height: 'min-h-[230px]' },
  { key: 'games', image: '/images/resort/recreation-billiards.jpg', span: 'md:col-span-2', height: 'min-h-[230px]' },
  { key: 'night', image: '/images/resort/water-reflections-twilight.jpg', span: 'md:col-span-2', height: 'min-h-[230px]' },
];

export const ActivityBento: React.FC<{ onEnquire?: () => void }> = ({ onEnquire }) => {
  const { t } = useLanguage();

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
      {TILES.map((tile, i) => {
        const copy = t.experiences.tiles[tile.key];
        const big = tile.key === 'pool';
        return (
          <Reveal
            key={tile.key}
            delay={i * 0.05}
            className={clsx('group relative overflow-hidden rounded-[1.4rem]', tile.span)}
          >
            <button
              type="button"
              onClick={onEnquire}
              className={clsx(
                'relative block w-full overflow-hidden text-left',
                tile.height,
                'focus-visible:outline-none',
              )}
            >
              <Picture
                src={tile.image}
                alt={copy.title}
                fill
                focus={tile.position}
                sizes={big ? '(min-width:768px) 50vw, 100vw' : '(min-width:768px) 33vw, 100vw'}
                className="h-full w-full"
                imgClassName="h-full w-full transition-transform duration-[1100ms] ease-silk group-hover:scale-[1.06]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#070a14]/85 via-[#070a14]/25 to-transparent" />
              <span className="absolute inset-0 bg-ember/0 transition-colors duration-500 group-hover:bg-ember/10" />

              <span className="absolute inset-x-0 bottom-0 flex flex-col p-5">
                <span className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur-md">
                  <span className="h-1 w-1 rounded-full bg-[#f3ca86]" />
                  {copy.tag}
                </span>
                <span
                  className={clsx(
                    'font-display leading-tight text-white',
                    big ? 'text-[clamp(1.5rem,3.4vw,2.4rem)]' : 'text-[1.2rem]',
                  )}
                >
                  {copy.title}
                </span>
                <span
                  className={clsx(
                    'mt-1 max-w-sm text-[0.8rem] leading-relaxed text-white/75 transition-all duration-500',
                    big
                      ? 'opacity-100'
                      : 'opacity-100 md:max-h-0 md:translate-y-1 md:overflow-hidden md:opacity-0 md:group-hover:max-h-24 md:group-hover:translate-y-0 md:group-hover:opacity-100',
                  )}
                >
                  {copy.body}
                </span>
              </span>

              <span className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-white/25 bg-white/10 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </Reveal>
        );
      })}
    </div>
  );
};
