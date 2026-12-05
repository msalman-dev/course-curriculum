'use client';

import React from 'react';
import { useFormatter, useTranslations } from 'next-intl';
import { useNavigate } from '@/lib/router';
import { X, Clock, Star, Lightbulb, Trophy, RotateCcw, ChevronLeft, Flame, PartyPopper, Sparkles, SearchX, CloudOff, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProgressBar } from '@/components/ui/Progress';
import { Spinner } from '@/components/ui/Spinner';
import { AnimatedNumber } from '@/components/feedback/AnimatedNumber';
import { SessionSummary } from '@/components/feedback/SessionSummary';
import { contentProps } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { formatTime, type GameDef } from '@/lib/games';
import { getGameIcon } from './visuals';
import { useGameText, type RoundEnd } from './session';

// Kept here for the games that import it from GameChrome.
export { useGameTimer } from './session';

/** A game's icon by its catalog key ('cards', 'zap', …). */
export const GameIcon: React.FC<{ icon?: string | null; className?: string }> = ({ icon, className }) =>
  React.createElement(getGameIcon(icon), { className, 'aria-hidden': true });

type GameRef = Pick<GameDef, 'slug' | 'title'>;

const closeCls =
  'grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-muted/60 hover:text-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const chipCls = 'inline-flex h-8 shrink-0 items-center gap-1 rounded-full px-2.5 text-sm font-bold tabular-nums [&_svg]:h-4 [&_svg]:w-4';

/** The flame from 3 right answers in a row; re-pops on every new one. */
export const StreakFlame: React.FC<{ streak: number }> = ({ streak }) => {
  const t = useTranslations('games');
  if (streak < 3) return null;
  return (
    <span key={streak} className={cn(chipCls, 'animate-bounce-in bg-streak/10 text-streak')} title={t('chrome.inARow', { count: streak })}>
      <Flame className="fill-streak/30" aria-hidden />
      <span aria-hidden>{streak}</span>
      <span className="sr-only">{t('chrome.inARow', { count: streak })}</span>
    </span>
  );
};

interface GameScaffoldProps {
  game: GameRef;
  topicEmoji?: string;
  topicTitle?: string;
  /** Seconds shown in the timer chip (time played, or time left with `countdown`). */
  elapsed: number;
  countdown?: boolean;
  score: number;
  /** Right answers in a row (see useCombo). */
  streak?: number;
  onClose: () => void;
  progress: { value: number; max: number; label?: string };
  tip?: React.ReactNode;
  /** The screen's one action (Check / Continue), pinned to the bottom. */
  footer?: React.ReactNode;
  /** The end screen; replaces the board. */
  completion?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * The game player shell, shared by every game and built like the lesson player: a sticky top bar
 * (close, progress, streak flame, timer, score), the board, an optional tip and a sticky action.
 */
export const GameScaffold: React.FC<GameScaffoldProps> = ({
  game,
  topicEmoji,
  topicTitle,
  elapsed,
  countdown,
  score,
  streak = 0,
  onClose,
  progress,
  tip,
  footer,
  completion,
  children,
}) => {
  const t = useTranslations('games');
  const format = useFormatter();
  const title = useGameText().title(game);
  const done = !!completion;
  const pct = done ? 100 : progress.max ? (progress.value / progress.max) * 100 : 0;
  const low = countdown && elapsed <= 10;
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-3xl items-center gap-2 px-4 py-3 sm:gap-3 sm:px-5">
          <button type="button" onClick={onClose} aria-label={t('chrome.closeGame')} title={t('chrome.closeGame')} className={cn(closeCls, '-ms-2')}>
            <X className="h-5 w-5" aria-hidden />
          </button>
          <ProgressBar
            value={pct}
            label={t('chrome.progressAria', { label: progress.label || t('chrome.progress'), value: progress.value, max: progress.max })}
            tone={!done && streak >= 3 ? 'streak' : 'primary'}
            className="h-2.5 min-w-0 flex-1"
          />
          {!done && (
            <>
              <StreakFlame streak={streak} />
              <span
                role="timer"
                aria-label={countdown ? t('chrome.timeLeft', { time: formatTime(elapsed) }) : t('chrome.timePlayed', { time: formatTime(elapsed) })}
                className={cn(chipCls, low ? 'bg-warning/15 text-warning-ink' : 'bg-muted text-muted-foreground')}
              >
                <Clock aria-hidden />
                <span dir="ltr" aria-hidden>
                  {formatTime(elapsed)}
                </span>
              </span>
              <span className={cn(chipCls, 'bg-primary/10 text-primary')} aria-label={t('chrome.scoreAria', { score: format.number(score) })}>
                <Star className="fill-primary/20" aria-hidden />
                <span aria-hidden>{format.number(score)}</span>
              </span>
            </>
          )}
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-8 pt-1 sm:px-5">
        {completion ?? (
          <>
            <div className="mb-5 flex items-baseline justify-between gap-3 text-sm text-muted-foreground">
              <p className="min-w-0 truncate">
                <span className="font-semibold text-foreground">{title}</span>
                {topicTitle && (
                  <span>
                    {' · '}
                    {topicEmoji && <span aria-hidden>{topicEmoji} </span>}
                    <span dir="auto">{topicTitle}</span>
                  </span>
                )}
              </p>
              <p className="shrink-0 tabular-nums" aria-hidden>
                {t('chrome.progressCount', { value: progress.value, max: progress.max })}
              </p>
            </div>

            {children}

            {tip && (
              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-dashed bg-card/50 px-4 py-3 text-sm text-muted-foreground">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-warning-ink" aria-hidden />
                <div className="min-w-0">{tip}</div>
              </div>
            )}
          </>
        )}
      </main>

      {!done && footer && (
        <footer className="sticky bottom-0 z-20 border-t border-border/70 bg-background/90 backdrop-blur" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
          <div className="mx-auto w-full max-w-3xl px-4 py-4 sm:px-5">{footer}</div>
        </footer>
      )}
    </div>
  );
};

/**
 * The screen's one way forward, tinted by the last answer like the lesson player: green with a
 * pop after a right answer, the brand colour otherwise.
 */
export const ContinueButton = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { outcome?: boolean | null }>(
  ({ outcome, className, children, type = 'button', ...props }, ref) => (
    <Button ref={ref} type={type} size="xl" variant={outcome ? 'success' : 'default'} className={cn(outcome && 'animate-pop', className)} {...props}>
      {children}
    </Button>
  )
);
ContinueButton.displayName = 'ContinueButton';

/** "Tip: …" lines in messages are rich text with <b> and <k> (a key). */
export const tipTags = {
  b: (chunks: React.ReactNode) => <b className="font-semibold text-foreground">{chunks}</b>,
  k: (chunks: React.ReactNode) => (
    <kbd className="mx-0.5 inline-flex min-w-[1.5rem] items-center justify-center rounded-md border border-b-2 bg-muted px-1.5 font-sans text-xs font-semibold leading-5 text-foreground/80">
      {chunks}
    </kbd>
  ),
};

export interface MissedWord {
  id: string;
  text: string;
  hint?: string | null;
}

interface GameCompletionProps {
  end: RoundEnd;
  title?: string;
  subtitle?: string;
  /** Words to look at again, listed under the numbers. */
  missed?: MissedWord[];
  /** Language of the missed words. */
  language?: string;
  onPlayAgain: () => void;
  onBack: () => void;
}

/** The end of a round: the score (and a new best), the shared session numbers, missed words, Play again. */
export const GameCompletion: React.FC<GameCompletionProps> = ({ end, title, subtitle, missed, language, onPlayAgain, onBack }) => {
  const t = useTranslations('games');
  const format = useFormatter();
  const accuracy = end.total > 0 ? Math.round((end.correct / end.total) * 100) : 0;
  const great = accuracy >= 80;
  const heading = title ?? (accuracy === 100 ? t('chrome.perfect') : great ? t('chrome.great') : t('chrome.complete'));
  const sub = subtitle ?? (accuracy === 100 ? t('chrome.perfectSub') : great ? t('chrome.greatSub') : t('chrome.completeSub'));
  const Icon = end.newBest || great ? Trophy : PartyPopper;
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-6 pt-6 text-center">
      <span
        className={cn(
          'grid h-20 w-20 animate-bounce-in place-items-center rounded-full',
          end.newBest ? 'bg-reward/15 text-reward-ink' : great ? 'bg-success/15 text-success' : 'bg-primary/10 text-primary'
        )}
        aria-hidden
      >
        <Icon className="h-10 w-10" />
      </span>
      <div className="animate-fade-up space-y-2" role="status">
        <h1 className="text-[2rem] font-extrabold leading-tight tracking-tight text-foreground">{heading}</h1>
        <p className="text-lg text-muted-foreground">{sub}</p>
      </div>

      <div className="flex animate-fade-up flex-col items-center gap-2" style={{ animationDelay: '100ms' }}>
        <p className="text-sm font-semibold text-muted-foreground">{t('chrome.score')}</p>
        <p className="text-5xl font-extrabold tabular-nums tracking-tight text-foreground">
          <AnimatedNumber value={end.score} />
        </p>
        {end.newBest ? (
          <Badge variant="reward" className="animate-bounce-in px-3 py-1 text-sm [&_svg]:h-4 [&_svg]:w-4" style={{ animationDelay: '500ms' }}>
            <Sparkles aria-hidden /> {t('chrome.newBest')}
          </Badge>
        ) : end.previousBest !== null ? (
          <p className="text-sm text-muted-foreground">{t('chrome.bestSoFar', { score: format.number(end.previousBest) })}</p>
        ) : null}
      </div>

      <SessionSummary correct={end.correct} total={end.total} timeSpentSec={end.time} reward={end.reward} />

      {missed && missed.length > 0 && (
        <Card className="w-full animate-fade-up p-4 text-start sm:p-5" style={{ animationDelay: '450ms' }}>
          <p className="text-sm font-semibold text-foreground">{t('chrome.missedTitle')}</p>
          <p className="mb-3 text-xs text-muted-foreground">{t('chrome.missedHint')}</p>
          <ul className="divide-y divide-border">
            {missed.map((m) => (
              <li key={m.id} className="flex items-center justify-between gap-3 py-2.5">
                <span {...contentProps(language)} className="font-semibold text-foreground">
                  {m.text}
                </span>
                {m.hint && (
                  <span dir="auto" className="min-w-0 truncate text-end text-sm text-muted-foreground">
                    {m.hint}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Card>
      )}

      <div className="sticky bottom-0 w-full space-y-2 bg-background/90 pb-4 pt-2 backdrop-blur" style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}>
        <Button size="xl" onClick={onPlayAgain} autoFocus>
          <RotateCcw className="h-5 w-5" aria-hidden /> {t('chrome.playAgain')}
        </Button>
        <Button variant="ghost" size="lg" className="w-full" onClick={onBack}>
          <ChevronLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden /> {t('chrome.backToGame')}
        </Button>
      </div>
    </div>
  );
};

// ---- Loading / message screens (before a round starts) ----

const ScreenShell: React.FC<{ title: string; onClose: () => void; children: React.ReactNode }> = ({ title, onClose, children }) => {
  const t = useTranslations('games');
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-3xl items-center gap-2 px-4 py-3 sm:px-5">
          <button type="button" onClick={onClose} aria-label={t('chrome.closeGame')} title={t('chrome.closeGame')} className={cn(closeCls, '-ms-2')}>
            <X className="h-5 w-5" aria-hidden />
          </button>
          <p className="flex-1 truncate pe-8 text-center font-semibold">{title}</p>
        </div>
      </header>
      <main className="mx-auto w-full max-w-md flex-1 px-4 py-12">{children}</main>
    </div>
  );
};

/** Full-screen loading state while a round is built. */
export const GameLoading: React.FC<{ game: GameRef }> = ({ game }) => {
  const t = useTranslations('games');
  const navigate = useNavigate();
  const title = useGameText().title(game);
  return (
    <ScreenShell title={title} onClose={() => navigate(`/games/${game.slug}`)}>
      <div className="flex justify-center pt-10">
        <Spinner label={t('chrome.gettingReady')} className="text-base font-medium" />
      </div>
    </ScreenShell>
  );
};

/** Full-screen error / empty state with a way back (and optionally a retry). */
export const GameMessage: React.FC<{
  title: string;
  icon?: LucideIcon;
  heading: string;
  message: string;
  onRetry?: () => void;
  back: { to: string; label: string };
}> = ({ title, icon: Icon = SearchX, heading, message, onRetry, back }) => {
  const tc = useTranslations('common');
  const navigate = useNavigate();
  return (
    <ScreenShell title={title} onClose={() => navigate(back.to)}>
      <EmptyState
        icon={<Icon />}
        title={heading}
        description={message}
        action={
          <div className="flex flex-col items-center gap-2">
            {onRetry && (
              <Button onClick={onRetry}>
                <RotateCcw className="h-4 w-4" aria-hidden /> {tc('retry')}
              </Button>
            )}
            <Button variant={onRetry ? 'ghost' : 'default'} onClick={() => navigate(back.to)}>
              <ChevronLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden /> {back.label}
            </Button>
          </div>
        }
      />
    </ScreenShell>
  );
};

/**
 * Loading / error / "not enough words" gate shared by the games. Renders `children(round)` once a
 * round with at least `min` items is ready.
 */
export function RoundGate<T>({
  game,
  loading,
  error,
  round,
  count,
  min = 4,
  reload,
  emptyMessage,
  children,
}: {
  game: GameRef;
  loading: boolean;
  error: string | null;
  round: T | null;
  count: (round: T) => number;
  min?: number;
  reload: () => void;
  emptyMessage?: string;
  children: (round: T) => React.ReactNode;
}) {
  const t = useTranslations('games');
  const tc = useTranslations('common');
  const title = useGameText().title(game);
  const back = { to: `/games/${game.slug}`, label: t('chrome.backToGame') };
  // `error` holds the server's English message; the screen shows a translated one instead.
  if (loading) return <GameLoading game={game} />;
  if (error || !round)
    return <GameMessage title={title} icon={CloudOff} heading={t('chrome.roundFailed')} message={tc('error')} onRetry={reload} back={back} />;
  if (count(round) < min)
    return <GameMessage title={title} heading={t('chrome.notEnoughTitle')} message={emptyMessage || t('chrome.notEnoughBody')} back={back} />;
  return <>{children(round)}</>;
}
