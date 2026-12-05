'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Check, X, Volume2, Mic, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';

// -----------------------------------------------------------------------------
// Shared building blocks for lesson cards.
// Visual language: soft white cards, generous spacing, rounded corners, subtle
// shadows, blue→indigo/violet accents. Feedback never relies on color alone —
// it always pairs an icon + label with the color.
// -----------------------------------------------------------------------------

/** Outer card container. Spacious, rounded, soft shadow, responsive width. */
export const CardShell: React.FC<React.PropsWithChildren<{ className?: string }>> = ({
  children,
  className,
}) => (
  <section
    className={cn(
      'w-full max-w-2xl mx-auto rounded-3xl border border-border/80 bg-card',
      'shadow-[0_10px_40px_-12px_rgba(30,41,59,0.18)] p-6 sm:p-8',
      className,
    )}
  >
    {children}
  </section>
);

/** Small category pill shown at the top of a card. */
export const CardBadge: React.FC<{
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}> = ({ icon, children, className }) => (
  <span
    className={cn(
      'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold',
      'bg-primary/5 text-primary ring-1 ring-inset ring-primary/15',
      className,
    )}
  >
    {icon}
    {children}
  </span>
);

/** Title + instruction block. */
export const CardHeader: React.FC<{
  badge?: React.ReactNode;
  title?: string;
  instruction?: string;
}> = ({ badge, title, instruction }) => {
  if (!badge && !title && !instruction) return null;
  return (
    <header className="mb-6 space-y-2">
      {badge}
      {title && (
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">{title}</h2>
      )}
      {instruction && <p className="text-sm sm:text-base text-muted-foreground">{instruction}</p>}
    </header>
  );
};

/** Large focal area for the main lesson prompt/text. */
export const PromptArea: React.FC<React.PropsWithChildren<{ className?: string }>> = ({
  children,
  className,
}) => (
  <div
    className={cn(
      'rounded-2xl bg-gradient-to-br from-muted/50 to-primary/5 border border-border',
      'px-6 py-8 sm:py-10 text-center',
      className,
    )}
  >
    {children}
  </div>
);

/** Fake audio button. No real audio — animates a pulse when "playing". */
export const AudioButton: React.FC<{
  label?: string;
  size?: 'default' | 'lg';
  className?: string;
}> = ({ label, size = 'default', className }) => {
  const t = useTranslations('lesson.player');
  const [playing, setPlaying] = React.useState(false);

  const play = () => {
    setPlaying(true);
    window.setTimeout(() => setPlaying(false), 1100);
  };

  const isLg = size === 'lg';
  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      <button
        type="button"
        onClick={play}
        aria-label={label ? t('play', { text: label }) : t('playAudio')}
        aria-pressed={playing}
        className={cn(
          'relative grid place-items-center rounded-full text-white transition-transform',
          'bg-gradient-to-br from-primary to-primary shadow-lg shadow-primary/30',
          'hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2',
          isLg ? 'h-20 w-20' : 'h-14 w-14',
        )}
      >
        {playing && (
          <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping" aria-hidden />
        )}
        <Volume2 className={isLg ? 'h-8 w-8' : 'h-6 w-6'} aria-hidden />
      </button>
      <span className="text-xs font-medium text-muted-foreground/80" aria-hidden>
        {playing ? t('playing') : t('tapToListen')}
      </span>
    </div>
  );
};

/** Fake microphone button. Toggles a "Listening…" state; no real recording. */
export const MicButton: React.FC<{
  onResult?: () => void;
  className?: string;
}> = ({ onResult, className }) => {
  const t = useTranslations('lesson.answer');
  const [listening, setListening] = React.useState(false);

  const toggle = () => {
    if (listening) {
      setListening(false);
      return;
    }
    setListening(true);
    window.setTimeout(() => {
      setListening(false);
      onResult?.();
    }, 1800);
  };

  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      <button
        type="button"
        onClick={toggle}
        aria-label={listening ? t('stopRecording') : t('tapToSpeak')}
        aria-pressed={listening}
        className={cn(
          'relative grid h-20 w-20 place-items-center rounded-full text-white transition-transform',
          'hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
          listening
            ? 'bg-gradient-to-br from-destructive to-destructive shadow-lg shadow-destructive/30 focus-visible:ring-destructive/50'
            : 'bg-gradient-to-br from-primary to-primary shadow-lg shadow-primary/30 focus-visible:ring-primary/50',
        )}
      >
        {listening && (
          <span className="absolute inset-0 rounded-full bg-destructive/40 animate-ping" aria-hidden />
        )}
        <Mic className="h-8 w-8" aria-hidden />
      </button>
      <span
        className={cn('text-sm font-medium', listening ? 'text-destructive' : 'text-muted-foreground/80')}
        role="status"
      >
        {listening ? t('listening') : t('tapToSpeak')}
      </span>
    </div>
  );
};

/** Inline feedback banner. Icon + label + color, never color alone. */
export const FeedbackBanner: React.FC<{
  state: 'correct' | 'incorrect';
  message?: string;
  explanation?: string;
}> = ({ state, message, explanation }) => {
  const correct = state === 'correct';
  const t = useTranslations('lesson.player');
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'mt-5 flex items-start gap-3 rounded-2xl border px-4 py-3.5',
        correct
          ? 'border-success/25 bg-success/5 text-success'
          : 'border-destructive/25 bg-destructive/5 text-destructive',
      )}
    >
      <span
        className={cn(
          'mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white',
          correct ? 'bg-success' : 'bg-destructive',
        )}
        aria-hidden
      >
        {correct ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
      </span>
      <div className="min-w-0">
        <p dir="auto" className="font-semibold">
          {message ?? (correct ? t('correct') : t('notQuite'))}
        </p>
        {explanation && <p dir="auto" className="mt-1 text-sm opacity-90">{explanation}</p>}
      </div>
    </div>
  );
};

/** Collapsible hint / tip line. */
export const HintLine: React.FC<{ children: React.ReactNode; label?: string }> = ({
  children,
  label,
}) => {
  const t = useTranslations('lesson.player');
  return (
    <p className="mt-4 flex items-center justify-center gap-2 text-sm text-warning-ink">
      <Lightbulb className="h-4 w-4 shrink-0" aria-hidden />
      <span>
        <span className="font-semibold">{label ?? t('hint')}:</span> <span dir="auto">{children}</span>
      </span>
    </p>
  );
};

export type OptionVisualState = 'idle' | 'selected' | 'correct' | 'incorrect' | 'muted';

/** A selectable option button used by choice / true-false cards. Options are lesson content, so the
 *  button takes the direction of its text (an English option reads left to right in the Arabic UI). */
export const OptionButton: React.FC<{
  state: OptionVisualState;
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
  subtext?: string;
  className?: string;
}> = ({ state, onClick, disabled, children, subtext, className }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    dir="auto"
    aria-pressed={state === 'selected' || state === 'correct'}
    className={cn(
      'group flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-4 text-start transition-all',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2',
      'disabled:cursor-default',
      state === 'idle' &&
        'border-border bg-card text-foreground hover:border-primary/40 hover:bg-primary/5 active:scale-[0.99]',
      state === 'selected' && 'border-primary bg-primary/5 text-primary ring-1 ring-primary/25',
      state === 'correct' && 'animate-pop border-success bg-success/10 text-success',
      // A wrong pick is "not yet": warm and nudged, never an error red.
      state === 'incorrect' && 'animate-nudge border-warning bg-warning/10 text-warning-ink',
      state === 'muted' && 'border-border bg-muted/50 text-muted-foreground/80',
      className,
    )}
  >
    <span
      className={cn(
        'grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs',
        state === 'correct' && 'border-success bg-success text-white',
        state === 'incorrect' && 'border-warning bg-warning text-warning-foreground',
        state === 'selected' && 'border-primary bg-primary text-white',
        (state === 'idle' || state === 'muted') && 'border-input text-transparent',
      )}
      aria-hidden
    >
      {state === 'incorrect' ? <X className="h-4 w-4" /> : <Check className="h-4 w-4" />}
    </span>
    <span className="flex-1">
      <span className="block font-medium">{children}</span>
      {subtext && <span className="block text-sm text-muted-foreground/80">{subtext}</span>}
    </span>
  </button>
);
