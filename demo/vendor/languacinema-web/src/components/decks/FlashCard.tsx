'use client';

import React, { useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

const SWIPE_DISTANCE = 90;
const TAP_SLOP = 8;

/**
 * A card with two faces that turns over on the Y axis. Both faces share one grid cell, so
 * the card is as tall as its taller face and nothing jumps when it turns. With reduced
 * motion the global CSS makes the turn instant.
 *
 * Once `swipeable`, dragging the card sideways past a threshold calls `onSwipe` with the
 * physical direction; a tap (no drag) calls `onTap`.
 */
export function FlashCard({
  flipped,
  front,
  back,
  onTap,
  swipeable,
  onSwipe,
  className,
}: {
  flipped: boolean;
  front: ReactNode;
  back: ReactNode;
  onTap?: () => void;
  swipeable?: boolean;
  onSwipe?: (direction: 'left' | 'right') => void;
  className?: string;
}) {
  const [dragX, setDragX] = useState(0);
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const moved = useRef(false);

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button, a, input, textarea, video, iframe, [data-no-swipe]')) return;
    start.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    moved.current = false;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const s = start.current;
    if (!s || s.id !== e.pointerId) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (!moved.current && Math.hypot(dx, dy) > TAP_SLOP) {
      moved.current = true;
      if (swipeable && Math.abs(dx) > Math.abs(dy)) (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    }
    if (swipeable && moved.current) setDragX(dx);
  };
  const end = (e: React.PointerEvent, cancelled = false) => {
    const s = start.current;
    if (!s || s.id !== e.pointerId) return;
    start.current = null;
    const dx = e.clientX - s.x;
    setDragX(0);
    if (cancelled) return;
    if (!moved.current) onTap?.();
    else if (swipeable && Math.abs(dx) >= SWIPE_DISTANCE) onSwipe?.(dx > 0 ? 'right' : 'left');
  };

  const tilt = Math.max(-8, Math.min(8, dragX / 20));
  const towards = Math.abs(dragX) >= SWIPE_DISTANCE ? (dragX > 0 ? 'right' : 'left') : null;

  return (
    <div
      className={cn('w-full select-none touch-pan-y', className)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={(e) => end(e)}
      onPointerCancel={(e) => end(e, true)}
      data-swipe={towards ?? undefined}
    >
      <div
        className={cn('perspective transition-transform', dragX === 0 ? 'duration-200' : 'duration-0')}
        style={{ transform: dragX ? `translateX(${dragX}px) rotate(${tilt}deg)` : undefined }}
      >
        <div
          className={cn(
            'preserve-3d relative grid transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] [&>*]:[grid-area:1/1]',
            flipped && 'rotate-y-180'
          )}
        >
          <Face hidden={flipped} onActivate={onTap}>
            {front}
          </Face>
          <Face back hidden={!flipped} onActivate={onTap}>
            {back}
          </Face>
        </div>
      </div>
    </div>
  );
}

function Face({
  back,
  hidden,
  onActivate,
  children,
}: {
  back?: boolean;
  hidden: boolean;
  onActivate?: () => void;
  children: ReactNode;
}) {
  return (
    <section
      aria-hidden={hidden || undefined}
      // The hidden face must not be reachable by keyboard while it faces away.
      inert={hidden || undefined}
      className={cn(
        'backface-hidden flex min-h-[19rem] flex-col rounded-3xl border bg-card p-6 text-card-foreground shadow-lift sm:min-h-[21rem] sm:p-8',
        back && 'rotate-y-180',
        onActivate && 'cursor-pointer'
      )}
    >
      {children}
    </section>
  );
}
