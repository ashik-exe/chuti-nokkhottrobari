import React, { useState } from 'react';
import { clsx } from 'clsx';
import { imageEntry, largest, lqip, srcSet } from '../../lib/media.ts';

type PictureProps = {
  src: string;
  alt: string;
  /** Responsive sizes attribute. Defaults to a full-bleed hero. */
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** object-position, e.g. 'center 30%' */
  focus?: string;
  /** Apply a subtle blur-up from the generated 24px LQIP. */
  blurUp?: boolean;
  /**
   * Fill the nearest positioned ancestor. Uses an inline position so it can
   * never be overridden by Tailwind's positional class ordering.
   */
  fill?: boolean;
  onClick?: () => void;
};

/**
 * Art-directed responsive image.
 * Ships AVIF → WebP → original JPEG fallback, with an LQIP backdrop so the
 * frame never flashes empty on a slow connection.
 */
export const Picture: React.FC<PictureProps> = ({
  src,
  alt,
  sizes = '100vw',
  className,
  imgClassName,
  priority = false,
  focus = 'center',
  blurUp = true,
  fill = false,
  onClick,
}) => {
  const [loaded, setLoaded] = useState(false);
  const entry = imageEntry(src);
  const placeholder = blurUp ? lqip(src) : undefined;
  const fallback = entry ? largest(src, 'webp') : src;

  return (
    <span
      className={clsx('block overflow-hidden', className)}
      style={{
        position: fill ? 'absolute' : 'relative',
        inset: fill ? 0 : undefined,
      }}
    >
      {placeholder && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 scale-105 bg-cover bg-center blur-xl transition-opacity duration-700"
          style={{
            backgroundImage: `url("${placeholder}")`,
            opacity: loaded ? 0 : 1,
          }}
        />
      )}
      <picture>
        {entry?.sources.avif?.length ? (
          <source type="image/avif" srcSet={srcSet(src, 'avif')} sizes={sizes} />
        ) : null}
        {entry?.sources.webp?.length ? (
          <source type="image/webp" srcSet={srcSet(src, 'webp')} sizes={sizes} />
        ) : null}
        <img
          src={fallback}
          alt={alt}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setLoaded(true)}
          onClick={onClick}
          style={{ objectPosition: focus }}
          className={clsx(
            'relative h-full w-full object-cover transition-opacity duration-700',
            loaded ? 'opacity-100' : 'opacity-0',
            imgClassName,
          )}
        />
      </picture>
    </span>
  );
};
