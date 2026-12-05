'use client';

import React, { useState, type ReactNode } from 'react';
import { Play } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';

type Shape = 'video' | 'book';

const ASPECT: Record<Shape, string> = { video: 'aspect-video', book: 'aspect-[2/3]' };

/**
 * One film, video or book in a Watch & read grid: the whole card is a link (keyboard and
 * screen-reader friendly), the picture on a dark "screen", the title and a quiet meta line.
 */
export function MediaCard({
  href,
  title,
  image,
  fallbackImage,
  placeholderIcon,
  shape = 'video',
  corner,
  overlay,
  meta,
  footer,
  titleProps,
  actionIcon,
}: {
  href: string;
  title: string;
  image?: string | null;
  /** Tried once if `image` fails to load. */
  fallbackImage?: string | null;
  placeholderIcon: ReactNode;
  shape?: Shape;
  /** Badge in the top end corner of the picture. */
  corner?: ReactNode;
  /** Small label at the bottom end of the picture (duration). */
  overlay?: ReactNode;
  meta?: ReactNode;
  footer?: ReactNode;
  /** lang/dir of the title (content language). */
  titleProps?: { lang?: string; dir: 'ltr' | 'rtl' | 'auto' };
  /** Shown on hover over the picture; a play button by default. */
  actionIcon?: ReactNode;
}) {
  const [src, setSrc] = useState(image || fallbackImage || null);
  const [failed, setFailed] = useState(false);
  return (
    <Link href={href} className="group block rounded-2xl focus-visible:outline-none">
      <Card interactive className="flex h-full flex-col overflow-hidden group-focus-visible:ring-2 group-focus-visible:ring-ring">
        <div className={cn('relative overflow-hidden bg-cinema', ASPECT[shape])}>
          {src && !failed ? (
            <img
              src={src}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              onError={() => {
                if (fallbackImage && src !== fallbackImage) setSrc(fallbackImage);
                else setFailed(true);
              }}
            />
          ) : (
            <div className="grid h-full w-full place-items-center bg-gradient-to-br from-cinema to-primary/40 text-white/50 [&_svg]:h-10 [&_svg]:w-10" aria-hidden>
              {placeholderIcon}
            </div>
          )}
          {corner && <div className="absolute end-2 top-2 flex gap-1">{corner}</div>}
          {overlay && (
            <span dir="ltr" className="absolute bottom-2 end-2 rounded-md bg-black/75 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-white">
              {overlay}
            </span>
          )}
          <span
            className="absolute inset-0 grid place-items-center bg-black/0 opacity-0 transition duration-200 group-hover:bg-black/30 group-hover:opacity-100 group-focus-visible:bg-black/30 group-focus-visible:opacity-100"
            aria-hidden
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-white/95 text-cinema shadow-lift [&_svg]:h-5 [&_svg]:w-5">
              {actionIcon ?? <Play className="h-5 w-5 translate-x-px fill-current" />}
            </span>
          </span>
        </div>
        <div className="flex flex-1 flex-col p-4">
          <h3 className="line-clamp-2 text-start font-semibold leading-snug transition-colors group-hover:text-primary">
            <bdi {...(titleProps ?? { dir: 'auto' as const })}>{title}</bdi>
          </h3>
          {meta && <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">{meta}</div>}
          {footer && <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-3">{footer}</div>}
        </div>
      </Card>
    </Link>
  );
}

export function MediaGrid({ shape = 'video', children, className }: { shape?: Shape; children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'grid gap-4 sm:gap-6',
        shape === 'book' ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
        className
      )}
    >
      {children}
    </div>
  );
}

export function MediaGridSkeleton({ shape = 'video', count = 8, label }: { shape?: Shape; count?: number; label: string }) {
  return (
    <div role="status" aria-label={label}>
      <MediaGrid shape={shape}>
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border bg-card">
            <Skeleton className={cn('rounded-none', ASPECT[shape])} />
            <div className="space-y-2 p-4">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
        ))}
      </MediaGrid>
    </div>
  );
}
