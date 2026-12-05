'use client';

import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { mediaUrl } from '@/lib/config';
import { cn } from '@/lib/utils';
import { contentProps } from '@/lib/languages';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import type { DisplayMedia } from '@/types';

const isVideo = (m: DisplayMedia) => m.role === 'video' || m.mimeType.startsWith('video/');

/**
 * The pictures and clips of a word or sentence, as a row of thumbnails (only when there are some).
 * Opening one shows it large, with previous/next (buttons and arrow keys, mirrored in RTL).
 */
export function MediaStrip({ media, title, languageCode, className }: { media: DisplayMedia[]; title: string; languageCode?: string; className?: string }) {
  const t = useTranslations('vocabulary.word.media');
  const [viewer, setViewer] = useState<number | null>(null);
  const items = media.filter((m) => m.url && (m.role === 'image' || m.role === 'video'));
  if (items.length === 0) return null;

  return (
    <>
      <ul className={cn('flex gap-3 overflow-x-auto pb-1', className)} aria-label={t('choose')}>
        {items.map((m, i) => (
          <li key={m.id} className="shrink-0">
            <button
              type="button"
              onClick={() => setViewer(i)}
              aria-label={t('item', { index: i + 1 })}
              className="group relative block h-24 w-32 overflow-hidden rounded-xl bg-muted ring-1 ring-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-28 sm:w-40"
            >
              {isVideo(m) ? (
                <>
                  <video src={mediaUrl(m.url)} className="h-full w-full object-cover" muted playsInline preload="metadata" aria-hidden />
                  <span className="absolute inset-0 grid place-items-center bg-cinema/30" aria-hidden>
                    <Play className="h-7 w-7 fill-white text-white" />
                  </span>
                </>
              ) : (
                <img src={mediaUrl(m.url)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform group-hover:scale-105" />
              )}
            </button>
          </li>
        ))}
      </ul>
      <MediaViewer media={items} index={viewer} onIndex={setViewer} title={title} languageCode={languageCode} />
    </>
  );
}

function MediaViewer({
  media,
  index,
  onIndex,
  title,
  languageCode,
}: {
  media: DisplayMedia[];
  index: number | null;
  onIndex: (i: number | null) => void;
  title: string;
  languageCode?: string;
}) {
  const t = useTranslations('vocabulary.word.media');
  const open = index !== null;
  const item = index !== null ? media[index] : undefined;
  const many = media.length > 1;
  const step = (d: number) => index !== null && onIndex((index + d + media.length) % media.length);

  useEffect(() => {
    if (!open || !many) return;
    const onKey = (e: KeyboardEvent) => {
      const rtl = document.documentElement.dir === 'rtl';
      if (e.key === 'ArrowRight') step(rtl ? -1 : 1);
      else if (e.key === 'ArrowLeft') step(rtl ? 1 : -1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  return (
    <Dialog
      open={open}
      onClose={() => onIndex(null)}
      title={<span {...contentProps(languageCode)}>{title}</span>}
      description={many && index !== null ? t('position', { current: index + 1, total: media.length }) : undefined}
      size="lg"
      footer={
        many ? (
          <div className="flex w-full justify-between">
            <Button variant="outline" onClick={() => step(-1)}>
              <ChevronLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
              {t('previous')}
            </Button>
            <Button variant="outline" onClick={() => step(1)}>
              {t('next')}
              <ChevronRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
            </Button>
          </div>
        ) : undefined
      }
    >
      {item && (
        <div className="grid place-items-center pb-3">
          {isVideo(item) ? (
            <video key={item.id} src={mediaUrl(item.url)} controls autoPlay className="max-h-[65vh] w-full rounded-xl bg-cinema" />
          ) : (
            <img src={mediaUrl(item.url)} alt={title} className="max-h-[65vh] max-w-full rounded-xl object-contain" />
          )}
        </div>
      )}
    </Dialog>
  );
}
