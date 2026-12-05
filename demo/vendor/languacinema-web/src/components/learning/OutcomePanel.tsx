'use client';

// The server's outcome of an answer (ActivityOutcome). Verified results are "correct" or "not yet"; an unverified
// answer is never shown as wrong: the learner sees the model answer and can check it against their own. The
// expected answer appears only when the server sent it (a final miss, a skip or an unverified answer).
import React from 'react';
import { useTranslations } from 'next-intl';
import { Check, CircleHelp, RotateCcw } from 'lucide-react';
import { RichText } from '@/components/course-player/ui';
import { contentProps } from '@/lib/languages';
import { cn } from '@/lib/utils';
import type { ActivityOutcome } from '@/lib/learning/types';

export type Tone = 'success' | 'warning' | 'info' | 'neutral';

export const toneOf = (o: ActivityOutcome): Tone =>
  o.result === 'correct' ? 'success' : o.result === 'near_miss' || o.result === 'incorrect' ? 'warning' : o.result === 'unverified' ? 'info' : 'neutral';

export const OutcomePanel: React.FC<{ outcome: ActivityOutcome; lang: string | null }> = ({ outcome, lang }) => {
  const t = useTranslations('learn.result');
  if (outcome.result === 'viewed') return null;
  const tone = toneOf(outcome);
  const f = outcome.feedback;
  const title =
    outcome.result === 'correct' ? t('correct')
      : outcome.result === 'near_miss' ? t('nearMiss')
        : outcome.result === 'incorrect' ? t('notYet')
          : outcome.result === 'unverified' ? t('unverified')
            : outcome.result === 'self_rated' ? t('selfRated')
              : t('skipped');
  const Icon = tone === 'success' ? Check : tone === 'warning' ? RotateCcw : CircleHelp;
  return (
    <div
      role="status"
      aria-live="polite"
      data-result={outcome.result}
      className={cn(
        'space-y-2 rounded-2xl border px-4 py-3',
        tone === 'success' && 'animate-pop border-success/30 bg-success/10',
        tone === 'warning' && 'animate-nudge border-warning/30 bg-warning/10',
        tone === 'info' && 'border-info/30 bg-info/10',
        tone === 'neutral' && 'border-border bg-muted/50'
      )}
    >
      <p className="flex items-center gap-2 font-semibold text-foreground">
        <span className={cn('grid h-6 w-6 place-items-center rounded-full text-white', tone === 'success' ? 'bg-success' : tone === 'warning' ? 'bg-warning' : tone === 'info' ? 'bg-info' : 'bg-muted-foreground')} aria-hidden>
          <Icon className="h-4 w-4" />
        </span>
        {title}
      </p>
      {outcome.result === 'unverified' && <p className="text-sm text-muted-foreground">{t('unverifiedHint')}</p>}
      {f.authored && <p dir="auto" className="text-foreground"><RichText text={f.authored} /></p>}
      {f.heard !== undefined && <p className="text-sm text-muted-foreground">{t('heard')} <span {...contentProps(lang)} className="font-medium text-foreground">{f.heard || '…'}</span></p>}
      {f.spelling?.length ? <p className="text-sm text-muted-foreground">{t('spelling')} {f.spelling.map((s) => <span key={s.typed} {...contentProps(lang)} className="me-2 font-medium text-foreground">{s.typed} → {s.correct}</span>)}</p> : null}
      {f.expected && (
        <p className="text-sm text-muted-foreground">
          {outcome.result === 'unverified' ? t('modelAnswer') : t('expected')}{' '}
          <span {...contentProps(lang)} className="font-semibold text-foreground">{f.expected}</span>
        </p>
      )}
      {f.explanation && <p dir="auto" className="text-sm text-foreground"><RichText text={f.explanation} /></p>}
      {outcome.target_evidence && outcome.target_evidence.targets.length > 0 && (
        <ul className="flex flex-wrap gap-1.5" aria-label={t('targets')}>
          {outcome.target_evidence.targets.map((x, i) => (
            <li key={i} className={cn('rounded-full px-2.5 py-0.5 text-xs font-medium', x.used ? 'bg-success/15 text-foreground' : 'bg-muted text-muted-foreground')}>
              {x.used ? '✓ ' : ''}{x.label ?? x.item_key}
            </li>
          ))}
        </ul>
      )}
      {outcome.can_retry && outcome.attempts_left !== null && outcome.result !== 'unverified' && <p className="text-xs text-muted-foreground">{t('attemptsLeft', { count: outcome.attempts_left })}</p>}
      {outcome.content_changed_since_issue && <p className="text-xs text-muted-foreground">{t('contentChanged')}</p>}
    </div>
  );
};
