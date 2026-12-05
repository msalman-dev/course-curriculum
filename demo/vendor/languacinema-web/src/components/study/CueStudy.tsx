'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Check, Eye, Keyboard, Lightbulb, ListPlus, Mic, RotateCcw, Square } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { EmptyState } from '@/components/ui/EmptyState';
import { Feedback } from '@/components/course-player/ui';
import { CueClipPlayer, isVisualClip, type CueClip } from '@/components/study/CueClipPlayer';
import { InsightBody } from '@/components/study/InsightSections';
import { AddToDeckDialog } from '@/components/study/AddToDeckDialog';
import { PlayerAction, PlayerShell } from '@/components/study/player/PlayerShell';
import { SessionEnd } from '@/components/study/player/SessionEnd';
import { useStudySession } from '@/components/study/player/useStudySession';
import { useAuth } from '@/contexts/AuthContext';
import { useExperience } from '@/contexts/ExperienceContext';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { api } from '@/lib/api';
import { answerKey, contentProps, displayLanguageName, speechLocale } from '@/lib/languages';
import { cn } from '@/lib/utils';
import type { Cue, CueLearningState, Insight, PartDetail } from '@/types';

export interface StudyCue extends Cue {
  /** The line's meaning in the learner's language, when there is one. */
  translation?: string | null;
  insights?: (string | Insight)[];
}

/** Typed / spoken answers unlock Continue once right, or after this many tries. */
const ATTEMPTS_BEFORE_CONTINUE = 2;

type LineResult = 'first_try' | 'second_try' | 'not_yet';

interface CueStudyProps {
  part: PartDetail | null;
  cues: StudyCue[];
  /** The clip that plays exactly this line (film, YouTube or narration), if the media has one. */
  clipFor: (cue: StudyCue) => CueClip | null;
  kind: 'film_part' | 'reading';
  mediaTitle?: string;
  backLabel: string;
  onExit: () => void;
  /** Code of the language being learned. */
  languageCode?: string;
  sourceLanguageId?: string;
}

/**
 * Line-by-line practice for a part nobody has authored cards for: each subtitle line in turn.
 * With a meaning in the learner's language, the learner says the line from that meaning; without
 * one, they listen and write what they hear. A miss is "not yet": try again, or see the line —
 * nothing moves on by itself. The clip then plays exactly that one line. Each line's result is
 * saved as a review (first try right → Good, otherwise Hard), and the end shows the evidence.
 */
export const CueStudy: React.FC<CueStudyProps> = ({ part, cues, clipFor, kind, mediaTitle, backLabel, onExit, languageCode, sourceLanguageId }) => {
  const t = useTranslations('study');
  const { isAuthenticated } = useAuth();
  const session = useStudySession(kind);
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<Record<string, LineResult>>({});
  const [states, setStates] = useState<Record<string, CueLearningState>>({});
  const [deckOpen, setDeckOpen] = useState(false);
  const partId = part?._id;

  // Saved learning state per line (badge), for signed-in learners.
  useEffect(() => {
    if (!isAuthenticated || !partId || partId === 'unassigned') return;
    let alive = true;
    api
      .getPartProgress(partId)
      .then((r) => {
        if (alive && r.success && r.data) setStates(Object.fromEntries(r.data.cue_states.map((c) => [c.cue_id, c.state])));
      })
      .catch(() => undefined);
    return () => { alive = false; };
  }, [isAuthenticated, partId]);

  const done = (cue: StudyCue, result: LineResult) => {
    setResults((r) => ({ ...r, [cue._id]: result }));
    if (isAuthenticated) {
      void api
        .updateCueProgress(cue._id, { grade: result === 'first_try' ? 'good' : 'hard' })
        .then((r) => r.success && r.data && setStates((s) => ({ ...s, [cue._id]: r.data!.cue.state })))
        .catch(() => undefined);
    }
    if (index < cues.length - 1) {
      setIndex(index + 1);
      window.scrollTo({ top: 0 });
    } else {
      session.finish(cues.length);
    }
  };

  const again = () => {
    session.restart();
    setResults({});
    setIndex(0);
  };

  const exit = () => {
    session.leave();
    onExit();
  };

  if (cues.length === 0) {
    return (
      <PlayerShell onExit={onExit} progress={null} streak={0}>
        <EmptyState title={t('cue.empty')} action={<Button onClick={onExit}>{backLabel}</Button>} />
      </PlayerShell>
    );
  }

  if (session.end) {
    const lines = cues.map((c) => ({ _id: c._id, text: c.text, translation: c.translation }));
    return (
      <PlayerShell onExit={onExit} progress={null} streak={0}>
        <SessionEnd title={t('end.partComplete')} subtitle={part?.title} numbers={session.end.numbers} reward={session.end.reward} rewarded={isAuthenticated}>
          <section className="rounded-3xl border border-border/80 bg-card p-5 shadow-sm">
            <h2 className="mb-3 font-bold">{t('cue.evidenceTitle')}</h2>
            <ul className="divide-y">
              {cues.map((c) => {
                const r = results[c._id];
                return (
                  <li key={c._id} className="flex items-start gap-3 py-2.5">
                    <p {...contentProps(languageCode)} className="min-w-0 flex-1 font-medium text-start">{c.text}</p>
                    <Badge variant={r === 'first_try' ? 'success' : r === 'second_try' ? 'default' : 'warning'} className="shrink-0">
                      {t(`cue.result.${r ?? 'not_yet'}`)}
                    </Badge>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">{t('cue.evidenceNote')}</p>
          </section>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="outline" onClick={again}>
              <RotateCcw className="h-4 w-4" aria-hidden /> {t('player.practiseAgain')}
            </Button>
            {isAuthenticated && (
              <Button variant="outline" onClick={() => setDeckOpen(true)}>
                <ListPlus className="h-4 w-4" aria-hidden /> {t('completion.open')}
              </Button>
            )}
          </div>
        </SessionEnd>
        <PlayerAction onClick={onExit}>{backLabel}</PlayerAction>
        {isAuthenticated && <AddToDeckDialog open={deckOpen} onClose={() => setDeckOpen(false)} lines={lines} languageCode={languageCode} />}
      </PlayerShell>
    );
  }

  const cue = cues[index]!;
  return (
    <PlayerShell onExit={exit} progress={(index / cues.length) * 100} streak={session.streak} wide>
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-primary">
        {mediaTitle ? <><bdi>{mediaTitle}</bdi> · </> : null}<bdi>{part?.title}</bdi>
      </p>
      <CueScreen
        key={`${cue._id}-${index}`}
        cue={cue}
        clip={clipFor(cue)}
        state={isAuthenticated ? states[cue._id] ?? 'not_started' : null}
        position={index + 1}
        total={cues.length}
        languageCode={languageCode}
        sourceLanguageId={sourceLanguageId}
        onAnswer={(ok) => session.answer(cue._id, ok)}
        onDone={(result) => done(cue, result)}
      />
    </PlayerShell>
  );
};

const STATE_BADGE: Record<CueLearningState, 'muted' | 'warning' | 'info' | 'success'> = {
  not_started: 'muted',
  learning: 'warning',
  reviewing: 'info',
  mastered: 'success',
  skipped: 'muted',
};

const CueScreen: React.FC<{
  cue: StudyCue;
  clip: CueClip | null;
  state: CueLearningState | null;
  position: number;
  total: number;
  languageCode?: string;
  sourceLanguageId?: string;
  onAnswer: (firstTryCorrect: boolean) => void;
  onDone: (result: LineResult) => void;
}> = ({ cue, clip, state, position, total, languageCode, sourceLanguageId, onAnswer, onDone }) => {
  const t = useTranslations('study');
  const locale = useLocale();
  const { prefs } = useExperience();
  const lang = contentProps(languageCode);
  const speech = useSpeechRecognition(speechLocale(languageCode));
  const recall = !!cue.translation;
  const [via, setVia] = useState<'typing' | 'speech'>('typing');
  const [typed, setTyped] = useState('');
  const [attempt, setAttempt] = useState<{ text: string; ok: boolean; via: 'typing' | 'speech' } | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [firstOk, setFirstOk] = useState<boolean | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [insightsOpen, setInsightsOpen] = useState(false);
  const [playToken, setPlayToken] = useState(0);
  const insights = (cue.insights || []).filter((i): i is Insight => typeof i === 'object' && i !== null);
  const languageName = displayLanguageName(locale, languageCode, '');

  const resolved = attempt?.ok === true || revealed || (attempt?.ok === false && attempts >= ATTEMPTS_BEFORE_CONTINUE);
  const showLine = resolved;

  // Dictation starts with the line; a recall screen plays it once the line is shown.
  useEffect(() => {
    if (prefs.autoplayAudio && (!recall || showLine)) setPlayToken((n) => n + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showLine]);

  const submit = useCallback(
    (text: string, how: 'typing' | 'speech') => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const ok = answerKey(trimmed, languageCode) === answerKey(cue.text, languageCode);
      setAttempt({ text: trimmed, ok, via: how });
      setAttempts((n) => n + 1);
      if (firstOk === null) {
        setFirstOk(ok);
        onAnswer(ok);
      }
    },
    [cue.text, firstOk, languageCode, onAnswer]
  );

  const reveal = () => {
    if (firstOk === null) {
      setFirstOk(false);
      onAnswer(false);
    }
    setRevealed(true);
  };

  const tryAgain = () => {
    setAttempt(null);
    setTyped('');
  };

  const result: LineResult = firstOk ? 'first_try' : attempt?.ok && !revealed ? 'second_try' : 'not_yet';

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span className="tabular-nums">{t('cue.lineOf', { n: position, total })}</span>
        {state && <Badge variant={STATE_BADGE[state]}>{t(`cue.state.${state}`)}</Badge>}
        {insights.length > 0 && (
          <Button size="sm" variant="soft" className="ms-auto" onClick={() => setInsightsOpen(true)}>
            <Lightbulb className="h-4 w-4" aria-hidden /> {t('cue.notes', { count: insights.length })}
          </Button>
        )}
      </div>

      {recall ? (
        <section className="rounded-3xl border border-border/80 bg-card p-5 text-center shadow-sm sm:p-6">
          <p className="text-sm font-semibold text-muted-foreground">
            {languageName ? t('cue.sayItIn', { language: languageName }) : t('cue.sayIt')}
          </p>
          <p dir="auto" className="mt-3 text-balance text-2xl font-bold leading-snug sm:text-3xl">{cue.translation}</p>
        </section>
      ) : (
        <section className="space-y-3">
          <p className="text-lg font-semibold">{t('cue.listenAndWrite')}</p>
          {clip ? (
            <ClipBox clip={clip} playToken={playToken} />
          ) : (
            <p className="rounded-2xl border border-dashed bg-muted/40 p-4 text-sm text-muted-foreground">{t('cue.noMedia')}</p>
          )}
        </section>
      )}

      {/* The answer */}
      {!attempt && !revealed && (
        via === 'speech' && speech.supported ? (
          <div className="flex flex-col items-center gap-3 py-2">
            <button
              type="button"
              onClick={() => (speech.listening ? speech.stop() : speech.start((text) => submit(text, 'speech')))}
              aria-label={speech.listening ? t('produce.stopRecording') : t('produce.tapToSpeak')}
              className={cn(
                'relative grid h-20 w-20 place-items-center rounded-full text-white shadow-lg transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
                speech.listening ? 'bg-destructive shadow-destructive/30' : 'bg-primary shadow-primary/30 hover:bg-primary/90'
              )}
            >
              {speech.listening && <span className="absolute inset-0 animate-ping rounded-full bg-destructive/40 motion-reduce:hidden" aria-hidden />}
              {speech.listening ? <Square className="h-7 w-7" aria-hidden /> : <Mic className="h-8 w-8" aria-hidden />}
            </button>
            <p className="text-sm font-medium text-muted-foreground" role="status">{speech.listening ? t('produce.listening') : t('produce.tapToSpeak')}</p>
            {speech.transcript && <p {...lang} className="text-foreground/80">“{speech.transcript}”</p>}
            {speech.error && <p className="text-center text-sm text-warning-ink">{t('produce.speechError')}</p>}
            <button type="button" onClick={() => setVia('typing')} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
              <Keyboard className="h-4 w-4" aria-hidden /> {t('produce.typeInstead')}
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <label htmlFor={`cue-answer-${cue._id}`} className="sr-only">{t('produce.yourAnswer')}</label>
            <input
              id={`cue-answer-${cue._id}`}
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && typed.trim()) {
                  e.preventDefault();
                  submit(typed, 'typing');
                }
              }}
              {...lang}
              autoComplete="off"
              autoCapitalize="sentences"
              spellCheck={false}
              placeholder={t('produce.placeholder')}
              className="w-full rounded-2xl border-2 border-input bg-card px-4 py-3 text-lg text-start focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
            />
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {speech.supported && (
                <button type="button" onClick={() => setVia('speech')} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                  <Mic className="h-4 w-4" aria-hidden /> {t('produce.speakInstead')}
                </button>
              )}
              <button type="button" onClick={reveal} className="ms-auto inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:underline">
                <Eye className="h-4 w-4" aria-hidden /> {t('cue.showLine')}
              </button>
            </div>
          </div>
        )
      )}

      {attempt && (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            {attempt.via === 'speech' ? t('produce.youSaid') : t('produce.youWrote')}{' '}
            <bdi {...lang} className="font-medium text-foreground/80">“{attempt.text}”</bdi>
          </p>
          <Feedback
            tone={attempt.ok ? 'correct' : 'retry'}
            message={attempt.ok ? t('cue.right') : resolved ? t('cue.notYetHereItIs') : t('cue.notYetTryAgain')}
          >
            {!attempt.ok && !resolved && (
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                <button type="button" onClick={tryAgain} className="text-sm font-semibold text-warning-ink underline underline-offset-2">{t('card.tryAgain')}</button>
                <button type="button" onClick={reveal} className="text-sm font-semibold text-warning-ink underline underline-offset-2">{t('cue.showLine')}</button>
              </div>
            )}
          </Feedback>
        </div>
      )}
      {revealed && !attempt && <Feedback tone="retry" message={t('cue.hereItIs')} />}

      {/* The line itself, with its one-line clip */}
      {showLine && (
        <section className="animate-fade-up space-y-4 rounded-3xl border border-border/80 bg-card p-5 shadow-sm sm:p-6">
          {recall && clip && <ClipBox clip={clip} playToken={playToken} />}
          <div className="text-center">
            <p {...lang} className="whitespace-pre-line text-balance text-2xl font-bold leading-snug sm:text-3xl">{cue.text.replace(/\r/g, '')}</p>
            {!recall && cue.translation && <p dir="auto" className="mt-2 text-lg text-muted-foreground">{cue.translation}</p>}
          </div>
          {clip && (
            <div className="flex justify-center">
              <Button variant="outline" size="sm" onClick={() => setPlayToken((n) => n + 1)}>
                <RotateCcw className="h-4 w-4" aria-hidden /> {t('source.replayLine')}
              </Button>
            </div>
          )}
        </section>
      )}

      {!resolved ? (
        <PlayerAction
          onClick={() => submit(typed, 'typing')}
          disabled={!!attempt || via === 'speech' || !typed.trim()}
          enterKey={false}
        >
          <Check className="h-5 w-5" aria-hidden /> {t('produce.check')}
        </PlayerAction>
      ) : (
        <PlayerAction onClick={() => onDone(result)} tone={firstOk ? 'success' : 'default'}>{t('player.continue')}</PlayerAction>
      )}

      <Dialog open={insightsOpen} onClose={() => setInsightsOpen(false)} title={t('cue.notesTitle')} size="lg">
        <p {...lang} className="mb-4 rounded-2xl bg-muted/60 px-4 py-3 font-semibold text-start">{cue.text}</p>
        <div className="space-y-4">
          {insights.map((insight) => (
            <section key={insight._id} className="rounded-2xl border border-border/80 p-4">
              {insight.title && <h3 dir="auto" className="mb-2 font-bold">{insight.title}</h3>}
              <InsightBody insight={insight} sourceLanguageId={sourceLanguageId} />
            </section>
          ))}
        </div>
      </Dialog>
    </div>
  );
};

const ClipBox: React.FC<{ clip: CueClip; playToken: number }> = ({ clip, playToken }) => (
  <div dir="ltr" className={cn('mx-auto w-full overflow-hidden', isVisualClip(clip) ? 'aspect-video max-w-xl rounded-2xl bg-cinema' : 'max-w-xl')}>
    <CueClipPlayer clip={clip} autoPlay={playToken > 0} playToken={playToken} />
  </div>
);
