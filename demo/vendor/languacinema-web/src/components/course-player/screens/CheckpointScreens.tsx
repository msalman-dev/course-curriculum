'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Check, ClipboardCheck, PartyPopper, RotateCcw, Trophy } from 'lucide-react';
import type { CheckpointResult } from '@/lib/course/checkpointScoring';
import type { ChapterCompletion, CheckpointIntroScreen, CheckpointResults, RetryTarget } from '@/types/course';
import { Card, LessonImage, RichText } from '../ui';
import { Sparkles } from 'lucide-react';
import { AnimatedNumber } from '@/components/feedback/AnimatedNumber';
import type { SessionResult } from '@/types/progress';

// Checkpoint intro, result (D5: mastered / passed / not yet — never "failed") and chapter completion.

const Checklist: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-2">
    {items.map((item) => (
      <li key={item} dir="auto" className="flex items-center gap-3 text-lg text-foreground">
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-success text-white" aria-hidden>
          <Check className="h-3.5 w-3.5" />
        </span>
        {item}
      </li>
    ))}
  </ul>
);

const SecondaryLink: React.FC<{ label: string; onClick: () => void }> = ({ label, onClick }) => (
  <button type="button" onClick={onClick} dir="auto" className="text-base font-semibold text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
    {label}
  </button>
);

export const CheckpointIntroView: React.FC<{ screen: CheckpointIntroScreen }> = ({ screen }) => (
  <div className="flex flex-col items-center gap-5 pt-6 text-center">
    <LessonImage image={screen.image} />
    <span className="grid h-16 w-16 place-items-center rounded-full bg-primary/10 text-primary" aria-hidden>
      <ClipboardCheck className="h-8 w-8" />
    </span>
    <div className="space-y-2">
      {screen.subtitle && <p dir="auto" className="text-sm font-semibold uppercase tracking-wide text-primary">{screen.subtitle}</p>}
      <h1 dir="auto" className="text-[2rem] font-extrabold leading-tight tracking-tight text-foreground">{screen.title}</h1>
      {screen.body && (
        <p dir="auto" className="text-lg text-muted-foreground">
          <RichText text={screen.body} />
        </p>
      )}
    </div>
  </div>
);

export const CheckpointResultView: React.FC<{
  result: CheckpointResult;
  results: CheckpointResults | undefined;
  retryTarget: RetryTarget | null;
  strength: string | null;
  onSecondary: () => void;
  /** XP and streak from reporting the attempt (first attempt only). */
  reward?: SessionResult | null;
}> = ({ result, results, retryTarget, strength, onSecondary, reward }) => {
  const t = useTranslations('lesson.checkpoint');
  const reached = result.state !== 'not_yet';
  const title = result.state === 'mastered' ? results?.mastered.title : result.state === 'passed' ? results?.passed.title : results?.not_yet.title;
  const body = result.state === 'mastered' ? results?.mastered.body : result.state === 'passed' ? results?.passed.body : results?.not_yet.body;

  return (
    <div className="flex flex-col items-center gap-6 pt-8 text-center" role="status">
      <span
        className={reached ? 'grid h-20 w-20 animate-bounce-in place-items-center rounded-full bg-success/15 text-success' : 'grid h-20 w-20 animate-fade-in place-items-center rounded-full bg-warning/15 text-warning-ink'}
        aria-hidden
      >
        {result.state === 'mastered' ? <Trophy className="h-10 w-10" /> : reached ? <PartyPopper className="h-10 w-10" /> : <RotateCcw className="h-9 w-9" />}
      </span>
      <div className="space-y-2">
        <h1 dir="auto" className="text-[2rem] font-extrabold leading-tight tracking-tight text-foreground">
          {title ?? (result.state === 'mastered' ? t('mastered') : reached ? t('passed') : t('notYet'))}
        </h1>
        {body && <p dir="auto" className="text-lg text-muted-foreground">{body}</p>}
      </div>

      {reward && reward.xp_awarded > 0 && (
        <p className="inline-flex animate-bounce-in items-center gap-2 rounded-full bg-reward/15 px-4 py-2 text-lg font-bold text-reward-ink">
          <Sparkles className="h-5 w-5" aria-hidden />
          <AnimatedNumber value={reward.xp_awarded} prefix="+" /> XP
        </p>
      )}

      {reached ? (
        <>
          {results && results.passed.can_do_list.length > 0 && (
            <Card className="w-full text-start">
              <p className="mb-3 text-sm font-semibold text-muted-foreground">{t('youCan')}</p>
              <Checklist items={results.passed.can_do_list} />
            </Card>
          )}
          {strength && <p dir="auto" className="text-muted-foreground">{strength}</p>}
          {results?.passed.secondary_cta && <SecondaryLink label={results.passed.secondary_cta} onClick={onSecondary} />}
        </>
      ) : (
        <>
          {retryTarget?.focus_card && (
            <Card className="w-full">
              <p className="text-sm font-semibold text-muted-foreground">{t('practiseThis')}</p>
              <p dir="auto" className="mt-1 text-2xl font-bold text-foreground">{retryTarget.focus_card}</p>
            </Card>
          )}
          <SecondaryLink label={results?.not_yet.secondary_cta ?? t('continueAnyway')} onClick={onSecondary} />
        </>
      )}
    </div>
  );
};

export const ChapterCompleteView: React.FC<{ completion: ChapterCompletion; onSecondary: () => void }> = ({ completion, onSecondary }) => (
  <div className="flex flex-col items-center gap-6 pt-8 text-center" role="status">
    <span className="grid h-24 w-24 animate-bounce-in place-items-center rounded-full bg-reward/15 text-reward-ink" aria-hidden>
      <Trophy className="h-12 w-12" />
    </span>
    <div className="space-y-2">
      <h1 dir="auto" className="text-[2rem] font-extrabold leading-tight tracking-tight text-foreground">{completion.title}</h1>
      <p dir="auto" className="text-lg text-muted-foreground">{completion.ability}</p>
    </div>
    <Card className="w-full text-start">
      <Checklist items={completion.checklist} />
    </Card>
    {completion.next_preview && <p dir="auto" className="text-muted-foreground">{completion.next_preview}</p>}
    {completion.secondary_cta && <SecondaryLink label={completion.secondary_cta} onClick={onSecondary} />}
  </div>
);
