import type { ImageMetadata } from 'astro';

// Every photo in src/assets/photos/ can be referenced by file name from the
// data files. Only photos actually used on a page end up in the build.
const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/photos/*.{jpg,jpeg,png,webp}',
  { eager: true },
);

export interface PhotoRef {
  file: string;
  alt: string;
  position?: string;
}

export function getPhoto(file: string): ImageMetadata {
  const match = files[`/src/assets/photos/${file}`];
  if (!match) {
    throw new Error(`Photo "${file}" not found. Put it in src/assets/photos/ and check the spelling.`);
  }
  return match.default;
}
