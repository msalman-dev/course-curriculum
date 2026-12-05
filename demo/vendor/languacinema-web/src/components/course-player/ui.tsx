'use client';

import React, { useEffect } from 'react';
import { useFormatter, useTranslations } from 'next-intl';
import { Check, ImageIcon, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { LcImage } from '@/types/course';
import { useFeedback } from '@/contexts/ExperienceContext';
import { useSpeakerName } from './castNames';
import { useLessonStreak } from './lessonSession';

// Small presentational pieces shared by the course screens.
//
// Direction: the player follows the interface direction (RTL in Arabic), while authored lesson
// text is content in the language being learned. Content elements carry `dir="auto"` (prose that
// could be in any language) or `data-content` (target-language lines): CoursePlayer sets
// `--content-direction` from the course language, so lines read correctly in either direction.

/** Renders authored text, where **double asterisks** mark emphasis. */
export const RichText: React.FC<{ text: string; className?: string }> = ({ text, className }) => (
  <span className={className}>
    {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith('**') && part.endsWith('**') ? (
        <strong key={i} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      )
    )}
  </span>
);

export const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p dir="auto" className="text-xs font-semibold uppercase tracking-wide text-primary">{children}</p>
);

export const ScreenTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h1 dir="auto" className="text-[1.75rem] font-bold leading-tight tracking-tight text-foreground">{children}</h1>
);

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement> & { 'data-content'?: string }> = ({ children, className, ...rest }) => (
  <div {...rest} className={cn('rounded-3xl border border-border/80 bg-card p-5 shadow-sm', className)}>
    {children}
  </div>
);

/** Small pills listing useful phrases (phrase banks, useful language, conversation help). */
export const PhraseChips: React.FC<{ phrases: string[] | undefined; className?: string }> = ({ phrases, className }) => {
  const t = useTranslations('lesson.player');
  return phrases && phrases.length > 0 ? (
    <ul className={cn('flex flex-wrap gap-2', className)} aria-label={t('usefulPhrases')}>
      {phrases.map((phrase) => (
        <li key={phrase} data-content="" className="rounded-full border border-border bg-card px-3 py-1 text-sm font-medium text-foreground/80">
          {phrase}
        </li>
      ))}
    </ul>
  ) : null;
};

/** Illustration slot. Final images aren't produced yet, so this shows a calm placeholder of the right shape. */
export const LessonImage: React.FC<{ image: LcImage | null | undefined; className?: string }> = ({ image, className }) => {
  const speakerName = useSpeakerName();
  const t = useTranslations('lesson.player');
  const format = useFormatter();
  if (!image) return null;
  const names = image.characters.map(speakerName).join(' & ');
  const spokenNames = format.list(image.characters.map(speakerName), { type: 'conjunction' });
  return (
    <div
      role="img"
      aria-label={names ? t('illustrationOf', { names: spokenNames }) : t('illustration')}
      className={cn(
        'grid w-full max-w-full place-items-center overflow-hidden rounded-3xl bg-gradient-to-br from-primary/5 via-info/5 to-primary/5',
        image.aspect === '1:1' ? 'mx-auto aspect-square max-w-[16rem]' : 'aspect-[3/2]',
        className
      )}
    >
      <div className="flex flex-col items-center gap-2 text-primary/40">
        <ImageIcon className="h-8 w-8" aria-hidden />
        {names && <span data-content="" className="text-sm font-medium text-primary">{names}</span>}
      </div>
    </div>
  );
};

export type FeedbackTone = 'correct' | 'retry';

/** Direction of a piece of text from its first strong letter (what `dir="auto"` would pick). */
const textDirection = (text: string): 'ltr' | 'rtl' => {
  const first = text.match(/[A-Za-z\u00C0-\u024F\u0590-\u08FF]/)?.[0];
  return first && /[\u0590-\u08FF]/.test(first) ? 'rtl' : 'ltr';
};

/**
 * Post-answer feedback: soft mint when right, warm neutral with a retry cue otherwise (never a red screen).
 * The message is usually authored (content), sometimes interface text, so the whole box takes the
 * message's direction: the icon sits where that text starts.
 */
export const Feedback: React.FC<{ tone: FeedbackTone; message: string; children?: React.ReactNode }> = ({ tone, message, children }) => {
  const t = useTranslations('lesson.player');
  const feedback = useFeedback();
  const streak = useLessonStreak();
  // Each outcome is heard and felt once, when it appears (or changes to a new message).
  useEffect(() => {
    if (tone === 'correct') feedback.correct(streak);
    else feedback.notYet();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tone, message]);
  return (
    <div
      key={`${tone}:${message}`}
      dir={textDirection(message)}
      role="status"
      aria-live="polite"
      className={cn(
        'flex items-start gap-3 rounded-2xl border px-4 py-3',
        tone === 'correct' ? 'animate-pop' : 'animate-nudge',
        tone === 'correct' ? 'border-success/30 bg-success/10 text-foreground' : 'border-warning/30 bg-warning/10 text-foreground'
      )}
    >
      <span
        className={cn('mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white', tone === 'correct' ? 'bg-success' : 'bg-warning')}
        aria-hidden
      >
        {tone === 'correct' ? <Check className="h-4 w-4" /> : <RotateCcw className="h-3.5 w-3.5" />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="sr-only">{tone === 'correct' ? t('srCorrect') : t('srNotYet')}</p>
        <p>
          <RichText text={message} />
        </p>
        {children}
      </div>
    </div>
  );
};
