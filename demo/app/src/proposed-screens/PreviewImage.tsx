// Proposed (LX-04, LX Design Audit v1): a preview-only image adapter. Lesson JSON keeps the app's
// image descriptor ({id, aspect, brief, characters}); demo/assets/images/manifest.json maps an id to
// a file, embedded by build_preview.mjs. Replacing artwork changes the mapping, never the lesson.
// An id without a file renders nothing (owner decision 29 Nov 2026): decorative pictures collapse
// without leaving space, on every screen, including the app's own (via the course-ui shim). The
// reviewer drawer lists each picture's status. No answer ever depends on a picture; a future
// required visual stimulus must carry an equivalent text fallback.
// Reviewers can switch every picture off with ?images=off in the URL, to check the fallbacks.
import React from 'react';
import { useTranslations, useFormatter } from 'next-intl';
import type { LcImage } from '@/types/course';
import { useSpeakerName } from '@/components/course-player/castNames';
import { cn } from '@/lib/utils';
import assets from '../generated/image-assets.json';

const ASSETS = assets as { files: Record<string, string>; ids: Record<string, { file?: string; emoji?: string; status: string }> };

const imagesOff = (): boolean => {
  try {
    return new URLSearchParams(window.location.search).get('images') === 'off';
  } catch {
    return false;
  }
};

/**
 * The embedded file (or native emoji, e.g. a flag) for an image id, or null (unmapped, or pictures
 * switched off).
 */
export function imageAsset(id: string | null | undefined): { src?: string; emoji?: string; status: string } | null {
  if (!id || imagesOff()) return null;
  const entry = ASSETS.ids[id];
  if (!entry) return null;
  if (entry.emoji) return { emoji: entry.emoji, status: entry.status };
  const src = entry.file && ASSETS.files[entry.file];
  return src ? { src, status: entry.status } : null;
}

/** "Illustration of Maya and Leo", as the app labels its pictures. */
export function useImageLabel(): (image: LcImage) => string {
  const t = useTranslations('lesson.player');
  const format = useFormatter();
  const speakerName = useSpeakerName();
  return (image) => {
    const names = image.characters.map(speakerName);
    return names.length ? t('illustrationOf', { names: format.list(names, { type: 'conjunction' }) }) : t('illustration');
  };
}

/** The picture, when its file exists. `decorative` pictures are hidden from screen readers. */
export const AssetImage: React.FC<{ image: LcImage; src?: string; emoji?: string; status: string; className?: string; decorative?: boolean; label?: string }> = ({
  image,
  src,
  emoji,
  status,
  className,
  decorative = false,
  label,
}) => {
  const labelOf = useImageLabel();
  if (emoji)
    return (
      <span
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : (label ?? labelOf(image))}
        aria-hidden={decorative || undefined}
        data-image-id={image.id}
        data-image-status={status}
        data-image-emoji=""
        className={cn('grid w-full max-w-full place-items-center rounded-3xl bg-muted/60 leading-none', image.aspect === '1:1' ? 'mx-auto aspect-square max-w-[16rem] text-[7rem]' : 'aspect-[3/2] text-[7rem]', className)}
        style={{ fontFamily: '"Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif' }}
      >
        {emoji}
      </span>
    );
  return (
    <img
      src={src}
      alt={decorative ? '' : (label ?? labelOf(image))}
      aria-hidden={decorative || undefined}
      data-image-id={image.id}
      data-image-status={status}
      className={cn('block w-full max-w-full rounded-3xl bg-muted object-cover', image.aspect === '1:1' ? 'mx-auto aspect-square max-w-[16rem]' : 'aspect-[3/2]', className)}
    />
  );
};

/**
 * New components' picture: the file, or nothing (owner decision 29 Nov 2026: a missing decorative
 * picture collapses without leaving space). The required text (scene label, cue, facts) is always
 * rendered outside the picture, so nothing is lost; reviewers see the missing status in the drawer.
 */
export const PreviewImage: React.FC<{ image: LcImage | null | undefined; className?: string; label?: string }> = ({ image, className, label }) => {
  if (!image) return null;
  const asset = imageAsset(image.id);
  return asset ? <AssetImage image={image} src={asset.src} emoji={asset.emoji} status={asset.status} className={className} label={label} /> : null;
};

/** Every image descriptor in a screen (any depth), for the reviewer drawer's picture status. */
export function imagesIn(value: unknown, out: LcImage[] = []): LcImage[] {
  if (Array.isArray(value)) value.forEach((v) => imagesIn(v, out));
  else if (value && typeof value === 'object') {
    const v = value as Record<string, unknown>;
    if (typeof v.id === 'string' && typeof v.brief === 'string' && Array.isArray(v.characters)) out.push(v as unknown as LcImage);
    else Object.values(v).forEach((x) => imagesIn(x, out));
  }
  return out;
}

/** "temporary" / "missing" for a reviewer, never shown to learners. */
export const imageStatus = (id: string): string => ASSETS.ids[id]?.status ?? 'missing';

/** A small square picture (56–80px) next to required text; nothing when the file is missing. */
export const Thumbnail: React.FC<{ image: LcImage | null | undefined; decorative?: boolean; className?: string }> = ({ image, decorative = false, className }) => {
  const asset = imageAsset(image?.id);
  if (!image || !asset) return null;
  return (
    <AssetImage
      image={image}
      src={asset.src}
      emoji={asset.emoji}
      status={asset.status}
      decorative={decorative}
      className={cn('m-0 aspect-square h-16 w-16 max-w-none shrink-0 rounded-xl text-[2.6rem] sm:h-[4.5rem] sm:w-[4.5rem]', className)}
    />
  );
};
