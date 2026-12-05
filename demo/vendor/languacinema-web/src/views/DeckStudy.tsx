'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { CheckCircle2, Flame, Layers, Lightbulb, Mic, RotateCcw, Square, Trophy, X } from 'lucide-react';
import { useNavigate, useParams, useSearchParams } from '@/lib/router';
import { api } from '@/lib/api';
import { useExperience, useFeedback } from '@/contexts/ExperienceContext';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { useReportSession } from '@/contexts/RewardsContext';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { contentProps, displayLanguageName, speechLocale } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Kbd } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/EmptyState';
import { Input } from '@/components/ui/Input';
import { ProgressBar } from '@/components/ui/Progress';
import { Skeleton } from '@/components/ui/Skeleton';
import { SessionSummary } from '@/components/feedback/SessionSummary';
import { FlashCard } from '@/components/decks/FlashCard';
import { BackFace, FrontFace, ListenButton, ReorderBoard, type Verdict } from '@/components/decks/StudyCardFaces';
import { intervalParts, previewReview, type ReviewDifficulty } from '@/components/decks/srsPreview';
import { answerHint, isAnswerCorrect, joinTokens, nextQueue, shuffled, tokenize } from '@/components/decks/studyLogic';
import { usePronunciation } from '@/components/decks/usePronunciation';
import type { DeckProgress, StudyCard, StudyFilter, StudySession } from '@/components/decks/types';
import type { SessionResult } from '@/types/progress';

const FILTERS: StudyFilter[] = ['due', 'pastDue', 'caughtUp', 'learned', 'new', 'all'];
/** Ignore a "show answer" right after a grade: the second click of a double click. */
const GRADE_COOLDOWN_MS = 350;

type Phase = 'loading' | 'error' | 'empty' | 'study' | 'done';

interface CardResult {
  /** First grade in this session was Good, and a typed answer (if any) was right. */
  firstTry: boolean;
  hards: number;
}

interface Summary {
  correct: number;
  total: number;
  timeSpentSec: number;
  comingBack: number;
  reward: SessionResult | null;
}

/** Where the "keep going" button leads after a session. */
interface NextDeck {
  _id: string;
  name: string;
  due: number;
}

/**
 * A review session over the due cards of one deck: one card at a time, turned over to see the
 * answer, graded Hard or Good. Hard cards come back later in the session until they're Good.
 * Grades are saved in the background; the session ends on a summary with the reward.
 */
export const DeckStudy: React.FC = () => {
  const t = useTranslations('decks.study');
  const locale = useLocale();
  const { deckId } = useParams<{ deckId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const feedback = useFeedback();
  const { prefs } = useExperience();
  const report = useReportSession();
  const { currentSource } = useLanguagePrefs();

  const lessonId = searchParams.get('lesson');
  const filterParam = searchParams.get('filter');
  const filter: StudyFilter = FILTERS.includes(filterParam as StudyFilter) ? (filterParam as StudyFilter) : 'due';

  const [phase, setPhase] = useState<Phase>('loading');
  const [session, setSession] = useState<StudySession | null>(null);
  const [queue, setQueue] = useState<string[]>([]);
  // Local mirror of each card's schedule, so the buttons preview the next interval after re-grades.
  const [schedule, setSchedule] = useState<Record<string, { review_count: number; is_learned: boolean }>>({});
  const [results, setResults] = useState<Record<string, CardResult>>({});
  const [turn, setTurn] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [showBack, setShowBack] = useState(false);
  const [typed, setTyped] = useState('');
  const [verdict, setVerdict] = useState<Verdict>(null);
  const [hint, setHint] = useState(false);
  const [streak, setStreak] = useState(0);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [nextDeck, setNextDeck] = useState<NextDeck | null | undefined>(undefined);
  const [tiles, setTiles] = useState<{ id: number; text: string }[]>([]);
  const [picked, setPicked] = useState<number[]>([]);
  const [playToken, setPlayToken] = useState(0);

  const startedAt = useRef(0);
  const lastGradeAt = useRef(0);
  const pending = useRef<Promise<unknown>[]>([]);
  const finished = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const turnRef = useRef(0);
  turnRef.current = turn;
  // Set synchronously, so an auto-check, Enter and a late speech result can't turn the card twice.
  const revealedRef = useRef(false);

  const cards = useMemo(() => new Map((session?.cards ?? []).map((c) => [c._id, c])), [session]);
  const card = queue[0] ? cards.get(queue[0]) : undefined;
  const deckLanguage = session?.deck.language?.abbreviation ?? null;
  const languageName = displayLanguageName(locale, deckLanguage, session?.deck.language?.name ?? '');
  const promptLanguage = !card ? null : card.prompt_language === 'native' ? (currentSource?.abbreviation ?? null) : card.prompt_language === 'english' ? 'en' : null;
  const pronunciation = usePronunciation(deckLanguage);
  const speech = useSpeechRecognition(speechLocale(deckLanguage));

  // ── Loading ──
  const load = useCallback(
    async (signal?: AbortSignal) => {
      if (!deckId) return;
      setPhase('loading');
      try {
        const res = await api.getStudySession(deckId, { filter }, signal);
        const data = res.data;
        if (!data) throw new Error('empty response');
        setSession(data);
        setQueue(data.cards.map((c) => c._id));
        setSchedule(Object.fromEntries(data.cards.map((c) => [c._id, { review_count: c.review_count, is_learned: c.is_learned }])));
        setResults({});
        setTurn(0);
        finished.current = false;
        startedAt.current = Date.now();
        setPhase(data.cards.length ? 'study' : 'empty');
      } catch (err) {
        if ((err as { name?: string })?.name === 'CanceledError' || signal?.aborted) return;
        setPhase('error');
      }
    },
    [deckId, filter]
  );

  useEffect(() => {
    const controller = new AbortController();
    void load(controller.signal);
    return () => controller.abort();
  }, [load]);

  // ── Each new card on stage starts on its question ──
  useEffect(() => {
    revealedRef.current = false;
    setRevealed(false);
    setShowBack(false);
    setTyped('');
    setVerdict(null);
    setHint(false);
    setPicked([]);
    pronunciation.stop();
    speech.stop();
    if (card?.mode === 'reorder') {
      const words = tokenize(card.target, deckLanguage);
      const all = [...words, ...card.extra_words].map((text, id) => ({ id, text }));
      let mixed = shuffled(all);
      // Never start with the answer already in place.
      for (let i = 0; i < 3 && all.length > 1 && mixed.slice(0, words.length).every((tile, j) => tile.text === words[j]); i++) mixed = shuffled(all);
      setTiles(mixed);
    } else setTiles([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn, phase]);

  const slots = card?.mode === 'reorder' ? tokenize(card.target, deckLanguage).length : 0;

  // ── Turning the card ──
  const reveal = useCallback(
    (outcome?: { verdict: Verdict; given?: string }) => {
      if (!card || revealedRef.current) return;
      if (Date.now() - lastGradeAt.current < GRADE_COOLDOWN_MS) return;
      revealedRef.current = true;
      const v = outcome?.verdict ?? null;
      setVerdict(v);
      if (outcome?.given !== undefined) setTyped(outcome.given);
      setRevealed(true);
      setShowBack(true);
      inputRef.current?.blur();
      speech.stop();
      if (v === 'correct') feedback.correct(streak + 1);
      else if (v === 'notYet') feedback.notYet();
      else feedback.flip();
      // Learning audio: the answer is heard as it appears, when the learner allows it.
      if (prefs.autoplayAudio && !card.cue) void pronunciation.play(card);
      setPlayToken((n) => n + 1);
    },
    [card, feedback, streak, prefs.autoplayAudio, pronunciation, speech]
  );

  /** "Check" / "Show answer": judge what was typed (or built), then turn the card. */
  const submit = useCallback(() => {
    if (!card || revealed) return;
    if (card.mode === 'reorder') {
      if (picked.length < slots) return;
      const built = joinTokens(
        picked.map((id) => tiles.find((tile) => tile.id === id)?.text ?? ''),
        card.target
      );
      reveal({ verdict: isAnswerCorrect(built, card.target, deckLanguage) ? 'correct' : 'notYet', given: built });
      return;
    }
    const answer = typed.trim();
    if (answer) reveal({ verdict: isAnswerCorrect(answer, card.target, deckLanguage) ? 'correct' : 'notYet', given: answer });
    else reveal();
  }, [card, revealed, picked, slots, tiles, typed, deckLanguage, reveal]);

  const onType = (value: string) => {
    setTyped(value);
    // Right answer typed: no need to press anything.
    if (card && isAnswerCorrect(value, card.target, deckLanguage)) reveal({ verdict: 'correct', given: value });
  };

  const listen = () => {
    if (!card) return;
    if (speech.listening) return speech.stop();
    const myTurn = turnRef.current;
    speech.start((text) => {
      // A late result from the previous card's microphone is ignored.
      if (turnRef.current !== myTurn) return;
      const ok = isAnswerCorrect(text, card.target, deckLanguage);
      reveal({ verdict: ok ? 'correct' : 'notYet', given: text });
    });
  };

  // ── Grading ──
  const finish = useCallback(
    (finalResults: Record<string, CardResult>) => {
      if (finished.current) return;
      finished.current = true;
      const reviewed = Object.keys(finalResults);
      const correct = reviewed.filter((id) => finalResults[id]?.firstTry).length;
      const timeSpentSec = Math.max(1, Math.round((Date.now() - startedAt.current) / 1000));
      const kinds = reviewed.map((id) => cards.get(id)?.kind);
      const words = kinds.filter((k) => k === 'word' || k === 'custom').length;
      const comingBack = reviewed.filter((id) => (finalResults[id]?.hards ?? 0) > 0).length;
      setSummary({ correct, total: reviewed.length, timeSpentSec, comingBack, reward: null });
      setPhase('done');
      pronunciation.stop();
      if (reviewed.length >= 5 && correct === reviewed.length) feedback.celebrate();
      else feedback.complete();
      void report(
        { time_spent: timeSpentSec, kind: 'review', completed: true, correct, total: reviewed.length, words_reviewed: words, sentences_reviewed: reviewed.length - words },
        'extras'
      ).then((reward) => reward && setSummary((s) => (s ? { ...s, reward } : s)));
      if (lessonId) void api.updateTreeNodeProgress(lessonId, { time_spent: timeSpentSec, progress: 50 }).catch(() => undefined);
      // Once every grade is saved, suggest the deck with the most cards due now.
      void Promise.allSettled(pending.current).then(async () => {
        try {
          const [progress, decks] = await Promise.all([api.getDeckProgress(), api.getDecks({ limit: 200, target_language_id: session?.deck.language?._id })]);
          const due = (p?: DeckProgress) => (p ? p.pastDue + p.newCards : 0);
          const best = (decks.data ?? [])
            .filter((d) => d._id !== deckId && !d.archived && due(progress.data?.[d._id]) > 0)
            .sort((a, b) => due(progress.data?.[b._id]) - due(progress.data?.[a._id]))[0];
          setNextDeck(best ? { _id: best._id, name: best.name, due: due(progress.data?.[best._id]) } : null);
        } catch {
          setNextDeck(null);
        }
      });
    },
    [cards, deckId, feedback, lessonId, pronunciation, report, session]
  );

  const grade = useCallback(
    (difficulty: ReviewDifficulty) => {
      if (!card || !revealed || finished.current) return;
      if (Date.now() - lastGradeAt.current < GRADE_COOLDOWN_MS) return;
      lastGradeAt.current = Date.now();

      // Saved in the background (one retry); the session never waits on the network.
      const save = api.submitCardReview(card._id, difficulty).catch(() => api.submitCardReview(card._id, difficulty)).catch(() => undefined);
      pending.current.push(save);

      const current = schedule[card._id] ?? { review_count: card.review_count, is_learned: card.is_learned };
      const next = previewReview(difficulty, current.review_count, current.is_learned);
      setSchedule((s) => ({ ...s, [card._id]: { review_count: next.reviewCount, is_learned: next.isLearned } }));

      const previous = results[card._id];
      const updated: Record<string, CardResult> = {
        ...results,
        [card._id]: previous
          ? { ...previous, hards: previous.hards + (difficulty === 'hard' ? 1 : 0) }
          : { firstTry: difficulty === 'good' && verdict !== 'notYet', hards: difficulty === 'hard' ? 1 : 0 },
      };
      setResults(updated);
      setStreak((n) => (difficulty === 'good' && verdict !== 'notYet' ? n + 1 : 0));
      if (difficulty === 'good') feedback.whoosh();
      else feedback.tick();

      const remaining = nextQueue(queue, difficulty);
      if (remaining.length === 0) {
        setQueue([]);
        finish(updated);
        return;
      }
      setQueue(remaining);
      setTurn((n) => n + 1);
      window.scrollTo({ top: 0 });
    },
    [card, revealed, schedule, results, verdict, feedback, queue, finish]
  );

  // ── Leaving ──
  const backTo = lessonId ? `/lesson/${lessonId}` : '/decks';
  const exit = () => {
    const reviewed = Object.keys(results);
    if (!finished.current && reviewed.length > 0) {
      finished.current = true;
      void report(
        {
          time_spent: Math.round((Date.now() - startedAt.current) / 1000),
          kind: 'review',
          completed: false,
          correct: reviewed.filter((id) => results[id]?.firstTry).length,
          total: reviewed.length,
          words_reviewed: reviewed.filter((id) => ['word', 'custom'].includes(cards.get(id)?.kind ?? '')).length,
        },
        'all'
      );
    }
    pronunciation.stop();
    navigate(backTo);
  };

  const primaryAfter = () => {
    if (lessonId || !nextDeck) navigate(backTo);
    else navigate(`/decks/${nextDeck._id}/study`);
  };

  // ── Keyboard: Space/Enter turns the card, 1/2 grade, Enter continues at the end ──
  const keys = useRef({ submit, grade, primaryAfter, phase, revealed });
  keys.current = { submit, grade, primaryAfter, phase, revealed };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.isComposing || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target as HTMLElement;
      if (el.closest('input, textarea, select, [contenteditable="true"]')) return;
      const onControl = !!el.closest('button, a');
      const k = keys.current;
      if (k.phase === 'done') {
        if (e.key === 'Enter' && !onControl) {
          e.preventDefault();
          k.primaryAfter();
        }
        return;
      }
      if (k.phase !== 'study') return;
      if (!k.revealed && (e.key === ' ' || e.key === 'Enter') && !onControl) {
        e.preventDefault();
        k.submit();
      } else if (k.revealed && (e.key === '1' || e.key === '2')) {
        e.preventDefault();
        k.grade(e.key === '1' ? 'hard' : 'good');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // ── Render ──
  const doneCount = Object.keys(results).filter((id) => !queue.includes(id)).length;
  const totalCards = session?.cards.length ?? 0;
  const progress = phase === 'done' ? 100 : totalCards ? (doneCount / totalCards) * 100 : 0;

  const eyebrow = !card
    ? ''
    : card.mode === 'pronounce'
      ? t('ask.pronounce')
      : card.mode === 'reorder'
        ? t('ask.reorder')
        : card.mode === 'recognize'
          ? t('ask.recognize')
          : t('ask.translate', { language: languageName });

  const intervalLabel = (difficulty: ReviewDifficulty) => {
    if (!card) return '';
    const s = schedule[card._id] ?? { review_count: card.review_count, is_learned: card.is_learned };
    const { unit, count } = intervalParts(previewReview(difficulty, s.review_count, s.is_learned).intervalMs);
    return t(`interval.${unit}`, { count });
  };

  const audioControl = (compact?: boolean) =>
    card && !card.cue ? <ListenButton state={pronunciation.state} onPlay={() => void pronunciation.play(card)} onStop={pronunciation.stop} compact={compact} /> : null;

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-xl items-center gap-3 px-5 py-4">
          <button
            type="button"
            onClick={exit}
            aria-label={t('exit')}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-muted/60 hover:text-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
          <ProgressBar value={progress} label={t('progress')} tone={phase === 'done' ? 'success' : streak >= 3 ? 'streak' : 'primary'} size="lg" className="flex-1" />
          {phase === 'study' && streak >= 3 ? (
            <span key={streak} className="inline-flex shrink-0 animate-bounce-in items-center gap-1 rounded-full bg-streak/10 px-2.5 py-1 text-sm font-bold tabular-nums text-streak">
              <Flame className="h-4 w-4 fill-streak/30" aria-hidden />
              {streak}
              <span className="sr-only">{t('inARow', { count: streak })}</span>
            </span>
          ) : phase === 'study' ? (
            <span className="shrink-0 text-sm font-semibold tabular-nums text-muted-foreground" aria-live="polite">
              {t('cardsLeft', { count: queue.length })}
            </span>
          ) : null}
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-5 pb-8 pt-2">
        {session && phase === 'study' && (
          <p dir="auto" className="mb-4 truncate text-center text-sm font-medium text-muted-foreground">
            {session.deck.name}
          </p>
        )}

        {phase === 'loading' && (
          <div className="space-y-4 pt-6" aria-busy>
            <Skeleton className="mx-auto h-4 w-32" />
            <Skeleton className="h-[19rem] rounded-3xl" />
          </div>
        )}

        {phase === 'error' && (
          <EmptyState
            className="mt-10"
            icon={<Layers />}
            title={t('error.title')}
            description={t('error.body')}
            action={
              <Button onClick={() => void load()}>
                <RotateCcw className="h-4 w-4" aria-hidden />
                {t('error.retry')}
              </Button>
            }
          />
        )}

        {phase === 'empty' && (
          <EmptyState
            className="mt-10"
            icon={filter === 'due' ? <CheckCircle2 /> : <Layers />}
            title={filter === 'due' ? t('empty.caughtUpTitle') : t('empty.title')}
            description={filter === 'due' ? t('empty.caughtUpBody') : t('empty.body')}
            action={
              filter === 'due' ? (
                <button type="button" onClick={() => navigate(`/decks/${deckId}/study?filter=all`)} className="text-sm font-semibold text-primary hover:underline">
                  {t('empty.practiceAll')}
                </button>
              ) : undefined
            }
          />
        )}

        {phase === 'study' && card && (
          <div key={turn} className="flex animate-fade-up flex-col gap-5">
            <FlashCard
              flipped={showBack}
              onTap={() => (revealed ? setShowBack((b) => !b) : card.mode !== 'reorder' && submit())}
              swipeable={revealed}
              // Swiping towards a button grades with it: Good sits on the end side (right in LTR, left in RTL).
              onSwipe={(direction) => grade((direction === 'right') !== (document.documentElement.dir === 'rtl') ? 'good' : 'hard')}
              front={
                <FrontFace card={card} eyebrow={eyebrow} deckLanguage={deckLanguage} promptLanguage={promptLanguage} audio={card.mode === 'pronounce' || card.mode === 'recognize' ? audioControl() : null}>
                  {card.mode === 'reorder' && (
                    <ReorderBoard
                      tiles={tiles}
                      picked={picked}
                      slots={slots}
                      language={deckLanguage}
                      onPick={(id) => {
                        feedback.select();
                        setPicked((p) => (p.length < slots ? [...p, id] : p));
                      }}
                      onUnpick={(id) => setPicked((p) => p.filter((x) => x !== id))}
                      onReset={() => setPicked([])}
                    />
                  )}
                </FrontFace>
              }
              back={
                <BackFace
                  card={card}
                  deckLanguage={deckLanguage}
                  promptLanguage={promptLanguage}
                  verdict={verdict}
                  given={typed}
                  audio={audioControl()}
                  clipAutoPlay={prefs.autoplayAudio}
                  playToken={playToken}
                  active={showBack}
                />
              }
            />

            {!revealed && card.mode === 'translate' && (
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    ref={inputRef}
                    value={typed}
                    onChange={(e) => onType(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                        e.preventDefault();
                        submit();
                      }
                    }}
                    {...contentProps(deckLanguage)}
                    placeholder={t('typePlaceholder', { language: languageName })}
                    aria-label={t('typeLabel', { language: languageName })}
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    className="h-12 text-center text-lg"
                  />
                  {speech.supported && (
                    <Button
                      type="button"
                      variant={speech.listening ? 'destructive' : 'outline'}
                      size="icon"
                      className="h-12 w-12 shrink-0"
                      onClick={listen}
                      aria-label={speech.listening ? t('speech.stop') : t('speech.start')}
                    >
                      {speech.listening ? <Square className="h-4 w-4 fill-current" aria-hidden /> : <Mic className="h-5 w-5" aria-hidden />}
                    </Button>
                  )}
                </div>
                {speech.listening && speech.transcript && (
                  <p {...contentProps(deckLanguage)} className="text-center text-sm text-muted-foreground" aria-live="polite">
                    “{speech.transcript}”
                  </p>
                )}
                {hint ? (
                  <p className="flex items-center justify-center gap-2 text-center text-warning-ink">
                    <Lightbulb className="h-4 w-4 shrink-0" aria-hidden />
                    <span {...contentProps(deckLanguage)} className="font-mono text-lg font-semibold tracking-wider">
                      {answerHint(card.target)}
                    </span>
                  </p>
                ) : (
                  <div className="flex justify-center">
                    <button type="button" onClick={() => setHint(true)} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
                      <Lightbulb className="h-4 w-4" aria-hidden />
                      {t('hint')}
                    </button>
                  </div>
                )}
              </div>
            )}

            {!revealed && card.mode === 'pronounce' && speech.supported && (
              <div className="flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={listen}
                  aria-label={speech.listening ? t('speech.stop') : t('speech.start')}
                  className={cn(
                    'relative grid h-16 w-16 place-items-center rounded-full text-white shadow-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                    speech.listening ? 'bg-destructive' : 'bg-primary hover:bg-primary/90'
                  )}
                >
                  {speech.listening && <span className="absolute inset-0 animate-ping rounded-full bg-destructive/40" aria-hidden />}
                  {speech.listening ? <Square className="h-6 w-6 fill-current" aria-hidden /> : <Mic className="h-7 w-7" aria-hidden />}
                </button>
                <p className="text-sm text-muted-foreground" role="status">
                  {speech.listening ? (speech.transcript ? <span {...contentProps(deckLanguage)}>“{speech.transcript}”</span> : t('speech.listening')) : t('speech.tapToSay')}
                </p>
              </div>
            )}

            {speech.error && !revealed && <p className="text-center text-sm text-warning-ink">{t('speech.failed')}</p>}
          </div>
        )}

        {phase === 'done' && summary && (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 py-6 text-center">
            <span className="grid h-20 w-20 animate-bounce-in place-items-center rounded-3xl bg-reward/15 text-reward-ink">
              <Trophy className="h-10 w-10" aria-hidden />
            </span>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">{t('summary.title')}</h1>
              <p className="mt-1 text-muted-foreground">{t('summary.reviewed', { count: summary.total })}</p>
            </div>
            <SessionSummary correct={summary.correct} total={summary.total} timeSpentSec={summary.timeSpentSec} reward={summary.reward} />
            {summary.comingBack > 0 && <p className="text-sm text-muted-foreground">{t('summary.comingBack', { count: summary.comingBack })}</p>}
          </div>
        )}
      </main>

      {(phase === 'study' || phase === 'done' || phase === 'empty') && (
        <footer className="sticky bottom-0 z-20 border-t border-border/70 bg-background/90 backdrop-blur" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
          <div className="mx-auto w-full max-w-xl px-5 py-4">
            {phase === 'study' && card && !revealed && (
              <Button size="xl" onClick={submit} disabled={card.mode === 'reorder' && picked.length < slots}>
                {card.mode === 'reorder' || typed.trim() ? t('check') : t('showAnswer')}
                <Kbd className="border-primary-foreground/30 bg-primary-foreground/15 text-primary-foreground">{t('keys.space')}</Kbd>
              </Button>
            )}
            {phase === 'study' && card && revealed && (
              <div className="space-y-2">
                <p className="text-center text-xs font-semibold text-muted-foreground">{t('grade.question')}</p>
                <div className="grid grid-cols-2 gap-3">
                  <GradeButton
                    label={t('grade.hard')}
                    interval={intervalLabel('hard')}
                    shortcut="1"
                    emphasis={verdict === 'notYet'}
                    tone="warning"
                    onClick={() => grade('hard')}
                  />
                  <GradeButton
                    label={t('grade.good')}
                    interval={intervalLabel('good')}
                    shortcut="2"
                    emphasis={verdict !== 'notYet'}
                    tone="success"
                    onClick={() => grade('good')}
                  />
                </div>
              </div>
            )}
            {phase === 'done' && (
              <Button size="xl" onClick={primaryAfter} loading={!lessonId && nextDeck === undefined}>
                {lessonId ? (
                  t('summary.backToLesson')
                ) : nextDeck ? (
                  <span className="truncate">{t.rich('summary.reviewNext', { name: nextDeck.name, count: nextDeck.due, n: (c) => <bdi>{c}</bdi> })}</span>
                ) : (
                  t('summary.backToDecks')
                )}
              </Button>
            )}
            {phase === 'empty' && (
              <Button size="xl" onClick={() => navigate(backTo)}>
                {lessonId ? t('summary.backToLesson') : t('summary.backToDecks')}
              </Button>
            )}
          </div>
        </footer>
      )}
    </div>
  );
};

function GradeButton({
  label,
  interval,
  shortcut,
  emphasis,
  tone,
  onClick,
}: {
  label: string;
  interval: string;
  shortcut: string;
  emphasis: boolean;
  tone: 'warning' | 'success';
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex h-16 flex-col items-center justify-center rounded-2xl border-2 px-3 font-semibold transition-[background-color,border-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.97]',
        tone === 'success'
          ? emphasis
            ? 'border-success bg-success text-success-foreground shadow-sm shadow-success/25 hover:bg-success/90'
            : 'border-success/40 bg-card text-success hover:bg-success/10'
          : emphasis
            ? 'border-warning bg-warning text-warning-foreground shadow-sm shadow-warning/25 hover:bg-warning/90'
            : 'border-warning/40 bg-card text-warning-ink hover:bg-warning/10'
      )}
    >
      <span className="flex items-center gap-2 text-base">
        {label}
        <kbd className="hidden rounded border border-current px-1 text-[10px] font-bold opacity-60 sm:inline">{shortcut}</kbd>
      </span>
      <span className="text-xs font-medium opacity-80">{interval}</span>
    </button>
  );
}
