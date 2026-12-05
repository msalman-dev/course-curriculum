'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { Switch } from '@/components/ui/Switch';
import { sanitizeRich } from '@/components/study/InsightSections';
import { PlayerAction, PlayerBackContext, PlayerShell } from '@/components/study/player/PlayerShell';
import { SessionEnd } from '@/components/study/player/SessionEnd';
import { useStudySession } from '@/components/study/player/useStudySession';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api';
import { isAdminRole } from '@/lib/languageAvailability';
import {
  blockPending, firstPendingScreen, outcomesFromProgress, resumeStage, stageComplete, stageScreens, visibleTurns, type Block, type Outcomes,
} from '@/lib/study/stagedLesson';
import type { PartCard, PartCardReviewBody, PartDetail } from '@/types';
import { ConversationPanel, FocusScreen, InsightBlock, TaskBlock } from './LessonBlocks';
import { FinishPanel } from './FinishPanel';
import { SourceExplorer } from './SourceExplorer';

interface StagedPartPlayerProps {
  part: PartDetail;
  cards: PartCard[];
  /** The movie/video/chapter the part belongs to — due reviews come from all its parts. */
  targetId: string;
  onExit: () => void;
  /** "Back to the movie" / "…video" / "…chapter". */
  backLabel: string;
  /** Rewards pipeline kind: film_part (films, YouTube) or reading (novels). */
  kind: 'film_part' | 'reading';
  sourceLanguageId?: string;
  targetLanguageId?: string;
  /** Code of the language being learned. */
  languageCode?: string;
}

type Screen = Block<PartCard> | { kind: 'finish' };

const keyOf = (c: PartCard) => c.key || c._id;
const offsetKey = (targetId: string) => `lc.mediaOffset.${targetId}`;
const readOffset = (targetId: string) => {
  try { return Number(localStorage.getItem(offsetKey(targetId))) || 0; } catch { return 0; }
};
/** Attempts that say something about what the learner can do (not views, skips or unassessed turns). */
const isAssessed = (body: PartCardReviewBody) => body.correct != null && body.mode !== 'viewed' && body.mode !== 'skipped';

/**
 * A story lesson, one screen at a time: a clip, then each explanation, each
 * question, a whole conversation. The story's sections (from `part.stages`) only
 * order the screens and name where the learner is. Retries join the sequence
 * after a miss; optional screens can be skipped; progress is saved per card and
 * the learner resumes at the first unfinished screen.
 */
export const StagedPartPlayer: React.FC<StagedPartPlayerProps> = ({
  part, cards: initialCards, targetId, onExit, backLabel, kind, sourceLanguageId, targetLanguageId, languageCode,
}) => {
  const t = useTranslations('study');
  const { user, isAuthenticated } = useAuth();
  // Teacher notes, teacher mode and media alignment are authoring tools: admins only.
  const isAdmin = isAdminRole(user?.role);
  const session = useStudySession(kind);
  const stages = useMemo(() => part.stages || [], [part.stages]);
  const stageKeys = useMemo(() => stages.map((s) => s.key), [stages]);
  const active = (cs: PartCard[]) => cs.filter((c) => c.is_active !== false);
  const [cards, setCards] = useState<PartCard[]>(() => active(initialCards));
  const [outcomes, setOutcomes] = useState<Outcomes>(() => outcomesFromProgress(active(initialCards)));
  const [responses, setResponses] = useState<{ [key: string]: string }>(() => {
    const out: { [key: string]: string } = {};
    initialCards.forEach((c) => { if (c.progress?.last_attempt?.response) out[keyOf(c)] = c.progress.last_attempt.response; });
    return out;
  });
  const [unsaved, setUnsaved] = useState<{ [key: string]: boolean }>({});
  const [stage, setStage] = useState(() => resumeStage(stageKeys, cards, outcomes));
  const [cursor, setCursor] = useState(() => firstPendingScreen(stageScreens(cards, stage, outcomes), outcomes));
  // A finished lesson opens on a start screen (practise again / jump to a part) instead of its finish.
  const [landing, setLanding] = useState(() => stageKeys.length > 0 && stageKeys.every((k) => stageComplete(cards, k, outcomes)));
  const [notesOpen, setNotesOpen] = useState(false);
  // Teacher mode shows each activity's cue; a per-device preference.
  const [teacherMode, setTeacherMode] = useState(() => {
    try { return localStorage.getItem('lc.teacherMode') === '1'; } catch { return false; }
  });
  const toggleTeacherMode = (on: boolean) => {
    setTeacherMode(on);
    try { localStorage.setItem('lc.teacherMode', on ? '1' : '0'); } catch { /* per-device convenience only */ }
  };
  const [storedOffset, setStoredOffset] = useState(() => readOffset(targetId));
  const offset = isAdmin ? storedOffset : 0;

  const stageIdx = Math.max(0, stageKeys.indexOf(stage));
  const isLastStage = stageIdx === stages.length - 1;
  const screens: Screen[] = [...stageScreens(cards, stage, outcomes), ...(isLastStage ? [{ kind: 'finish' as const }] : [])];
  const at = Math.min(cursor, screens.length - 1);
  const screen = screens[at];
  // A screen is open while it holds unfinished required work — or, in a conversation, any turn
  // shown and not yet answered or skipped (optional turns included). Forward stays closed until then.
  const openTurn = screen?.kind === 'panel' && visibleTurns(screen.cards, outcomes).some((x) => !outcomes[keyOf(x)]?.done);
  const pending = screen && screen.kind !== 'finish' ? blockPending(screen, outcomes) || openTurn : false;
  const notes = cards.filter((c) => c.role === 'note');
  const stageScene = cards.find((c) => c.stage === stage && c.role === 'media');
  const atFinish = !landing && screen?.kind === 'finish';

  // Whole-lesson position: screens before this step + this screen.
  const allScreens = stageKeys.map((s) => stageScreens(cards, s, outcomes).length);
  const position = allScreens.slice(0, stageIdx).reduce((a, b) => a + b, 0) + at + 1;
  const total = allScreens.reduce((a, b) => a + b, 0) + 1;

  const record = async (card: PartCard, body: PartCardReviewBody & { response?: string }) => {
    const k = keyOf(card);
    if (isAssessed(body)) session.answer(k, body.correct === true && body.mode !== 'supported');
    // Saving happens behind the learner. A failed save leaves the attempt
    // visible but unassessed — never counted as wrong.
    setOutcomes((o) => ({ ...o, [k]: { done: true, correct: body.correct ?? null, mode: body.mode ?? null } }));
    if (body.response) setResponses((r) => ({ ...r, [k]: body.response! }));
    if (!isAuthenticated) return;
    try {
      const res = await api.submitPartCardReview(card._id, body);
      if (res.success && res.data) setCards((cs) => cs.map((c) => (c._id === card._id ? { ...c, progress: res.data } : c)));
    } catch {
      setUnsaved((u) => ({ ...u, [k]: true }));
    }
  };

  const scrollTop = () => window.scrollTo({ top: 0 });
  const [restarts, setRestarts] = useState(0);
  // Start a conversation over: its turns open again here; earlier attempts stay saved on the server.
  const restartTurns = (turns: PartCard[]) => {
    const keys = new Set(turns.map(keyOf));
    session.forget([...keys]);
    setOutcomes((o) => Object.fromEntries(Object.entries(o).filter(([k]) => !keys.has(k))));
    setResponses((r) => Object.fromEntries(Object.entries(r).filter(([k]) => !keys.has(k))));
    setRestarts((n) => n + 1);
    scrollTop();
  };
  // A fresh practice run: this session starts clean; saved history stays, and practice before an
  // item is due never moves its review date (server rule).
  const practiseFrom = (key: string) => {
    session.restart();
    setOutcomes({});
    setResponses({});
    setUnsaved({});
    setRestarts((n) => n + 1);
    setStage(key);
    setCursor(0);
    setLanding(false);
    scrollTop();
  };
  // `after` = outcomes including an answer just given: a miss can open a retry right after the
  // current screen, even when that screen was the step's last one.
  const next = (after: Outcomes = outcomes) => {
    const count = stageScreens(cards, stage, after).length + (isLastStage ? 1 : 0);
    if (at < count - 1) setCursor(at + 1);
    else if (!isLastStage) { setStage(stageKeys[stageIdx + 1]!); setCursor(0); }
    else onExit();
    scrollTop();
  };
  const back = () => {
    if (at > 0) setCursor(at - 1);
    else if (stageIdx > 0) {
      const prev = stageKeys[stageIdx - 1]!;
      setStage(prev);
      setCursor(stageScreens(cards, prev, outcomes).length - 1);
    }
    scrollTop();
  };
  // The learner pressed the task's Continue (after seeing how it went): save it and move on.
  const recordAndNext = (card: PartCard, body: PartCardReviewBody & { response?: string }) => {
    void record(card, body);
    next({ ...outcomes, [keyOf(card)]: { done: true, correct: body.correct ?? null, mode: body.mode ?? null } });
  };

  // Reaching the finish is completing the lesson: report the session once.
  useEffect(() => {
    if (atFinish) session.finish(Object.values(outcomes).filter((o) => o.done && o.mode !== 'skipped').length);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [atFinish]);

  const exit = () => {
    session.leave();
    onExit();
  };

  const saveOffset = (v: number) => {
    setStoredOffset(v);
    try { localStorage.setItem(offsetKey(targetId), String(v)); } catch { /* per-device convenience only */ }
  };

  const atEnd = at === screens.length - 1;
  const screenCards = !screen || screen.kind === 'finish' ? [] : 'cards' in screen ? screen.cards : [screen.card];
  const screenCue = screenCards.map((c) => c.meta?.teacher_cue).filter(Boolean).join(' · ');
  // An authored next_label is lesson content; the built-in label is UI.
  const authoredNext = atEnd && !isLastStage ? stages[stageIdx]?.next_label : undefined;
  // Questions and notes carry their own Continue (in the same bottom bar); the player's serves
  // clips, teaching screens, conversations and done notes.
  const footerNeeded = !!screen && (screen.kind === 'media' || screen.kind === 'focus' || screen.kind === 'panel' || (screen.kind === 'insight' && !pending));
  const backCtl = useMemo(() => ({ onBack: back, disabled: stageIdx === 0 && at === 0 }), [stageIdx, at]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <PlayerShell onExit={exit} progress={landing || atFinish ? null : ((position - 1) / total) * 100} streak={session.streak} wide>
      <PlayerBackContext.Provider value={landing || atFinish ? null : backCtl}>
        {!landing && !atFinish && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-primary">
            <bdi>{part.title}</bdi> · <bdi>{stages[stageIdx]?.title}</bdi>
            {stages[stageIdx]?.subtitle ? <span className="font-normal normal-case tracking-normal text-muted-foreground"> · <bdi>{stages[stageIdx]!.subtitle}</bdi></span> : null}
          </p>
        )}

        {landing ? (
          <section className="pt-4 text-center">
            <span className="mx-auto grid h-16 w-16 animate-bounce-in place-items-center rounded-full bg-success/15 text-success" aria-hidden>
              <CheckCircle2 className="h-9 w-9" />
            </span>
            <h1 className="mt-4 text-2xl font-bold tracking-tight">{t('player.completedTitle')}</h1>
            <p dir="auto" className="mt-1 text-muted-foreground"><bdi>{part.title}</bdi></p>
            {part.description
              ? <p dir="auto" className="mt-2 text-muted-foreground">{part.description}</p>
              : <p className="mt-2 text-muted-foreground">{t('player.completedFallback')}</p>}
            <p className="mb-2 mt-8 text-start text-sm font-semibold text-muted-foreground">{t('player.orPractiseOne')}</p>
            <div className="grid gap-2 text-start">
              {stages.map((st, i) => (
                <button key={st.key} type="button" onClick={() => practiseFrom(st.key)}
                  className="flex items-center gap-3 rounded-2xl border border-border/80 bg-card px-4 py-3 shadow-sm transition hover:border-primary/40 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-bold text-primary">{i + 1}</span>
                  <span className="flex-1">
                    <span className="block font-medium"><bdi>{st.title}</bdi></span>
                    {st.subtitle && <span className="block text-xs text-muted-foreground"><bdi>{st.subtitle}</bdi></span>}
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground rtl:-scale-x-100" />
                </button>
              ))}
            </div>
            <Button className="mt-6" variant="ghost" onClick={exit}>{backLabel}</Button>
            <PlayerAction onClick={() => practiseFrom(stageKeys[0]!)}>{t('player.practiseFromStart')}</PlayerAction>
          </section>
        ) : (<>
          {isAdmin && teacherMode && screenCue && (
            <aside className="mb-3 rounded-xl border border-info/25 bg-info/5 px-4 py-3 text-sm text-info" aria-label={t('player.teacherCue')}>
              <span className="font-semibold">{t('player.teacherCue')} · </span><bdi>{screenCue}</bdi>
            </aside>
          )}
          {screen?.kind === 'media' && (
            <SourceExplorer key={screen.card._id} card={screen.card} notes={notes} sourceLanguageId={sourceLanguageId} languageCode={languageCode} offset={offset} />
          )}
          {screen?.kind === 'focus' && (
            <FocusScreen key={screen.cards[0]!._id} card={screen.cards[0]!} outcome={outcomes[keyOf(screen.cards[0]!)]}
              record={record} scene={stageScene} offset={offset} sourceLanguageId={sourceLanguageId} languageCode={languageCode} />
          )}
          {screen?.kind === 'insight' && (
            <InsightBlock key={screen.card._id} card={screen.card} outcome={outcomes[keyOf(screen.card)]}
              record={recordAndNext} sourceLanguageId={sourceLanguageId} />
          )}
          {screen?.kind === 'panel' && (
            <ConversationPanel key={`${screen.panel}-${restarts}`} turns={screen.cards} outcomes={outcomes} responses={responses} record={record}
              languageCode={languageCode} onRestart={() => restartTurns(screen.cards)} />
          )}
          {screen?.kind === 'task' && (
            <TaskBlock key={`${screen.card._id}-${restarts}`} card={screen.card} optional={screen.optional} outcome={outcomes[keyOf(screen.card)]}
              response={responses[keyOf(screen.card)]} unsaved={unsaved[keyOf(screen.card)]} record={recordAndNext} onSkip={() => next()}
              onAnswer={(ok) => session.answer(keyOf(screen.card), ok)}
              sourceLanguageId={sourceLanguageId} targetLanguageId={targetLanguageId} languageCode={languageCode} />
          )}
          {atFinish && (
            <SessionEnd
              title={t('player.lessonComplete')}
              subtitle={part.title}
              numbers={session.end?.numbers ?? { correct: 0, total: 0, timeSpentSec: 0 }}
              reward={session.end?.reward ?? null}
              rewarded={isAuthenticated}
            >
              <FinishPanel cards={cards} targetId={targetId} record={record} languageCode={languageCode} />
              <Button className="w-full" variant="outline" onClick={() => { setLanding(true); scrollTop(); }}>
                <RotateCcw className="h-4 w-4" aria-hidden /> {t('player.practiseAgain')}
              </Button>
            </SessionEnd>
          )}

          {atFinish ? (
            <PlayerAction onClick={onExit}>{backLabel}</PlayerAction>
          ) : footerNeeded ? (
            <PlayerAction disabled={pending} onClick={() => next()}>
              {authoredNext ? <bdi>{authoredNext}</bdi> : t('player.continue')}
            </PlayerAction>
          ) : null}
          {pending && screen?.kind === 'panel' && (
            <p className="mt-3 text-center text-xs text-muted-foreground">{t('player.answerOrSkip')}</p>
          )}
        </>)}

        <p className={`mt-10 text-center text-xs text-muted-foreground ${landing || atFinish ? 'hidden' : ''}`}>
          {t('player.resumeNote')}
          {isAdmin && (
            <>
              {' · '}
              <button type="button" className="underline hover:text-foreground" onClick={() => setNotesOpen(true)}>{t('player.teacherNotes')}</button>
            </>
          )}
        </p>
      </PlayerBackContext.Provider>

      {isAdmin && (
        <Dialog open={notesOpen} onClose={() => setNotesOpen(false)} title={t('player.teacherNotes')} size="lg">
          <div dir="auto" className="sentence-rich text-sm" dangerouslySetInnerHTML={{ __html: sanitizeRich(part.explanation || '') }} />
          <div className="mt-6 flex items-start justify-between gap-4 border-t pt-4">
            <div>
              <p className="text-sm font-semibold">{t('player.teacherMode')}</p>
              <p className="mt-1 text-xs text-muted-foreground">{t('player.teacherModeHelp')}</p>
            </div>
            <Switch checked={teacherMode} onCheckedChange={toggleTeacherMode} aria-label={t('player.teacherMode')} />
          </div>
          <div className="mt-6 border-t pt-4">
            <label htmlFor="media-offset" className="text-sm font-semibold">{t('player.mediaAlignment')}</label>
            <p className="mt-1 text-xs text-muted-foreground">{t('player.mediaAlignmentHelp')}</p>
            <input id="media-offset" dir="ltr" type="number" step="0.1" value={storedOffset}
              onChange={(e) => saveOffset(Number(e.target.value) || 0)}
              className="mt-2 w-32 rounded-lg border border-input bg-background px-3 py-2 text-sm" />
          </div>
        </Dialog>
      )}
    </PlayerShell>
  );
};
