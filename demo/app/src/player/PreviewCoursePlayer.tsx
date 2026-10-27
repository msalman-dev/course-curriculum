// PREVIEW FORK of LanguaCinema web/src/components/course-player/CoursePlayer.tsx.
// Kept as close to the app's file as possible. Changes, all marked "PREVIEW":
//   1. imports point at the app's course-player through the @/ alias;
//   2. ScreenView renders the proposed screen types (reply_choice, open_response, recap, and the
//      dialogue listen_first flag) from ../proposed-screens;
//   3. needsAnswer knows the two proposed answer screens;
//   4. an optional onScreenChange callback tells the reviewer drawer which screen is on stage;
//   5. word_forms (proposed type) and preview forks of the answer, reorder and guided-exchange
//      screens with proposed behaviour (completed states, honest assessment-mode notes, per-turn
//      phrase help); see ../proposed-screens/README.md.
'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { X } from 'lucide-react';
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
  PendingScreen,
  RetryTarget,
} from '@/types/course';
import { LessonAudioProvider } from '@/components/course-player/LessonAudio';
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
// PREVIEW: proposed screen types (see ../proposed-screens/README.md).
import { ListenFirstDialogueView } from '../proposed-screens/ListenFirstDialogueView';
import { OpenResponseView } from '../proposed-screens/OpenResponseView';
import { RecapView } from '../proposed-screens/RecapView';
import { WordFormsView } from '../proposed-screens/WordFormsView';
import { AnswerScreenPlus } from '../proposed-screens/AnswerScreenPlus';
import { ReorderPlus } from '../proposed-screens/ReorderPlus';
import { GuidedExchangePlus } from '../proposed-screens/GuidedExchangePlus';
import { NoticePlus, type NoticePlusScreen } from '../proposed-screens/NoticePlus';
import { ReplyChoiceView } from '../proposed-screens/ReplyChoiceView';
import type { ListenFirstDialogueScreen, PreviewScreenPayload } from '../proposed-screens/types';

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
  onFinish: (timeSpentSec: number) => void;
  /** Called with every checkpoint result, including after a retry (the latest result replaces the earlier one). */
  onCheckpointResult?: (result: CheckpointResult) => void;
  onExit: () => void;
  /** PREVIEW: the screen on stage changed (null outside the screens). */
  onScreenChange?: (screenId: string | null) => void;
}> = ({ items, completion, scenarios, kind, scoring, results, chapterCompletion, onReview, onFinish, onCheckpointResult, onExit, onScreenChange }) => {
  const t = useTranslations('lesson.player');
  const isCheckpoint = kind === 'checkpoint' && !!scoring;
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>({ kind: 'screens' });
  // item id → correct on the first attempt; set once the screen's task is done
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [conversation, setConversation] = useState<{ turns: TurnReport[]; learner: LearnerDetails } | null>(null);
  const [result, setResult] = useState<CheckpointResult | null>(null);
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

  const markAnswered = (firstTryCorrect: boolean) => {
    if (!stageItem) return;
    const id = stageItem._id;
    setAnswers((a) => (id in a ? a : { ...a, [id]: firstTryCorrect }));
  };

  const recordConversation = (turns: TurnReport[], learner: LearnerDetails) => {
    setConversation((previous) =>
      phase.kind === 'retry' && previous
        ? { turns: mergeRetryTurns(previous.turns, turns), learner: { ...previous.learner, ...learner } }
        : { turns, learner }
    );
  };

  const showResult = () => {
    if (!scoring) return;
    const scoredItems: Record<string, boolean> = {};
    for (const it of items) {
      const payload = payloadOf(it);
      if (payload?.scored && it._id in answers) scoredItems[payload.id] = answers[it._id] as boolean;
    }
    const next = scoreCheckpoint(scoring, scoredItems, conversation?.turns ?? null);
    setResult(next);
    setPhase({ kind: 'result' });
    onCheckpointResult?.(next);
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
        onExit();
        return;
      case 'result':
        if (result?.state === 'not_yet') retry();
        else if (chapterCompletion) setPhase({ kind: 'chapter_complete' });
        else onExit();
        break;
      case 'retry':
        showResult();
        break;
      case 'screens': {
        const item = items[index];
        if (item) onReview(item, needsAnswer(payloadOf(item), scenarioById) ? (answers[item._id] ?? false) : null);
        if (index < items.length - 1) {
          setIndex(index + 1);
        } else {
          onFinish(Math.round((Date.now() - startedAt.current) / 1000));
          if (isCheckpoint) showResult();
          else setPhase({ kind: 'finished' });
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

  const progress = phase.kind === 'screens' ? Math.round((index / Math.max(items.length, 1)) * 100) : 100;
  const scenarioForStrength = (() => {
    const screen = payloadOf(conversationItem);
    return screen?.type === 'ai_conversation' ? scenarioById.get(screen.scenario_id) : undefined;
  })();

  return (
    <div className="flex min-h-dvh flex-col bg-[#F8FAFE] text-slate-900">
      <header className="sticky top-0 z-20 bg-[#F8FAFE]/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-xl items-center gap-3 px-5 py-4">
          <button
            type="button"
            onClick={onExit}
            aria-label={t('exit')}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-slate-500 transition hover:bg-slate-200/60 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
          <div
            className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200"
            role="progressbar"
            aria-label={t('progress')}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <div className="h-full rounded-full bg-blue-600 transition-[width] duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-xl flex-1 px-5 pb-8 pt-2">
        {phase.kind === 'finished' && <CompletionView completion={completion} />}
        {phase.kind === 'result' && result && (
          <CheckpointResultView
            result={result}
            results={results}
            retryTarget={retryTarget}
            strength={result.canDo >= 2 ? (scenarioForStrength?.feedback_examples?.strength[0] ?? null) : null}
            onSecondary={onExit}
          />
        )}
        {phase.kind === 'chapter_complete' && chapterCompletion && <ChapterCompleteView completion={chapterCompletion} onSecondary={onExit} />}
        {(phase.kind === 'screens' || phase.kind === 'retry') && stageItem && (
          <LessonAudioProvider
            key={phase.kind === 'retry' ? `retry-${phase.attempt}-${stageItem._id}` : stageItem._id}
            screenDocId={(stageItem.content as LessonScreenDoc | null | undefined)?._id ?? ''}
          >
            <ScreenView
              screen={stageScreen}
              scenarios={scenarioById}
              helpPhrases={helpPhrases}
              assessment={isCheckpoint}
              conversationRetry={conversationRetry}
              onConversationReport={recordConversation}
              onResolved={markAnswered}
            />
          </LessonAudioProvider>
        )}
      </main>

      <footer
        className="sticky bottom-0 z-20 border-t border-slate-200/70 bg-white/90 backdrop-blur"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="mx-auto w-full max-w-xl px-5 py-4">
          <button
            type="button"
            onClick={next}
            disabled={waiting}
            className="h-14 w-full rounded-2xl bg-blue-600 text-lg font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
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
}> = ({ screen, scenarios, helpPhrases, assessment, conversationRetry, onConversationReport, onResolved }) => {
  if (!screen) return <PendingScreenView screen={null} />;
  switch (screen.type) {
    case 'lesson_opening':
      return <LessonOpeningView screen={screen} />;
    case 'situation':
      return <SituationView screen={screen} />;
    case 'language_card':
      return <LanguageCardView screen={screen} />;
    case 'phrase_set':
      return <PhraseSetView screen={screen} />;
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
      return <AnswerScreenPlus screen={screen} onResolved={onResolved} />;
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
    case 'recap':
      return <RecapView screen={screen} />;
    case 'word_forms':
      return <WordFormsView screen={screen} />;
    default:
      return <PendingScreenView screen={screen as unknown as PendingScreen} />;
  }
};
