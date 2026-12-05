'use client';

// Course lessons and checkpoints (GET /lessons/:key/session): every step in order, one thing per screen, resuming
// at the first step not yet done. A checkpoint is server-scored with single attempts and marks which steps are
// assessed. At the end the server completes the lesson (and scores a checkpoint); the XP the server recorded is shown.
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PlayerAction, PlayerShell } from '@/components/study/player/PlayerShell';
import { useAnnounceRewards } from '@/contexts/RewardsContext';
import { useRouter } from '@/i18n/navigation';
import { asLearningError, learningApi, type LearningApiError } from '@/lib/learning/api';
import type { ActivityInstance, CompleteResult, LessonSession, StepView } from '@/lib/learning/types';
import type { SessionResult } from '@/types/progress';
import { ActivityView } from '../ActivityView';
import { ErrorPanel } from '../States';
import { LessonResult } from './LessonResult';
import { useSessionStats } from './useSessionStats';
import { BlockedEnd, blockedSteps, UnavailableStep } from './UnavailableStep';
import { resumeIndex } from './lessonFlow';

interface Cursor { step: number; turn: number }


export const LessonPlayer: React.FC<{ session: LessonSession; backHref: string; onReload: () => void }> = ({ session, backHref, onReload }) => {
  const t = useTranslations('learn.player');
  const router = useRouter();
  const announce = useAnnounceRewards();
  const stats = useSessionStats();
  const lang = session.lesson.language;
  const checkpoint = session.lesson.kind === 'checkpoint';
  const steps = useMemo(() => session.blocks.flatMap((b) => b.steps), [session]);
  // Resume: the first step the learner hasn't finished.
  const [cursor, setCursor] = useState<Cursor>(() => ({ step: resumeIndex(steps), turn: 0 }));
  const [completing, setCompleting] = useState(false);
  const [result, setResult] = useState<CompleteResult | null>(null);
  const [reward, setReward] = useState<SessionResult | null>(null);
  const [error, setError] = useState<LearningApiError | null>(null);
  const [skipped, setSkipped] = useState<string[]>([]);
  const allDone = steps.length > 0 && steps.every((s) => s.outcome?.done);
  const blocked = blockedSteps(steps, skipped);
  const atEnd = cursor.step >= steps.length || (allDone && cursor.step === 0 && steps[0]?.outcome?.done);
  const step: StepView | undefined = atEnd ? undefined : steps[cursor.step];
  const instance: ActivityInstance | undefined = step?.instances[cursor.turn];

  useEffect(() => stats.begin(), [stats]);

  const complete = useCallback(async () => {
    setCompleting(true);
    setError(null);
    try {
      const r = await learningApi.completeLesson(session.lesson.key);
      setResult(r);
      // The server recorded the XP (answers as they were checked, the completion now): show and announce it.
      const shown = stats.settle(r.reward);
      setReward(shown);
      announce(shown, 'extras');
    } catch (err) {
      setError(asLearningError(err));
    } finally {
      setCompleting(false);
    }
  }, [session.lesson.key, announce, stats]);

  const next = () => {
    if (step && cursor.turn + 1 < step.instances.length) setCursor({ step: cursor.step, turn: cursor.turn + 1 });
    else setCursor({ step: cursor.step + 1, turn: 0 });
  };

  if (result) {
    return (
      <PlayerShell onExit={() => router.push(backHref)} progress={null} streak={0}>
        <LessonResult result={result} title={session.lesson.title} reward={reward} stats={{ correct: stats.correct, total: stats.total, seconds: stats.seconds() }} backHref={backHref} onRetry={onReload} />
      </PlayerShell>
    );
  }

  const progress = steps.length ? Math.round((Math.min(cursor.step, steps.length) / steps.length) * 100) : 0;
  return (
    <PlayerShell onExit={() => router.push(backHref)} progress={progress} streak={stats.streak}>
      {checkpoint && cursor.step === 0 && cursor.turn === 0 && (
        <p className="mb-4 rounded-2xl bg-info/10 px-4 py-3 text-sm text-foreground">{t('checkpointIntro')}</p>
      )}
      {step && checkpoint && step.instances.length > 0 && !['cover', 'conversation_brief'].includes(step.instances[0]!.activity) && (
        <Badge className="mb-3" variant={step.scored ? 'default' : 'secondary'}>{step.scored ? t('assessed') : t('practice')}</Badge>
      )}
      {step && instance && (
        <ActivityView
          key={instance.instance_id}
          instance={instance}
          lang={lang}
          streak={stats.streak}
          onAttempt={stats.reward}
          onFinished={(o) => { stats.record(o); next(); }}
        />
      )}
      {step && !instance && (
        <UnavailableStep reason={step.unavailable} required={step.role === 'required'} onSkip={() => { setSkipped((s) => [...s, step.key]); next(); }} />
      )}
      {!step && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">{t('lessonEnd')}</h2>
          <p className="text-muted-foreground">{t('lessonEndHint')}</p>
          {error && <ErrorPanel error={error} />}
          {error?.code === 'lesson_incomplete' && <Button variant="outline" onClick={onReload}>{t('reload')}</Button>}
          {/* A required step couldn't be shown: the server won't count the lesson as finished, so Finish isn't offered. */}
          {blocked.length > 0
            ? <BlockedEnd count={blocked.length} onBack={() => router.push(backHref)} />
            : <PlayerAction onClick={() => void complete()} loading={completing}>{checkpoint ? t('finishCheckpoint') : t('finishLesson')}</PlayerAction>}
        </div>
      )}
    </PlayerShell>
  );
};
