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
//   6. LX Design Audit v1: scene_sequence and pattern_explorer (presentation screens that unlock
//      Continue once every scene/model has been visited; nothing is recorded as an answer), the
//      footer's "Next scene" / Back while a scene_sequence is on stage, and forks for three-speaker
//      dialogues and role-play setups with a role card.
'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Flame, X } from 'lucide-react';
import { useFeedback } from '@/contexts/ExperienceContext';
import { cn } from '@/lib/utils';
import type { SessionResult } from '@/types/progress';
import {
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
import { ChapterCompleteView, CheckpointIntroView } from '@/components/course-player/screens/CheckpointScreens';
import { CheckpointResultPlus, type AttemptRecord } from '../proposed-screens/CheckpointResultPlus';
import { ChoiceBlock } from '@/components/course-player/screens/ChoiceBlock';
import { ListeningChoicePlus } from '../proposed-screens/ListeningChoicePlus';
import { MessagesStimulus, messagesOf } from '../proposed-screens/MessagesStimulus';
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
import { FormCompletionView } from '../proposed-screens/FormCompletionView';
import { OpenResponseView } from '../proposed-screens/OpenResponseView';
import { RecapView } from '../proposed-screens/RecapView';
import { ReplyChoiceView } from '../proposed-screens/ReplyChoiceView';
import { WordFormsView } from '../proposed-screens/WordFormsView';
import { AnswerScreenPlus } from '../proposed-screens/AnswerScreenPlus';
import { ReorderPlus } from '../proposed-screens/ReorderPlus';
import { GuidedExchangePlus } from '../proposed-screens/GuidedExchangePlus';
import { RoleCard, type RoleFacts } from '../proposed-screens/RoleCard';
import { NoticePlus, type NoticePlusScreen } from '../proposed-screens/NoticePlus';
import { MatchingView } from '../proposed-screens/MatchingView';
import { SceneSequenceView, type StageNav } from '../proposed-screens/SceneSequenceView';
import { PatternExplorerView } from '../proposed-screens/PatternExplorerView';
import { DialoguePlus } from '../proposed-screens/DialoguePlus';
import { AiSetupPlus } from '../proposed-screens/AiSetupPlus';
import { AiConversationPlus } from '../proposed-screens/AiConversationPlus';
import { GroupFrame, GroupSetView, groupRange } from '../proposed-screens/Groups';
import { LanguageCardPlus, PhraseSetPlus, type LanguageCardPlusScreen, type PhraseSetPlusScreen } from '../proposed-screens/TeachingPlus';
import type { ListenFirstDialogueScreen, ListeningLine, PreviewScreenPayload } from '../proposed-screens/types';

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
    screen.type === 'form_completion' ||
    (screen.type === 'ai_conversation' && scenarios.has(screen.scenario_id)) ||
    (screen.type === 'notice' && !!screen.check) ||
    (screen.type === 'comparison' && !!screen.check));

/**
 * PREVIEW (LX-01/LX-02): presentation screens that must be visited in full before Continue unlocks.
 * Visiting is not an answer: these screens never enter `answers` and report null to onReview.
 */
const needsVisit = (screen: PreviewScreenPayload | undefined): boolean =>
  !!screen && ((screen.type === 'scene_sequence' && screen.scenes.length > 1) || (screen.type === 'pattern_explorer' && screen.models.length > 1));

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
  const tp = useTranslations('lessonPreview');
  const feedback = useFeedback();
  const isCheckpoint = kind === 'checkpoint' && !!scoring;
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>({ kind: 'screens' });
  // item id → correct on the first attempt; set once the screen's task is done
  // PREVIEW (owner, 30 Nov 2026): an ungraded open_response is recorded as "submitted", never as right/wrong.
  const [answers, setAnswers] = useState<Record<string, boolean | 'submitted'>>({});
  const [conversation, setConversation] = useState<{ turns: TurnReport[]; learner: LearnerDetails } | null>(null);
  const [result, setResult] = useState<CheckpointResult | null>(null);
  // PREVIEW (owner decision 28 Nov 2026): a targeted retry after "not yet" is practice. It never
  // replaces the first-attempt evidence (this supersedes D12's "latest evidence replaces" here):
  // the result stays the first attempt's, and the practice outcome is kept beside it.
  const [practice, setPractice] = useState<{ done: boolean; firstTryCorrect: boolean | null; turns: TurnReport[] | null } | null>(null);
  // PREVIEW (owner decision 29 Nov 2026): a fresh full checkpoint attempt gets a new attempt number
  // and a reset support state; earlier results stay in this session's history (not persisted).
  const [attempt, setAttempt] = useState(1);
  const [history, setHistory] = useState<AttemptRecord[]>([]);
  // First-try answers in a row, and the outcome of the screen on stage (tints the button).
  const [streak, setStreak] = useState(0);
  const [lastOutcome, setLastOutcome] = useState<boolean | null>(null);
  const [session, setSession] = useState<{ summary: LessonSummary; reward: SessionResult | null } | null>(null);
  // PREVIEW (LX-01/LX-02): presentation screens fully visited (screen id → true), the footer while a
  // scene_sequence is on stage, and each presentation screen's local state for this lesson run.
  const [visited, setVisited] = useState<Record<string, true>>({});
  const [stageNav, setStageNav] = useState<StageNav | null>(null);
  const presentationMemory = useRef(new Map<string, unknown>());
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
  const waiting =
    phase.kind === 'retry'
      ? needsAnswer(stageScreen, scenarioById) && !practice?.done
      : phase.kind === 'screens' &&
        !!stageItem &&
        ((needsAnswer(stageScreen, scenarioById) && !(stageItem._id in answers)) ||
          // PREVIEW: "Next scene" stays available; the screen's own Continue waits for every scene/model.
          (needsVisit(stageScreen) && !visited[stageItem._id] && !stageNav?.next));
  const markVisited = useMemo(() => {
    const id = stageItem?._id;
    return () => {
      if (id) setVisited((v) => (v[id] ? v : { ...v, [id]: true }));
    };
  }, [stageItem?._id]);
  // PREVIEW: the group around the screen on stage (only in the normal flow, not in a targeted retry).
  const payloads = useMemo(() => items.map(payloadOf), [items]);
  const stageGroup = phase.kind === 'screens' ? groupRange(payloads, index) : null;
  const setGroup = stageGroup?.group.mode === 'set' ? stageGroup : null;

  const markAnswered = (firstTryCorrect: boolean) => {
    if (!stageItem) return;
    if (phase.kind === 'retry') {
      // PREVIEW: practice outcome only; the scored answer stays as it was.
      setPractice((p) => ({ done: true, firstTryCorrect, turns: p?.turns ?? null }));
      return;
    }
    const id = stageItem._id;
    if (id in answers) return;
    setAnswers((a) => (id in a ? a : { ...a, [id]: firstTryCorrect }));
    setStreak((n) => (firstTryCorrect ? n + 1 : 0));
    setLastOutcome(firstTryCorrect);
  };
  /** PREVIEW: an ungraded submission (open_response): one record, no streak, no accuracy, no tint. */
  const markSubmitted = () => {
    if (!stageItem || phase.kind === 'retry') return;
    const id = stageItem._id;
    setAnswers((a) => (id in a ? a : { ...a, [id]: 'submitted' }));
  };

  const summaryNow = (passed?: boolean): LessonSummary => {
    const values = Object.values(answers);
    return {
      timeSpentSec: Math.round((Date.now() - startedAt.current) / 1000),
      correct: values.filter((v) => v === true).length,
      total: values.filter((v) => v !== 'submitted').length,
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
    // PREVIEW: a retried part is practice; the scored conversation report stays the first attempt's.
    if (phase.kind === 'retry') {
      setPractice((p) => ({ done: p?.done ?? false, firstTryCorrect: p?.firstTryCorrect ?? null, turns }));
      return;
    }
    setConversation({ turns, learner });
  };

  const showResult = (): CheckpointResult | null => {
    if (!scoring) return null;
    const scoredItems: Record<string, boolean> = {};
    for (const it of items) {
      const payload = payloadOf(it);
      if (payload?.scored && typeof answers[it._id] === 'boolean') scoredItems[payload.id] = answers[it._id] as boolean;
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

  /** PREVIEW: a fresh full attempt: new attempt number, everything reset, the last result kept in the history. */
  const freshAttempt = () => {
    if (result) setHistory((h) => [...h, { attempt, result, practised: !!practice?.done }]);
    setAttempt((n) => n + 1);
    setAnswers({});
    setConversation(null);
    setResult(null);
    setPractice(null);
    setStreak(0);
    setLastOutcome(null);
    setVisited({});
    presentationMemory.current = new Map();
    finished.current = false;
    setIndex(0);
    setPhase({ kind: 'screens' });
    window.scrollTo({ top: 0 });
  };

  /** Starts the targeted retry, or (PREVIEW) a fresh full attempt when no target applies. */
  const retry = () => {
    if (!retryTarget) {
      freshAttempt();
      return;
    }
    // PREVIEW: the retried item keeps its scored answer; the retry is recorded as practice.
    setPractice({ done: false, firstTryCorrect: null, turns: null });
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
        // PREVIEW: after the practice, go on; the first-attempt result stands.
        if (result?.state === 'not_yet' && practice?.done) goOn();
        else if (result?.state === 'not_yet') retry();
        else if (chapterCompletion) {
          setPhase({ kind: 'chapter_complete' });
          feedback.celebrate();
        } else goOn();
        break;
      case 'retry':
        // PREVIEW: back to the first-attempt result (not re-scored), now with the practice noted.
        setPhase({ kind: 'result' });
        break;
      case 'screens': {
        // PREVIEW: inside a scene_sequence the footer moves to the next scene first.
        if (stageNav?.next) {
          stageNav.next();
          return;
        }
        // PREVIEW: a "set" group is one page: every card in it is reported as viewed, then move past it.
        const last = setGroup ? setGroup.end : index;
        for (let i = index; i <= last; i++) {
          const item = items[i];
          if (item) onReview(item, needsAnswer(payloadOf(item), scenarioById) ? (answers[item._id] === 'submitted' ? null : ((answers[item._id] as boolean | undefined) ?? false)) : null);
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
        return stageNav?.label ?? stageScreen?.cta ?? t('continue');
      case 'finished':
        return completion?.cta ?? t('finish');
      case 'result':
        if (result?.state === 'not_yet' && practice?.done) return t('continue');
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
        {/* PREVIEW: the screens recorded as answered (id → first try), for the preview's checks. */}
        <div data-answer-log={JSON.stringify(answers)} hidden />
        {phase.kind === 'result' && result && (
          // PREVIEW: the scored evidence, for the checkpoint tests (first attempt and any practice).
          <div data-checkpoint-evidence={JSON.stringify({ result, practice, attempt, history })} hidden />
        )}
        {phase.kind === 'result' && result && practice?.done && (
          <p dir="auto" data-practice-note="" className="mb-4 rounded-2xl bg-primary/5 px-4 py-3 text-primary">
            {tp('practiceKeepsFirst')}
          </p>
        )}
        {phase.kind === 'result' && result && scoring && (
          // PREVIEW: the result wording, breakdown, practice list and attempts (CheckpointResultPlus).
          <CheckpointResultPlus
            result={result}
            results={results}
            retryTarget={retryTarget}
            strength={result.canDo >= 2 ? (scenarioForStrength?.feedback_examples?.strength[0] ?? null) : null}
            scoring={scoring}
            screens={payloads.filter((p): p is PreviewScreenPayload => !!p)}
            answers={Object.fromEntries(Object.entries(answers).filter(([, v]) => typeof v === 'boolean')) as Record<string, boolean>}
            attempt={attempt}
            history={history}
            onFreshAttempt={freshAttempt}
            onSecondary={exit}
          />
        )}
        {phase.kind === 'chapter_complete' && chapterCompletion && <ChapterCompleteView completion={chapterCompletion} onSecondary={exit} />}
        {(phase.kind === 'screens' || phase.kind === 'retry') && stageItem && (
          <LessonAudioProvider
            key={phase.kind === 'retry' ? `retry-${phase.attempt}-${stageItem._id}` : `${attempt}-${stageItem._id}`}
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
                    onSubmitted={markSubmitted}
                    inSequence={stageGroup?.group.mode === 'sequence' || stageGroup?.group.mode === 'listening'}
                    listening={stageGroup?.group.mode === 'listening' ? { source: ((payloads[stageGroup.start] as { group?: { source?: ListeningLine[] } } | undefined)?.group?.source ?? []), first: index === stageGroup.start } : undefined}
                    onNav={setStageNav}
                    onVisitedAll={markVisited}
                    memory={stageScreen ? presentationMemory.current : undefined}
                  />
                );
                return stageGroup?.group.mode === 'sequence' || stageGroup?.group.mode === 'listening' ? (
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
        <div className="mx-auto flex w-full max-w-xl gap-3 px-5 py-4">
          {/* PREVIEW: Back to the previous scene inside a scene_sequence. */}
          {phase.kind === 'screens' && stageNav?.back && (
            <button
              type="button"
              onClick={() => stageNav.back?.()}
              className="h-14 shrink-0 rounded-2xl border border-border bg-card px-5 text-lg font-semibold text-foreground transition hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {tp('back')}
            </button>
          )}
          <button
            type="button"
            onClick={next}
            disabled={waiting}
            className={cn(
              'h-14 min-w-0 flex-1 rounded-2xl text-lg font-semibold shadow-md transition-[background-color,transform,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98] disabled:bg-muted disabled:text-muted-foreground disabled:shadow-none',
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
  /** PREVIEW: the screen is a question of a "listening" group: its shared conversation, and whether it's the first. */
  listening?: { source: ListeningLine[]; first: boolean };
  /** PREVIEW: an ungraded submission (open_response). */
  onSubmitted?: () => void;
  /** PREVIEW (LX-01): a scene_sequence drives the footer (Next scene / Back). */
  onNav: (nav: StageNav | null) => void;
  /** PREVIEW (LX-01/LX-02): every scene or model visited; presentation only, never an answer. */
  onVisitedAll: () => void;
  /** PREVIEW: presentation state per screen id, for this lesson run. */
  memory?: Map<string, unknown>;
}> = ({ screen, scenarios, helpPhrases, assessment, conversationRetry, onConversationReport, onResolved, inSequence = false, listening, onSubmitted, onNav, onVisitedAll, memory }) => {
  if (!screen) return <PendingScreenView screen={null} />;
  switch (screen.type) {
    case 'lesson_opening':
      return <LessonOpeningView screen={screen} />;
    case 'situation':
      return <SituationView screen={screen} />;
    // PREVIEW (LX-01/LX-02): proposed presentation screens.
    case 'scene_sequence':
      return (
        <SceneSequenceView
          screen={screen}
          onNav={onNav}
          onVisitedAll={onVisitedAll}
          memory={memory && { get: () => memory.get(screen.id) as { index: number; seen: number } | undefined, set: (v) => memory.set(screen.id, v) }}
        />
      );
    case 'pattern_explorer':
      return (
        <PatternExplorerView
          screen={screen}
          onExploredAll={onVisitedAll}
          memory={memory && { get: () => memory.get(screen.id) as string[] | undefined, set: (v) => memory.set(screen.id, v) }}
        />
      );
    case 'language_card':
      // PREVIEW: fork when the card marks parts of the target or example (proposed highlight).
      return (screen as LanguageCardPlusScreen).name_example || (screen as LanguageCardPlusScreen).target.highlight || (screen as LanguageCardPlusScreen).example?.highlight || (screen as LanguageCardPlusScreen).facts ? <LanguageCardPlus screen={screen as LanguageCardPlusScreen} /> : <LanguageCardView screen={screen} />;
    case 'phrase_set':
      // PREVIEW: fork when the first phrase is the one to learn (proposed lead_first).
      // PREVIEW: also when a phrase carries its meaning (A1-C01 Batch B).
      return (screen as PhraseSetPlusScreen).lead_first || (screen as PhraseSetPlusScreen).phrases.some((p) => p.meaning) ? (
        <PhraseSetPlus screen={screen as PhraseSetPlusScreen} />
      ) : (
        <PhraseSetView screen={screen} />
      );
    case 'notice':
      // PREVIEW: fork with optional example labels.
      return <NoticePlus screen={screen as NoticePlusScreen} onResolved={onResolved} />;
    case 'comparison':
      return <ComparisonView screen={screen} onResolved={onResolved} />;
    case 'choice':
      // PREVIEW (LX reset, 30 Nov 2026): listening items use the compact listening player; same behaviour.
      // PREVIEW (Shared Audio Comprehension, 30 Nov 2026): a question of a "listening" group plays the group's conversation.
      if (listening)
        return (
          <ListeningChoicePlus
            prompt={screen.prompt}
            source={listening.source}
            autoplaySource={listening.first}
            contextLines={screen.context_lines}
            options={screen.options}
            transcriptAfter={false}
            maxReplays={screen.max_replays}
            singleAttempt={assessment && screen.scored}
            onResolved={onResolved}
          />
        );
      if (screen.stimulus?.audio)
        return (
          <ListeningChoicePlus
            prompt={screen.prompt}
            stimulus={screen.stimulus as Parameters<typeof ListeningChoicePlus>[0]['stimulus']}
            contextLines={screen.context_lines}
            options={screen.options}
            transcriptAfter={screen.transcript_after}
            maxReplays={screen.max_replays}
            singleAttempt={assessment && screen.scored}
            onResolved={onResolved}
          />
        );
      // PREVIEW (L12 review, 30 Nov 2026): a text card that is a message exchange is drawn as messages above the question.
      if (!screen.stimulus?.audio && messagesOf(screen.stimulus?.text))
        return (
          <div className="space-y-4">
            <MessagesStimulus messages={messagesOf(screen.stimulus?.text)!} />
            <ChoiceBlock
              prompt={screen.prompt}
              stimulus={null}
              contextLines={screen.context_lines}
              options={screen.options}
              transcriptAfter={screen.transcript_after}
              maxReplays={screen.max_replays}
              singleAttempt={assessment && screen.scored}
              onResolved={onResolved}
            />
          </div>
        );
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
      return <AnswerScreenPlus screen={screen} onResolved={onResolved} inSequence={inSequence} singleAttempt={assessment && screen.scored} />;
    case 'dialogue':
      // PREVIEW: listen_first variant; falls back to the app's DialogueView.
      // PREVIEW (LX audit): three or more speakers get one column with avatars (DialoguePlus).
      return 'listen_first' in screen && screen.listen_first ? <ListenFirstDialogueView screen={screen as ListenFirstDialogueScreen} /> : <DialoguePlus screen={screen} />;
    case 'guided_exchange':
      // PREVIEW: fork with a collapsible "Your details" panel and per-turn phrase help.
      return <GuidedExchangePlus screen={screen} onResolved={onResolved} />;
    case 'reorder':
      // PREVIEW: fork that shows the finished sentence (and optional audio) once it's right.
      return <ReorderPlus screen={screen} singleAttempt={assessment && screen.scored} onResolved={onResolved} />;
    case 'ai_setup':
      // PREVIEW (LX audit, L03-S11): with a role card, the short setup (AiSetupPlus); else the app's view.
      return <AiSetupPlus screen={screen} scenario={scenarios.get(screen.scenario_id)} />;
    case 'ai_conversation':
      // PREVIEW: the fork with the role card, speaker reveal (LX-03) and narrator scene dividers.
      return (
        <AiConversationPlus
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
    case 'form_completion':
      return <FormCompletionView screen={screen} memory={memory} onSubmitted={onSubmitted} />;
    case 'open_response':
      return <OpenResponseView screen={screen} onResolved={onResolved} onSubmitted={onSubmitted} />;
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
