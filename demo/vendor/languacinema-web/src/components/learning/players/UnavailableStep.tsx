'use client';

// A lesson step that can't be shown (its content, recording or film clip is missing). It is never skipped
// silently and never counts as done: skipping only moves the screen on. The server decides completion, so a
// lesson (or stage) with a required step that couldn't be shown can't be finished until the step is available.
import React from 'react';
import { useTranslations } from 'next-intl';
import { PlayerAction } from '@/components/study/player/PlayerShell';

export const UNAVAILABLE_REASONS = ['content_missing', 'target_audio', 'meaning', 'clip', 'options', 'tiles'] as const;
export type UnavailableReason = (typeof UNAVAILABLE_REASONS)[number] | 'other';
export const reasonOf = (r: string | null | undefined): UnavailableReason =>
  ((UNAVAILABLE_REASONS as readonly (string | null | undefined)[]).includes(r) ? (r as UnavailableReason) : 'other');

interface StepLike { key: string; role: string; outcome?: { done?: boolean } | null }

/** Steps the learner skipped that the lesson requires and that aren't done: the lesson can't be finished. */
export function blockedSteps(steps: readonly StepLike[], skipped: readonly string[]): string[] {
  return steps.filter((s) => skipped.includes(s.key) && s.role === 'required' && !s.outcome?.done).map((s) => s.key);
}

export const UnavailableStep: React.FC<{ reason: string | null; required: boolean; onSkip: () => void }> = ({ reason, required, onSkip }) => {
  const t = useTranslations('learn.player');
  return (
    <div className="space-y-3" role="alert" data-step-unavailable={reason ?? ''} data-required={required ? '' : undefined}>
      <p className="text-foreground">{t('stepUnavailable')}</p>
      <p className="text-sm text-muted-foreground">{t(`unavailable.${reasonOf(reason)}`)}</p>
      {required && <p className="text-sm text-muted-foreground">{t('requiredUnavailable')}</p>}
      <PlayerAction onClick={onSkip}>{t('skipStep')}</PlayerAction>
    </div>
  );
};

/** The end of a lesson or stage that can't be finished: why, and the one way forward (back). */
export const BlockedEnd: React.FC<{ count: number; onBack: () => void }> = ({ count, onBack }) => {
  const t = useTranslations('learn.player');
  return (
    <div className="space-y-4" data-lesson-blocked={count}>
      <p className="text-foreground">{t('lessonBlocked', { count })}</p>
      <PlayerAction onClick={onBack}>{t('leaveLesson')}</PlayerAction>
    </div>
  );
};
