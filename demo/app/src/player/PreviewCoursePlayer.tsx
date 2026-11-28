// PREVIEW FORK of LanguaCinema web/src/components/course-player/CoursePlayer.tsx (re-forked 31 Oct 2026
// after the app's redesign). Kept as close to the app's file as possible. Changes, all marked "PREVIEW":
//   1. imports point at the app's course-player through the @/ alias;
//   2. ScreenView renders the proposed screen types and preview forks from ../proposed-screens
//      (reply_choice, open_response, word_forms, recap, dialogue.listen_first; forks of the notice,
//      answer, reorder and guided-exchange screens); see ../proposed-screens/README.md;
//   3. needsAnswer knows the proposed answer screens;
//   4. an optional onScreenChange callback tells the reviewer drawer which screen is on stage;
//   5. proposed groups (ENG-02/03): a "set" group of language cards plays as one page (each card is
//      still reported as viewed), a "sequence" group shows its answer screens one at a time in a
//      shared frame; and the proposed matching screen (ENG-04).
'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Flame, X } from 'lucide-react';
import { useFeedback } from '@/contexts/ExperienceContext';
import { cn } from '@/lib/utils';
import type { SessionResult } from '@/types/progress';
import {
  mergeRetryTurns,
  scoreCheckpoint,
  type CheckpointResult,
  type CheckpointScoringSpec,
  type TurnReport,
} from '@/lib/course/checkpointScoring';
import type { StoryLessonItem } from '@/types';
import type {
  ChapterCompletion,
  CheckpointResults,
  LcScenario,
  LearnerDetails,
  LessonCompletion,
  LessonScreenDoc,
  LessonScreenPayload,
  RetryTarget,
} from '@/types/course';
import { LessonAudioProvider } from '@/components/course-player/LessonAudio';
import { LessonStreakContext } from '@/components/course-player/lessonSession';
import { runtimeLanguageOf } from '@/lib/course/contentLanguage';
import { textDirection } from '@/lib/languages';
import { CompletionView } from '@/components/course-player/CompletionView';
import { ChapterCompleteView, CheckpointIntroView, CheckpointResultView } from '@/components/course-player/screens/CheckpointScreens';
import { ChoiceBlock } from '@/components/course-player/screens/ChoiceBlock';
import { AiConversationView, AiSetupView } from '@/components/course-player/screens/ConversationScreens';
import { DialogueView } from '@/components/course-player/screens/DialogueView';
import {
  ComparisonView,
  LanguageCardView,
  LessonOpeningView,
  PendingScreenView,
  PhraseSetView,
  SituationView,
} from '@/components/course-player/screens/TeachingScreens';
// PREVIEW: proposed screen types and forks (see ../proposed-screens/README.md).
import { ListenFirstDialogueView } from '../proposed-screens/ListenFirstDialogueView';
import { OpenResponseView } from '../proposed-screens/OpenResponseView';
import { RecapView } from '../proposed-screens/RecapView';
import { ReplyChoiceView } from '../proposed-screens/ReplyChoiceView';
import { WordFormsView } from '../proposed-screens/WordFormsView';
import { AnswerScreenPlus } from '../proposed-screens/AnswerScreenPlus';
import { ReorderPlus } from '../proposed-screens/ReorderPlus';
import { GuidedExchangePlus } from '../proposed-screens/GuidedExchangePlus';
import { NoticePlus, type NoticePlusScreen } from '../proposed-screens/NoticePlus';
import { MatchingView } from '../proposed-screens/MatchingView';
import { GroupFrame, GroupSetView, groupRange } from '../proposed-screens/Groups';
import { LanguageCardPlus, PhraseSetPlus, type LanguageCardPlusScreen, type PhraseSetPlusScreen } from '../proposed-screens/TeachingPlus';
import type { ListenFirstDialogueScreen, PreviewScreenPayload } from '../proposed-screens/types';

// PREVIEW: the summary type is the app's own (CompletionView imports it from there).
import type { LessonSummary } from '@/components/course-player/CoursePlayer';
export type { LessonSummary };

/** Screens that wait for an answer before Continue unlocks. */
const needsAnswer = (screen: PreviewScreenPayload | undefined, scenarios: Map<string, LcScenario>): boolean =>
  !!screen &&
  (screen.type === 'choice' ||
    screen.type === 'speaking' ||
    screen.type === 'text_input' ||
    screen.type === 'pronunciation' ||
    screen.type === 'guided_exchange' ||
    screen.type === 'reorder' ||
    // PREVIEW: proposed answer screens
    screen.type === 'reply_choice' ||
    screen.type === 'open_response' ||
    screen.type === 'matching' ||
    (screen.type === 'ai_conversation' && scenarios.has(screen.scenario_id)) ||
    (screen.type === 'notice' && !!screen.check) ||
    (screen.type === 'comparison' && !!screen.check));

const payloadOf = (item: StoryLessonItem | undefined): PreviewScreenPayload | undefined =>
  (item?.content as LessonScreenDoc | null | undefined)?.payload as PreviewScreenPayload | undefined;

type Phase =
  | { kind: 'screens' }
  | { kind: 'finished' } // lesson completion
  | { kind: 'result' } // checkpoint result
  | { kind: 'retry'; target: RetryTarget; attempt: number }
  | { kind: 'chapter_complete' };

/**
 * Plays a lesson made of authored screens (lc-lesson content): stable top chrome with close +
 * progress, one screen at a time, and a single bottom call to action that stays disabled until
 * the screen's task is done.
 *
 * Lessons end on their completion screen. Checkpoints (kind "checkpoint" with scoring) instead
 * score the attempt (D3–D5), show the result, offer the targeted retry for "not yet" (D12) or
 * continuing anyway (D17), and after a pass show the chapter completion screen.
 */
export const PreviewCoursePlayer: React.FC<{
  items: StoryLessonItem[];
  completion: LessonCompletion | null;
  /** The lesson's scripted conversation scenarios, used by conversation screens. */
  scenarios: LcScenario[];
  kind?: 'lesson' | 'checkpoint';
  scoring?: CheckpointScoringSpec;
  results?: CheckpointResults;
  chapterCompletion?: ChapterCompletion | null;
  /** Called once per screen when the learner moves past it. `firstTryCorrect` is null for screens without an answer. */
  onReview: (item: StoryLessonItem, firstTryCorrect: boolean | null) => void;
  /**
   * Called once when the last screen is done, with the time and the first-try score; the
   * returned result (XP, streak) is shown on the completion screen.
   */
  onFinish: (summary: LessonSummary) => Promise<SessionResult | null> | void;
  /** Called when the learner leaves before the end, so the time still counts. */
  onLeave?: (summary: LessonSummary) => void;
  /** Called with every checkpoint result, including after a retry (the latest result replaces the earlier one). */
  onCheckpointResult?: (result: CheckpointResult) => void;
  onExit: () => void;
  /** The final call to action (lesson done, checkpoint passed, chapter done): on to what's next. Defaults to onExit. */
  onContinue?: () => void;
  /** PREVIEW: the screen on stage changed (null outside the screens). */
  onScreenChange?: (screenId: string | null) => void;
}> = ({ items, completion, scenarios, kind, scoring, results, chapterCompletion, onReview, onFinish, onLeave, onCheckpointResult, onExit, onContinue, onScreenChange }) => {
  const goOn = onContinue ?? onExit;
  const t = useTranslations('lesson.player');
  const feedback = useFeedback();
  const isCheckpoint = kind === 'checkpoint' && !!scoring;
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>({ kind: 'screens' });
  // item id → correct on the first attempt; set once the screen's task is done
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [conversation, setConversation] = useState<{ turns: TurnReport[]; learner: LearnerDetails } | null>(null);
  const [result, setResult] = useState<CheckpointResult | null>(null);
  // First-try answers in a row, and the outcome of the screen on stage (tints the button).
  const [streak, setStreak] = useState(0);
  const [lastOutcome, setLastOutcome] = useState<boolean | null>(null);
  const [session, setSession] = useState<{ summary: LessonSummary; reward: SessionResult | null } | null>(null);
  const finished = useRef(false);
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const scenarioById = useMemo(() => new Map(scenarios.map((s) => [s.id, s])), [scenarios]);
  // "What can I say?" help in a conversation reuses the useful language from its setup screen.
  const helpPhrases = useMemo(() => {
    const byScenario = new Map<string, string[]>();
    for (const it of items) {
      const payload = payloadOf(it);
      if (payload?.type === 'ai_setup') byScenario.set(payload.scenario_id, payload.useful_language);
    }
    return byScenario;
  }, [items]);
  const itemByScreenId = useMemo(() => new Map(items.map((it) => [payloadOf(it)?.id ?? it._id, it])), [items]);
  const conversationItem = useMemo(() => items.find((it) => payloadOf(it)?.type === 'ai_conversation'), [items]);

  // The item on stage: the current lesson screen, or the screen being retried.
  const stageItem =
    phase.kind === 'screens'
      ? items[index]
      : phase.kind === 'retry'
        ? phase.target.trigger?.critical_screen
          ? itemByScreenId.get(phase.target.trigger.critical_screen)
          : conversationItem
        : undefined;
  const stageScreen = payloadOf(stageItem);
  // PREVIEW: report the screen on stage to the reviewer drawer.
  useEffect(() => {
    onScreenChange?.(stageScreen?.id ?? null);
  }, [stageScreen?.id, onScreenChange]);
  const waiting = (phase.kind === 'screens' || phase.kind === 'retry') && needsAnswer(stageScreen, scenarioById) && !!stageItem && !(stageItem._id in answers);
  // PREVIEW: the group around the screen on stage (only in the normal flow, not in a targeted retry).
  const payloads = useMemo(() => items.map(payloadOf), [items]);
  const stageGroup = phase.kind === 'screens' ? groupRange(payloads, index) : null;
  const setGroup = stageGroup?.group.mode === 'set' ? stageGroup : null;

  const markAnswered = (firstTryCorrect: boolean) => {
    if (!stageItem) return;
    const id = stageItem._id;
    if (id in answers) return;
    setAnswers((a) => (id in a ? a : { ...a, [id]: firstTryCorrect }));
    setStreak((n) => (firstTryCorrect ? n + 1 : 0));
    setLastOutcome(firstTryCorrect);
  };

  const summaryNow = (passed?: boolean): LessonSummary => {
    const values = Object.values(answers);
    return {
      timeSpentSec: Math.round((Date.now() - startedAt.current) / 1000),
      correct: values.filter(Boolean).length,
      total: values.length,
      passed,
    };
  };

  /** Reports the finished lesson once; keeps the reward for the completion screen. */
  const finish = (passed?: boolean) => {
    if (finished.current) return;
    finished.current = true;
    const summary = summaryNow(passed);
    setSession({ summary, reward: null });
    void Promise.resolve(onFinish(summary)).then((reward) => reward && setSession({ summary, reward }));
  };

  const exit = () => {
    if (!finished.current && Object.keys(answers).length + index > 0) onLeave?.(summaryNow());
    onExit();
  };

  const recordConversation = (turns: TurnReport[], learner: LearnerDetails) => {
    setConversation((previous) =>
      phase.kind === 'retry' && previous
        ? { turns: mergeRetryTurns(previous.turns, turns), learner: { ...previous.learner, ...learner } }
        : { turns, learner }
    );
  };

  const showResult = (): CheckpointResult | null => {
    if (!scoring) return null;
    const scoredItems: Record<string, boolean> = {};
    for (const it of items) {
      const payload = payloadOf(it);
      if (payload?.scored && it._id in answers) scoredItems[payload.id] = answers[it._id] as boolean;
    }
    const next = scoreCheckpoint(scoring, scoredItems, conversation?.turns ?? null);
    setResult(next);
    setPhase({ kind: 'result' });
    onCheckpointResult?.(next);
    if (next.state === 'not_yet') feedback.reveal();
    else feedback.celebrate({ confetti: next.state === 'mastered', sound: next.state === 'mastered' ? 'celebrate' : 'complete' });
    return next;
  };

  const retryTarget = useMemo((): RetryTarget | null => {
    if (!result || result.state !== 'not_yet' || !scoring) return null;
    const targets = results?.not_yet.retry_targets ?? [];
    for (const id of result.criticalMissed) {
      const target = targets.find((t) => t.trigger?.critical_screen === id);
      if (target) return target;
    }
    if (result.canDo < scoring.pass.can_do_min && result.weakestTurn) {
      const move = result.weakestTurn.move;
      const target = targets.find((t) => t.trigger?.learner_move === move && conversationItem);
      if (target) return target;
    }
    return null;
  }, [result, results, scoring, conversationItem]);

  /** Starts the targeted retry, or the whole checkpoint again when no target applies. */
  const retry = () => {
    if (!retryTarget) {
      setAnswers({});
      setConversation(null);
      setResult(null);
      setIndex(0);
      setPhase({ kind: 'screens' });
      return;
    }
    const retried = retryTarget.trigger?.critical_screen ? itemByScreenId.get(retryTarget.trigger.critical_screen) : conversationItem;
    if (retried) {
      setAnswers((a) => {
        const rest = { ...a };
        delete rest[retried._id];
        return rest;
      });
    }
    setPhase((p) => ({ kind: 'retry', target: retryTarget, attempt: (p.kind === 'retry' ? p.attempt : 0) + 1 }));
  };

  // "Try that part again": start at the character line just before the learner turn to retry.
  const conversationRetry = (() => {
    if (phase.kind !== 'retry' || !phase.target.trigger?.learner_move) return null;
    const screen = payloadOf(conversationItem);
    const scenario = screen?.type === 'ai_conversation' ? scenarioById.get(screen.scenario_id) : undefined;
    if (!scenario) return null;
    const turnIndex = scenario.turns.findIndex((t) => 'learner' in t && t.learner.move === phase.target.trigger?.learner_move);
    const before = scenario.turns[turnIndex - 1];
    const startAt = turnIndex > 0 && before && !('learner' in before) ? turnIndex - 1 : Math.max(turnIndex, 0);
    return { startAt, learner: conversation?.learner ?? {} };
  })();

  const next = () => {
    switch (phase.kind) {
      case 'finished':
      case 'chapter_complete':
        goOn();
        return;
      case 'result':
        if (result?.state === 'not_yet') retry();
        else if (chapterCompletion) {
          setPhase({ kind: 'chapter_complete' });
          feedback.celebrate();
        } else goOn();
        break;
      case 'retry':
        showResult();
        break;
      case 'screens': {
        // PREVIEW: a "set" group is one page: every card in it is reported as viewed, then move past it.
        const last = setGroup ? setGroup.end : index;
        for (let i = index; i <= last; i++) {
          const item = items[i];
          if (item) onReview(item, needsAnswer(payloadOf(item), scenarioById) ? (answers[item._id] ?? false) : null);
        }
        setLastOutcome(null);
        if (last < items.length - 1) {
          setIndex(last + 1);
        } else if (isCheckpoint) {
          const scored = showResult();
          finish(!!scored && scored.state !== 'not_yet');
        } else {
          finish();
          setPhase({ kind: 'finished' });
          feedback.celebrate({ sound: 'complete' });
        }
        break;
      }
    }
    window.scrollTo({ top: 0 });
  };

  // Authored CTAs are lesson content (shown as written); the fallbacks are interface text.
  const ctaLabel = (() => {
    switch (phase.kind) {
      case 'screens':
        return stageScreen?.cta ?? t('continue');
      case 'finished':
        return completion?.cta ?? t('finish');
      case 'result':
        return result?.state === 'not_yet' ? (retryTarget?.cta ?? t('retryCheckpoint')) : (results?.passed.cta ?? t('continue'));
      case 'retry':
        return t('seeResults');
      case 'chapter_complete':
        return chapterCompletion?.cta ?? t('continue');
    }
  })();

  // Enter is the one way forward too (not while typing or on another button).
  const nextRef = useRef(next);
  nextRef.current = next;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.repeat || e.isComposing) return;
      const el = e.target as HTMLElement;
      if (el.closest('input, textarea, select, button, a, [contenteditable="true"]')) return;
      if (waitingRef.current) return;
      e.preventDefault();
      nextRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const waitingRef = useRef(waiting);
  waitingRef.current = waiting;

  const progress = phase.kind === 'screens' ? Math.round((index / Math.max(items.length, 1)) * 100) : 100;
  const scenarioForStrength = (() => {
    const screen = payloadOf(conversationItem);
    return screen?.type === 'ai_conversation' ? scenarioById.get(screen.scenario_id) : undefined;
  })();

  return (
    <div
      className="flex min-h-dvh flex-col bg-background text-foreground"
      // The course's language decides which way its lines read (see [data-content] in globals.css).
      style={{ '--content-direction': textDirection(runtimeLanguageOf(payloadOf(items[0])?.id)) === 'rtl' ? 'rtl' : 'ltr' } as React.CSSProperties}
    >
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-xl items-center gap-3 px-5 py-4">
          <button
            type="button"
            onClick={exit}
            aria-label={t('exit')}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-muted/60 hover:text-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
          <div
            className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted"
            role="progressbar"
            aria-label={t('progress')}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <div
              className={cn('h-full rounded-full transition-[width,background-color] duration-500 ease-out', streak >= 3 ? 'bg-streak' : 'bg-primary')}
              style={{ width: `${progress}%` }}
            />
          </div>
          {streak >= 3 && (
            <span
              key={streak}
              className="inline-flex shrink-0 animate-bounce-in items-center gap-1 rounded-full bg-streak/10 px-2.5 py-1 text-sm font-bold tabular-nums text-streak"
              title={t('inARow', { count: streak })}
            >
              <Flame className="h-4 w-4 fill-streak/30" aria-hidden />
              {streak}
              <span className="sr-only">{t('inARow', { count: streak })}</span>
            </span>
          )}
        </div>
      </header>

      <LessonStreakContext.Provider value={streak}>
      <main className="mx-auto w-full max-w-xl flex-1 px-5 pb-8 pt-2">
        {phase.kind === 'finished' && <CompletionView completion={completion} summary={session?.summary ?? null} reward={session?.reward ?? null} />}
        {phase.kind === 'result' && result && (
          <CheckpointResultView
            result={result}
            results={results}
            retryTarget={retryTarget}
            strength={result.canDo >= 2 ? (scenarioForStrength?.feedback_examples?.strength[0] ?? null) : null}
            onSecondary={exit}
            reward={session?.reward ?? null}
          />
        )}
        {phase.kind === 'chapter_complete' && chapterCompletion && <ChapterCompleteView completion={chapterCompletion} onSecondary={exit} />}
        {(phase.kind === 'screens' || phase.kind === 'retry') && stageItem && (
          <LessonAudioProvider
            key={phase.kind === 'retry' ? `retry-${phase.attempt}-${stageItem._id}` : stageItem._id}
            screenDocId={(stageItem.content as LessonScreenDoc | null | undefined)?._id ?? ''}
          >
            {/* PREVIEW: proposed groups (set: one page; sequence: shared frame). */}
            {setGroup ? (
              <GroupSetView group={setGroup.group} screens={payloads.slice(setGroup.start, setGroup.end + 1).filter((p): p is PreviewScreenPayload => !!p)} />
            ) : (
              (() => {
                const view = (
                  <ScreenView
                    screen={stageScreen}
                    scenarios={scenarioById}
                    helpPhrases={helpPhrases}
                    assessment={isCheckpoint}
                    conversationRetry={conversationRetry}
                    onConversationReport={recordConversation}
                    onResolved={markAnswered}
                    inSequence={stageGroup?.group.mode === 'sequence'}
                  />
                );
                return stageGroup?.group.mode === 'sequence' ? (
                  <GroupFrame group={stageGroup.group} position={index - stageGroup.start} total={stageGroup.end - stageGroup.start + 1}>
                    {view}
                  </GroupFrame>
                ) : (
                  view
                );
              })()
            )}
          </LessonAudioProvider>
        )}
      </main>
      </LessonStreakContext.Provider>

      <footer
        className="sticky bottom-0 z-20 border-t border-border/70 bg-background/90 backdrop-blur"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="mx-auto w-full max-w-xl px-5 py-4">
          <button
            type="button"
            onClick={next}
            disabled={waiting}
            className={cn(
              'h-14 w-full rounded-2xl text-lg font-semibold shadow-md transition-[background-color,transform,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98] disabled:bg-muted disabled:text-muted-foreground disabled:shadow-none',
              lastOutcome === true && phase.kind === 'screens'
                ? 'animate-pop bg-success text-success-foreground shadow-success/25 hover:bg-success/90'
                : 'bg-primary text-primary-foreground shadow-primary/20 hover:bg-primary/90'
            )}
          >
            <span dir="auto">{ctaLabel}</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

const ScreenView: React.FC<{
  screen: PreviewScreenPayload | undefined;
  scenarios: Map<string, LcScenario>;
  helpPhrases: Map<string, string[]>;
  /** Checkpoint lesson: scored items take one attempt; the conversation reports support for scoring. */
  assessment: boolean;
  conversationRetry: { startAt: number; learner: LearnerDetails } | null;
  onConversationReport: (turns: TurnReport[], learner: LearnerDetails) => void;
  onResolved: (firstTryCorrect: boolean) => void;
  /** PREVIEW: the screen is inside a "sequence" group (the frame carries the heading). */
  inSequence?: boolean;
}> = ({ screen, scenarios, helpPhrases, assessment, conversationRetry, onConversationReport, onResolved, inSequence = false }) => {
  if (!screen) return <PendingScreenView screen={null} />;
  switch (screen.type) {
    case 'lesson_opening':
      return <LessonOpeningView screen={screen} />;
    case 'situation':
      return <SituationView screen={screen} />;
    case 'language_card':
      // PREVIEW: fork when the card marks parts of the target or example (proposed highlight).
      return (screen as LanguageCardPlusScreen).target.highlight || (screen as LanguageCardPlusScreen).example?.highlight ? <LanguageCardPlus screen={screen as LanguageCardPlusScreen} /> : <LanguageCardView screen={screen} />;
    case 'phrase_set':
      // PREVIEW: fork when the first phrase is the one to learn (proposed lead_first).
      return (screen as PhraseSetPlusScreen).lead_first ? <PhraseSetPlus screen={screen as PhraseSetPlusScreen} /> : <PhraseSetView screen={screen} />;
    case 'notice':
      // PREVIEW: fork with optional example labels.
      return <NoticePlus screen={screen as NoticePlusScreen} onResolved={onResolved} />;
    case 'comparison':
      return <ComparisonView screen={screen} onResolved={onResolved} />;
    case 'choice':
      return (
        <ChoiceBlock
          prompt={screen.prompt}
          stimulus={screen.stimulus}
          contextLines={screen.context_lines}
          options={screen.options}
          transcriptAfter={screen.transcript_after}
          maxReplays={screen.max_replays}
          singleAttempt={assessment && screen.scored}
          onResolved={onResolved}
        />
      );
    case 'speaking':
    case 'text_input':
    case 'pronunciation':
      // PREVIEW: fork with fill-in completion and honest speaking/typing notes.
      return <AnswerScreenPlus screen={screen} onResolved={onResolved} inSequence={inSequence} />;
    case 'dialogue':
      // PREVIEW: listen_first variant; falls back to the app's DialogueView.
      return 'listen_first' in screen && screen.listen_first ? <ListenFirstDialogueView screen={screen as ListenFirstDialogueScreen} /> : <DialogueView screen={screen} />;
    case 'guided_exchange':
      // PREVIEW: fork with a collapsible "Your details" panel and per-turn phrase help.
      return <GuidedExchangePlus screen={screen} onResolved={onResolved} />;
    case 'reorder':
      // PREVIEW: fork that shows the finished sentence (and optional audio) once it's right.
      return <ReorderPlus screen={screen} singleAttempt={assessment && screen.scored} onResolved={onResolved} />;
    case 'ai_setup':
      return <AiSetupView screen={screen} scenario={scenarios.get(screen.scenario_id)} />;
    case 'ai_conversation':
      return (
        <AiConversationView
          screen={screen}
          scenario={scenarios.get(screen.scenario_id)}
          helpPhrases={helpPhrases.get(screen.scenario_id) ?? scenarios.get(screen.scenario_id)?.allowed_language ?? []}
          assessment={assessment && screen.scored}
          retry={conversationRetry}
          onReport={onConversationReport}
          onResolved={onResolved}
        />
      );
    case 'checkpoint_intro':
      return <CheckpointIntroView screen={screen} />;
    // PREVIEW: proposed screen types.
    case 'reply_choice':
      return <ReplyChoiceView screen={screen} onResolved={onResolved} />;
    case 'open_response':
      return <OpenResponseView screen={screen} onResolved={onResolved} />;
    case 'word_forms':
      return <WordFormsView screen={screen} />;
    case 'recap':
      return <RecapView screen={screen} />;
    case 'matching':
      return <MatchingView screen={screen} onResolved={onResolved} />;
    default:
      return <PendingScreenView screen={screen as Parameters<typeof PendingScreenView>[0]['screen']} />;
  }
};
