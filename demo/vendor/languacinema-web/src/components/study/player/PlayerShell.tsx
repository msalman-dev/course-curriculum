'use client';

import React, { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslations } from 'next-intl';
import { ArrowLeft, Flame, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { LessonStreakContext } from '@/components/course-player/lessonSession';
import { cn } from '@/lib/utils';

/**
 * The frame every part-study player shares with the course player: a quiet sticky top bar
 * (close, progress, a streak badge from three first-try answers in a row) and one sticky
 * bottom call to action. Screens deep inside the player put their action in that bar with
 * <PlayerAction>, so there is exactly one way forward and it always sits in the same place.
 */

const FooterSlot = createContext<HTMLElement | null>(null);

/** First-try answers in a row from which the badge shows and the bar turns streak-coloured. */
export const STREAK_BADGE_FROM = 3;

export const PlayerShell: React.FC<{
  onExit: () => void;
  /** 0–100, or null to hide the bar (landing and end screens). */
  progress: number | null;
  /** First-try correct answers in a row in this session. */
  streak: number;
  /** Wider column for screens built around a video. */
  wide?: boolean;
  children: React.ReactNode;
}> = ({ onExit, progress, streak, wide, children }) => {
  const t = useTranslations('study');
  const [footer, setFooter] = useState<HTMLElement | null>(null);
  const width = wide ? 'max-w-2xl' : 'max-w-xl';
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur">
        <div className={cn('mx-auto flex w-full items-center gap-3 px-5 py-4', width)}>
          <button
            type="button"
            onClick={onExit}
            aria-label={t('player.exit')}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-muted/60 hover:text-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
          {progress !== null ? (
            <div
              className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted"
              role="progressbar"
              aria-label={t('player.progress')}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
            >
              <div
                className={cn(
                  'h-full rounded-full transition-[width,background-color] duration-500 ease-out',
                  streak >= STREAK_BADGE_FROM ? 'bg-streak' : 'bg-primary'
                )}
                style={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
              />
            </div>
          ) : (
            <div className="flex-1" />
          )}
          {progress !== null && streak >= STREAK_BADGE_FROM && (
            <span
              key={streak}
              className="inline-flex shrink-0 animate-bounce-in items-center gap-1 rounded-full bg-streak/10 px-2.5 py-1 text-sm font-bold tabular-nums text-streak"
              title={t('player.inARow', { count: streak })}
            >
              <Flame className="h-4 w-4 fill-streak/30" aria-hidden />
              {streak}
              <span className="sr-only">{t('player.inARow', { count: streak })}</span>
            </span>
          )}
        </div>
      </header>

      <LessonStreakContext.Provider value={streak}>
        <FooterSlot.Provider value={footer}>
          <main className={cn('mx-auto w-full flex-1 px-5 pb-8 pt-2', width)}>{children}</main>
        </FooterSlot.Provider>
      </LessonStreakContext.Provider>

      {/* Filled by <PlayerAction>/<PlayerFooter> through a portal; hidden while empty. */}
      <footer
        ref={setFooter}
        className="sticky bottom-0 z-20 border-t border-border/70 bg-background/90 backdrop-blur empty:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
        data-width={width}
      />
    </div>
  );
};

/** Anything that belongs in the sticky bottom bar (rendered in place when there is no player around it). */
export const PlayerFooter: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
  const slot = useContext(FooterSlot);
  const width = slot?.dataset.width ?? 'max-w-xl';
  if (!slot) return <div className={cn('mt-6 flex items-center gap-3', className)}>{children}</div>;
  return createPortal(<div className={cn('mx-auto flex w-full items-center gap-3 px-5 py-4', width, className)}>{children}</div>, slot);
};

/** A player that lets the learner step back a screen puts a Back control beside every action. */
export const PlayerBackContext = createContext<{ onBack: () => void; disabled: boolean } | null>(null);

const BackButton: React.FC = () => {
  const t = useTranslations('study');
  const back = useContext(PlayerBackContext);
  if (!back) return null;
  return (
    <Button size="icon" variant="outline" className="h-14 w-14 shrink-0 rounded-2xl" disabled={back.disabled} onClick={back.onBack} aria-label={t('player.previous')}>
      <ArrowLeft className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
    </Button>
  );
};

/**
 * The screen's one way forward: a full-width button in the bottom bar. Enter presses it too
 * (unless the learner is typing or on another control). `tone="success"` after a right answer.
 */
export const PlayerAction: React.FC<{
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  tone?: 'default' | 'success';
  /** Small controls before the button (e.g. Back). */
  before?: React.ReactNode;
  /** Set false where Enter already means something else on the screen. */
  enterKey?: boolean;
  /** Take focus when shown (the way forward after feedback), so keyboard users keep their place. */
  autoFocus?: boolean;
  children: React.ReactNode;
}> = ({ onClick, disabled, loading, tone = 'default', before, enterKey = true, autoFocus, children }) => {
  const latest = useRef({ onClick, blocked: !!(disabled || loading) });
  // The Enter handler reads the latest click handler and state, updated after each render (not during it).
  useLayoutEffect(() => { latest.current = { onClick, blocked: !!(disabled || loading) }; });
  useEffect(() => {
    if (!enterKey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.repeat || e.isComposing || e.defaultPrevented) return;
      const el = e.target as HTMLElement | null;
      if (el?.closest('input, textarea, select, button, a, [contenteditable="true"], [role="dialog"]')) return;
      if (latest.current.blocked) return;
      e.preventDefault();
      latest.current.onClick();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enterKey]);
  return (
    <PlayerFooter>
      {before ?? <BackButton />}
      <Button
        size="xl"
        variant={tone === 'success' ? 'success' : 'default'}
        onClick={onClick}
        disabled={disabled}
        loading={loading}
        autoFocus={autoFocus}
        className={cn('min-w-0 flex-1 whitespace-normal leading-tight', tone === 'success' && 'animate-pop')}
      >
        <span dir="auto" className="flex w-full min-w-0 items-center justify-center gap-2">{children}</span>
      </Button>
    </PlayerFooter>
  );
};
