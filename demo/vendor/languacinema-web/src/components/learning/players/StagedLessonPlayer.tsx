'use client';

// Staged media lessons (films, YouTube videos, novel chapters): the server decides what is visible in a stage
// (packages/learning stagedLesson: retries after a miss, follow-ups, groups); the player shows one step at a time
// and asks again after each step. Side notes sit beside their lines; the lesson's lines (with the learner's
// approved translations) are always one tap away. A stage is completed on the server before the next one.
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { BookOpen, ListVideo } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { PlayerAction, PlayerShell } from '@/components/study/player/PlayerShell';
import { useLearningAudio } from '@/components/words/useLearningAudio';
import { useAnnounceRewards } from '@/contexts/RewardsContext';
import { useRouter } from '@/i18n/navigation';
import { asLearningError, learningApi, type LearningApiError } from '@/lib/learning/api';
import type { CompleteResult, LessonSession, StepView } from '@/lib/learning/types';
import type { SessionResult } from '@/types/progress';
import { ActivityView } from '../ActivityView';
import { ClipView } from '../ClipView';
import { NoteView } from '../Presentation';
import { ErrorPanel } from '../States';
import { LessonResult } from './LessonResult';
import { useSessionStats } from './useSessionStats';
import { BlockedEnd, blockedSteps, UnavailableStep } from './UnavailableStep';
import { currentStagedStep } from './lessonFlow';


export const StagedLessonPlayer: React.FC<{ initial: LessonSession; backHref: string }> = ({ initial, backHref }) => {
  const t = useTranslations('learn.staged');
  const router = useRouter();
  const announce = useAnnounceRewards();
  const stats = useSessionStats();
  const player = useLearningAudio();
  const [session, setSession] = useState(initial);
  const [turn, setTurn] = useState(0);
  const [skipped, setSkipped] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<LearningApiError | null>(null);
  const [result, setResult] = useState<CompleteResult | null>(null);
  const [reward, setReward] = useState<SessionResult | null>(null);
  const [panel, setPanel] = useState<'notes' | 'lines' | null>(null);
  const key = session.lesson.key;
  const lang = session.lesson.language;
  const stages = session.lesson.stages;
  const stageIndex = Math.max(0, stages.findIndex((s) => s.key === session.stage));
  const stage = stages[stageIndex];

  useEffect(() => stats.begin(), [stats]);

  const steps = useMemo(() => session.blocks.flatMap((b) => b.steps.map((s) => ({ ...s, optional: !!b.optional || s.role === 'optional' }))), [session]);
  // Steps that can't be built (a missing film file, a missing recording) are shown as unavailable, never skipped silently.
  const current: (StepView & { optional: boolean }) | undefined = currentStagedStep(steps, skipped);
  const instance = current?.instances[turn];
  const blocked = blockedSteps(steps.map((s) => ({ ...s, role: s.optional ? 'optional' : s.role })), skipped);
  const lineMeanings = useMemo(() => Object.fromEntries((session.media?.lines ?? []).map((l) => [l.id, l.translation])), [session.media]);

  const refresh = useCallback(async (stageKey: string) => {
    setBusy(true);
    setError(null);
    try {
      setSession(await learningApi.lessonSession(key, stageKey));
      setTurn(0);
    } catch (err) {
      setError(asLearningError(err));
    } finally {
      setBusy(false);
    }
  }, [key]);

  const finishStage = async () => {
    if (!stage) return;
    setBusy(true);
    setError(null);
    try {
      const r = await learningApi.completeLesson(key, stage.key);
      const shown = stats.settle(r.reward);
      const nextStage = stages[stageIndex + 1];
      if (nextStage) {
        setSkipped([]);
        setSession(await learningApi.lessonSession(key, nextStage.key));
        setTurn(0);
      } else {
        setResult(r);
        setReward(shown);
        announce(shown, 'extras');
      }
    } catch (err) {
      setError(asLearningError(err));
    } finally {
      setBusy(false);
    }
  };

  if (result) {
    return (
      <PlayerShell onExit={() => router.push(backHref)} progress={null} streak={0}>
        <LessonResult result={result} title={session.lesson.title} reward={reward} stats={{ correct: stats.correct, total: stats.total, seconds: stats.seconds() }} backHref={backHref} />
      </PlayerShell>
    );
  }

  const progress = session.progress.total ? Math.round((session.progress.done / session.progress.total) * 100) : 0;
  const media = session.media;
  const allLines = media?.lines ?? [];
  const sourceUrl = media?.source?.youtube_id ? `youtube:${media.source.youtube_id}` : media?.source?.media_url ?? null;
  return (
    <PlayerShell onExit={() => router.push(backHref)} progress={progress} streak={stats.streak} wide>
      <header className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">{t('stageOf', { n: stageIndex + 1, total: stages.length })}</p>
          <h1 dir="auto" className="text-lg font-bold text-foreground">{stage?.title}</h1>
        </div>
        <div className="flex gap-1.5">
          {session.side_notes.length > 0 && <Button variant="ghost" size="sm" onClick={() => setPanel('notes')}><BookOpen className="h-4 w-4" aria-hidden />{t('notes', { count: session.side_notes.length })}</Button>}
          {allLines.length > 0 && sourceUrl && <Button variant="ghost" size="sm" onClick={() => setPanel('lines')}><ListVideo className="h-4 w-4" aria-hidden />{t('lines')}</Button>}
        </div>
      </header>

      {error && <ErrorPanel error={error} onRetry={() => stage && void refresh(stage.key)} />}

      {media?.source && !media.source.media_url && !media.source.youtube_id && (
        <p role="status" className="mb-4 rounded-2xl bg-warning/10 px-4 py-3 text-sm text-foreground" data-media-missing="">{t('mediaMissing')}</p>
      )}

      {current && !instance && (
        <UnavailableStep reason={current.unavailable} required={!current.optional && current.role === 'required'} onSkip={() => { setSkipped((x) => [...x, current.key]); setTurn(0); }} />
      )}

      {current && instance && (
        <>
          {current.label && <p dir="auto" className="mb-2 text-sm font-semibold text-muted-foreground">{current.label}</p>}
          {current.optional && <p className="mb-2 text-xs text-muted-foreground">{t('optional')}</p>}
          <ActivityView
            key={instance.instance_id}
            instance={instance}
            lang={lang}
            streak={stats.streak}
            lineMeanings={lineMeanings}
            onAttempt={stats.reward}
            onFinished={(o) => {
              stats.record(o);
              // A conversation plays all its turns before the stage is asked again.
              if (turn + 1 < current.instances.length) setTurn(turn + 1);
              else if (stage) void refresh(stage.key);
            }}
          />
          {current.optional && !busy && (
            <div className="mt-3 text-center">
              <Button variant="link" size="sm" onClick={() => { setSkipped((s) => [...s, current.key]); setTurn(0); }}>{t('skipOptional')}</Button>
            </div>
          )}
        </>
      )}

      {!current && !busy && (
        <div className="space-y-4" data-stage-done={stage?.key ?? ''}>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">{t('stageDone', { stage: stage?.title ?? '' })}</h2>
          <p className="text-muted-foreground">{stageIndex + 1 < stages.length ? t('stageDoneHint') : t('lastStageHint')}</p>
          {/* A required step of this stage couldn't be shown: the server won't complete the stage, so going on isn't offered. */}
          {blocked.length > 0
            ? <BlockedEnd count={blocked.length} onBack={() => router.push(backHref)} />
            : (
              <PlayerAction onClick={() => void finishStage()} loading={busy}>
                {stageIndex + 1 < stages.length ? (stage?.next_label ?? t('nextStage')) : t('finishLesson')}
              </PlayerAction>
            )}
        </div>
      )}

      <Dialog open={panel === 'notes'} onClose={() => setPanel(null)} title={t('notesTitle')}>
        <div className="space-y-3">
          {session.side_notes.flatMap((s) => s.instances.map((i) => <NoteView key={i.instance_id} instance={i} lang={lang} player={player} compact />))}
        </div>
      </Dialog>
      <Dialog open={panel === 'lines'} onClose={() => setPanel(null)} title={t('linesTitle')}>
        {sourceUrl && allLines.length > 0 && (
          <ClipView clip={{ media_url: sourceUrl, window: [allLines[0]!.start, allLines[allLines.length - 1]!.end], lines: allLines }} lang={lang} meanings={lineMeanings} />
        )}
      </Dialog>
    </PlayerShell>
  );
};
