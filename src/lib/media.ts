import manifest from '../data/image-manifest.json';

export type SourceVariant = { w: number; src: string; bytes: number };

export type ImageEntry = {
  key: string;
  width: number;
  height: number;
  lqip?: string;
  sources: {
    avif?: SourceVariant[];
    webp?: SourceVariant[];
  };
};

const IMAGES = manifest as unknown as Record<string, ImageEntry>;

export const slugify = (file: string): string =>
  file
    .replace(/^.*\//, '')
    .replace(/\.(jpe?g|png|webp|avif)$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Look up the generated responsive ladder for any repo image path. */
export function imageEntry(src: string): ImageEntry | undefined {
  return IMAGES[slugify(src)];
}

/** Build a comma-separated srcset string for one format. */
export function srcSet(src: string, format: 'avif' | 'webp'): string {
  const entry = imageEntry(src);
  if (!entry) return '';
  return (entry.sources[format] ?? []).map((v) => `${v.src} ${v.w}w`).join(', ');
}

/** Largest available variant — useful for the lightbox. */
export function largest(src: string, format: 'avif' | 'webp' = 'webp'): string {
  const entry = imageEntry(src);
  const list = entry?.sources[format];
  if (!list?.length) return src;
  return list[list.length - 1].src;
}

export function lqip(src: string): string | undefined {
  return imageEntry(src)?.lqip;
}

export function intrinsicRatio(src: string): number | undefined {
  const entry = imageEntry(src);
  if (!entry?.width || !entry?.height) return undefined;
  return entry.width / entry.height;
}

/** Every optimised key, handy for preloading / build-time checks. */
export const imageKeys = Object.keys(IMAGES);
