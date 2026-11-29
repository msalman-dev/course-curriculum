// PREVIEW FORK of CheckpointResultView (LanguaCinema web/src/components/course-player/screens/CheckpointScreens.tsx),
// following the owner's checkpoint decisions (CHECKPOINT_DECISIONS.md, approved 29 Nov 2026):
//   - Learner-facing wording never says "mastered": "Checkpoint passed" (role-play every part first
//     try, rubric 3) or "Checkpoint passed with support" (rubric 2); "All assessed tasks correct on
//     the first try." only when every scored item and every required turn was right first time;
//     otherwise "Not yet — practise and try a new checkpoint." The internal states are unchanged.
//   - A compact breakdown per scoring component, and the unscored reading/writing evidence apart.
//   - What to practise: every scored item answered wrongly, even after a pass.
//   - "Try a new checkpoint": a fresh full attempt (new attempt number, support reset); earlier
//     results stay in this session's attempt history (the preview keeps nothing after a reload).
// Scoring itself (weights, pass predicates, can-do rubric) is the app's scoreCheckpoint, unchanged.
import React from 'react';
import { useTranslations } from 'next-intl';
import { PartyPopper, RotateCcw } from 'lucide-react';
import type { CheckpointResult, CheckpointScoringSpec } from '@/lib/course/checkpointScoring';
import type { CheckpointResults, RetryTarget } from '@/types/course';
import { modelAnswers } from '@/lib/course/answerPattern';
import { Card } from '@/components/course-player/ui';
import { cn } from '@/lib/utils';
import type { PreviewScreenPayload } from './types';
import { plainOf } from './localize';

export interface AttemptRecord {
  attempt: number;
  result: CheckpointResult;
  practised: boolean;
}

type Rec = Record<string, unknown>;

/** What the learner should practise for a scored item they got wrong: its title/prompt and the right answer. */
function practiseLine(s: PreviewScreenPayload): { what: string; answer: string } {
  const x = s as unknown as Rec;
  const what = plainOf(x.title) || plainOf(x.prompt) || s.id;
  let answer = '';
  if (Array.isArray(x.options)) answer = ((x.options as Rec[]).find((o) => o.correct)?.text as string) ?? '';
  else if (Array.isArray(x.correct_orders)) answer = ((x.correct_orders as string[][])[0] ?? []).join(' ');
  else if (typeof x.feedback_no_match === 'string') answer = modelAnswers(x.feedback_no_match)[0] ?? (x.feedback_no_match as string).replace(/^[^:]*:\s*/, '');
  return { what, answer };
}

export const CheckpointResultPlus: React.FC<{
  result: CheckpointResult;
  results: CheckpointResults | undefined;
  retryTarget: RetryTarget | null;
  strength: string | null;
  scoring: CheckpointScoringSpec;
  /** Every screen of the checkpoint, with the first-attempt answers (screen id → right first time). */
  screens: PreviewScreenPayload[];
  answers: Record<string, boolean>;
  attempt: number;
  history: AttemptRecord[];
  onFreshAttempt: () => void;
  onSecondary: () => void;
}> = ({ result, results, retryTarget, strength, scoring, screens, answers, attempt, history, onFreshAttempt, onSecondary }) => {
  const tp = useTranslations('lessonPreview');
  const t = useTranslations('lesson.checkpoint');
  const reached = result.state !== 'not_yet';
  const scored = screens.filter((s) => s.scored);
  const allItemsRight = scored.every((s) => answers[s.id] === true);
  const heading = !reached ? tp('cpNotYet') : result.canDo === 3 ? tp('cpPassed') : tp('cpPassedSupport');
  const wrong = scored.filter((s) => answers[s.id] === false || !(s.id in answers));
  // Unscored evidence kept apart: answer screens with scored: false (reading, writing).
  const unscored = screens.filter((s) => !s.scored && s.id in answers);
  const label = (id: string) => tp(`cpComponent_${id}` as 'cpComponent_retrieval');

  return (
    <div className="flex flex-col items-center gap-6 pt-6 text-center" role="status" data-checkpoint-result={result.state} data-attempt={attempt}>
      <span className={cn('grid h-20 w-20 place-items-center rounded-full', reached ? 'bg-success/15 text-success' : 'bg-warning/15 text-warning-ink')} aria-hidden>
        {reached ? <PartyPopper className="h-10 w-10" /> : <RotateCcw className="h-9 w-9" />}
      </span>
      <div className="space-y-2">
        <h1 dir="auto" data-result-heading="" className="text-[1.75rem] font-extrabold leading-tight tracking-tight text-foreground">
          {heading}
        </h1>
        {reached && allItemsRight && result.canDo === 3 && <p data-all-first-try="" className="text-lg text-muted-foreground">{tp('cpAllFirstTry')}</p>}
        {attempt > 1 && <p className="text-sm text-muted-foreground">{tp('cpAttempt', { n: attempt })}</p>}
      </div>

      <Card className="w-full space-y-2 text-start" data-breakdown="">
        <p className="text-sm font-semibold text-muted-foreground">{tp('cpBreakdown')}</p>
        <ul className="space-y-1.5">
          {scoring.components.map((c) => {
            const items = (c as { screens?: string[] }).screens ?? [];
            const value = items.length
              ? tp('cpItems', { right: items.filter((id) => answers[id] === true).length, total: items.length })
              : tp(`cpRubric_${result.canDo}` as 'cpRubric_3');
            return (
              <li key={c.id} data-component={c.id} className="flex items-baseline justify-between gap-3">
                <span className="text-foreground">{label(c.id)}</span>
                <span className="text-end font-semibold text-foreground">{value}</span>
              </li>
            );
          })}
        </ul>
        {unscored.length > 0 && (
          <div className="border-t border-border pt-2" data-unscored="">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{tp('cpNotScored')}</p>
            <ul className="space-y-1">
              {unscored.map((s) => (
                <li key={s.id} className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="text-muted-foreground">{s.type === 'text_input' ? tp('cpWriting') : tp('cpReading')}</span>
                  <span className="text-end text-muted-foreground">{s.type === 'text_input' ? tp('cpWritingDone') : answers[s.id] ? tp('cpRightFirst') : tp('cpNotFirst')}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Card>

      {(wrong.length > 0 || (!reached && retryTarget?.focus_card) || (reached && result.canDo < 3 && result.weakestTurn)) && (
        <Card className="w-full space-y-2 text-start" data-practise="">
          <p className="text-sm font-semibold text-muted-foreground">{t('practiseThis')}</p>
          <ul className="space-y-1.5">
            {wrong.map((s) => {
              const { what, answer } = practiseLine(s);
              return (
                <li key={s.id} data-practise-item={s.id}>
                  <span className="text-muted-foreground">{what}</span>
                  {answer && <span dir="auto" className="block text-lg font-bold text-foreground">{answer}</span>}
                </li>
              );
            })}
            {retryTarget?.focus_card && (
              <li data-practise-item="conversation">
                <span className="text-muted-foreground">{label('can_do')}</span>
                <span dir="auto" className="block text-lg font-bold text-foreground">{retryTarget.focus_card}</span>
              </li>
            )}
          </ul>
        </Card>
      )}

      {reached && results && results.passed.can_do_list.length > 0 && (
        <Card className="w-full text-start">
          <p className="mb-2 text-sm font-semibold text-muted-foreground">{tp('cpInThis')}</p>
          <ul className="list-disc space-y-1 ps-5">
            {results.passed.can_do_list.map((item) => (
              <li key={item} dir="auto" className="text-foreground">{item}</li>
            ))}
          </ul>
        </Card>
      )}
      {reached && strength && <p dir="auto" className="text-muted-foreground">{strength}</p>}

      {history.length > 0 && (
        <Card className="w-full text-start" data-attempt-history="">
          <p className="mb-1 text-sm font-semibold text-muted-foreground">{tp('cpHistory')}</p>
          <ul className="space-y-0.5 text-sm text-muted-foreground">
            {history.map((h) => (
              <li key={h.attempt}>
                {tp('cpHistoryLine', {
                  n: h.attempt,
                  state: h.result.state === 'not_yet' ? tp('cpNotYetShort') : h.result.canDo === 3 ? tp('cpPassed') : tp('cpPassedSupport'),
                })}
                {h.practised ? ` · ${tp('cpPractised')}` : ''}
              </li>
            ))}
          </ul>
        </Card>
      )}

      <div className="flex flex-col items-center gap-2">
        <button type="button" data-fresh-attempt="" onClick={onFreshAttempt} className="text-sm font-semibold text-primary underline underline-offset-2">
          {tp('cpFresh')}
        </button>
        <button type="button" onClick={onSecondary} className="text-sm font-medium text-muted-foreground underline underline-offset-2">
          {reached ? (results?.passed.secondary_cta ?? t('continueAnyway')) : (results?.not_yet.secondary_cta ?? t('continueAnyway'))}
        </button>
      </div>
    </div>
  );
};
