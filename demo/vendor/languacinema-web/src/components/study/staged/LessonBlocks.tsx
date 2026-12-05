'use client';

import React, { useEffect, useState } from 'react';
import { BookOpen, CircleAlert, MessagesSquare, RotateCcw, Volume2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { InsightBody } from '@/components/study/InsightSections';
import { PlayerAction } from '@/components/study/player/PlayerShell';
import { contentProps } from '@/lib/languages';
import type { CueClip } from '@/components/study/CueClipPlayer';
import { SourceExplorer } from './SourceExplorer';
import { StudyCard } from '@/components/study/cards/StudyCard';
import { visibleTurns, type Outcome, type Outcomes } from '@/lib/study/stagedLesson';
import type { PartCard, PartCardReviewBody } from '@/types';
import { ProduceTask } from './ProduceTask';
import { playLessonAudio, playLessonSequence } from './lessonAudio';

export type Record = (card: PartCard, body: PartCardReviewBody & { response?: string }) => void;

const keyOf = (c: PartCard) => c.key || c._id;

/**
 * One teaching point on its own screen. Its source lines play in the same line
 * player as the scene: the whole passage, the current line, previous/next and
 * "Replay this line" (timings are the cues' own, read live by the server).
 * Opening the screen is what "reading" it means.
 */
export const FocusScreen: React.FC<{
  card: PartCard;
  outcome?: Outcome;
  record: Record;
  /** The step's scene card: its video, and its per-line labels (sung/spoken, source notes). */
  scene?: PartCard;
  offset: number;
  sourceLanguageId?: string;
  languageCode?: string;
}> = ({ card, outcome, record, scene, offset, sourceLanguageId, languageCode }) => {
  const t = useTranslations('study');
  const lines = card.meta?.lines || [];
  const clip = scene?.content?.clip as CueClip | undefined;

  useEffect(() => {
    if (!outcome?.done) record(card, { difficulty: 'good', correct: null, mode: 'viewed' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const segs = lines.map((l) => l.segment).filter((n): n is number => n != null);
  const label = segs.length
    ? (segs.length > 1 ? t('blocks.lines', { from: segs[0]!, to: segs[segs.length - 1]! }) : t('blocks.line', { n: segs[0]! }))
    : t('blocks.fromSource');
  // The scene player, narrowed to this screen's lines.
  const player: PartCard | null = clip && lines.length
    ? {
      ...card,
      card_type_slug: 'cue_explore',
      content: { clip: { ...clip, start: lines[0]!.start, end: lines[lines.length - 1]!.end }, scene_lines: lines },
      meta: { label, focus_line: card.meta?.anchor, line_labels: scene?.meta?.line_labels },
    }
    : null;

  return (
    <section className="rounded-3xl border border-border/80 bg-card p-5 shadow-sm sm:p-6">
      {card.content?.title && (
        <div className="mb-5 flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
            <BookOpen className="h-5 w-5" />
          </span>
          <h1 dir="auto" className="text-2xl font-bold leading-tight">{card.content.title}</h1>
        </div>
      )}
      {player && (
        <div className="mb-5">
          <SourceExplorer card={player} notes={[]} sourceLanguageId={sourceLanguageId} languageCode={languageCode} offset={offset} embedded />
        </div>
      )}
      {card.content && <InsightBody insight={card.content} sourceLanguageId={sourceLanguageId} />}
    </section>
  );
};

/** A plain teaching note inside a step; required ones are confirmed with "Got it". */
export const InsightBlock: React.FC<{ card: PartCard; outcome?: Outcome; record: Record; sourceLanguageId?: string }> = ({
  card, outcome, record, sourceLanguageId,
}) => {
  const t = useTranslations('study');
  return (
  <section className="rounded-3xl border border-border/80 bg-card p-5 shadow-sm sm:p-6">
    {card.content?.title && <h1 dir="auto" className="mb-4 text-2xl font-bold">{card.content.title}</h1>}
    {card.content && <InsightBody insight={card.content} sourceLanguageId={sourceLanguageId} />}
    {card.role === 'required' && !outcome?.done && (
      <PlayerAction onClick={() => record(card, { difficulty: 'good', correct: null, mode: 'viewed' })}>
        {t('blocks.continue')}
      </PlayerAction>
    )}
  </section>
  );
};

type OutcomeKey = 'outcomeSkipped' | 'outcomeNotYet' | 'outcomeWithHelp' | 'outcomeDone';
const outcomeLabel = (o?: Outcome): { key: OutcomeKey; cls: string } | null =>
  !o ? null
    : o.mode === 'skipped' ? { key: 'outcomeSkipped', cls: 'bg-muted text-muted-foreground' }
    : o.correct === false ? { key: 'outcomeNotYet', cls: 'bg-warning/5 text-warning-ink' }
    : o.mode === 'supported' ? { key: 'outcomeWithHelp', cls: 'bg-warning/5 text-warning-ink' }
    : { key: 'outcomeDone', cls: 'bg-success/10 text-success' };

/** One task on its own screen: a question (choices / blank / tiles) or an open answer. */
export const TaskBlock: React.FC<{
  card: PartCard;
  optional: boolean;
  outcome?: Outcome;
  response?: string;
  unsaved?: boolean;
  record: Record;
  /** First-try result of a checked answer, as soon as it is known (streak, sounds). */
  onAnswer?: (firstTryCorrect: boolean) => void;
  sourceLanguageId?: string;
  targetLanguageId?: string;
  languageCode?: string;
  /** Move on without answering (optional tasks, or ones answered before). Records nothing. */
  onSkip: () => void;
}> = ({ card, optional, outcome, response, unsaved, record, onAnswer, sourceLanguageId, targetLanguageId, languageCode, onSkip }) => {
  const t = useTranslations('study');
  const isRetry = card.role === 'retry';
  // Answered in an earlier session: show that answer, and move on with the one Continue —
  // practising it again swaps that for the task's own controls (never both at once).
  const [answeredBefore, setAnsweredBefore] = useState(() => !!outcome?.done);
  const before = outcomeLabel(outcome);
  if (answeredBefore) {
    return (
      <section className="rounded-3xl border border-border/80 bg-card p-5 shadow-sm sm:p-6">
        <p dir="auto" className="text-xl font-bold leading-snug text-start">{card.content?.prompt || card.meta?.label}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          {before && <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${before.cls}`}>{t(`blocks.${before.key}`)}</span>}
          <span>
            {response
              ? t.rich('blocks.answeredBeforeWith', { response, r: (c) => <bdi {...contentProps(languageCode)}>“{c}”</bdi> })
              : t('blocks.answeredBefore')}
          </span>
          {unsaved && <span className="text-warning-ink"><CircleAlert className="me-1 inline h-3.5 w-3.5" />{t('blocks.unsaved')}</span>}
        </div>
        <Button className="mt-5" variant="outline" onClick={() => setAnsweredBefore(false)}>
          <RotateCcw className="h-4 w-4" aria-hidden /> {t('blocks.practiseAgain')}
        </Button>
        <PlayerAction onClick={onSkip}>{t('blocks.continue')}</PlayerAction>
      </section>
    );
  }
  return (
    <section>
      {(optional || isRetry) && (
        <p className="mb-2 flex items-center text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {isRetry ? t('blocks.tryNewOne') : card.meta?.label ? <bdi>{card.meta.label}</bdi> : t('blocks.optional')}
          {optional && (
            <button type="button" onClick={onSkip}
              className="ms-auto rounded font-semibold normal-case tracking-normal text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              {t('blocks.skip')}
            </button>
          )}
        </p>
      )}
      {card.card_type_slug === 'free_response' ? (
        <div className="rounded-3xl border border-border/80 bg-card p-5 shadow-sm sm:p-6">
          <ProduceTask card={card} languageCode={languageCode} onDone={(r) => record(card, r)} />
        </div>
      ) : (
        <>
          {card.meta?.situation && <p dir="auto" className="mb-3 text-lg text-muted-foreground text-start">{card.meta.situation}</p>}
          <StudyCard
            item={card}
            submitting={false}
            sourceLanguageId={sourceLanguageId}
            targetLanguageId={targetLanguageId}
            languageCode={languageCode}
            onAnswer={onAnswer}
            onGrade={(difficulty, o) => record(card, { difficulty, correct: o?.correct ?? difficulty === 'good', mode: 'independent' })}
          />
        </>
      )}
    </section>
  );
};

/** A scripted conversation: every turn stays in one panel, with its history. */
export const ConversationPanel: React.FC<{
  turns: PartCard[];
  outcomes: Outcomes;
  responses: { [key: string]: string };
  record: Record;
  /** Replay the conversation from its first line (earlier attempts stay saved). */
  onRestart: () => void;
  languageCode?: string;
}> = ({ turns, outcomes, responses, record, onRestart, languageCode }) => {
  const t = useTranslations('study');
  const lang = contentProps(languageCode);
  const shown = visibleTurns(turns, outcomes);
  const title = turns.find((x) => x.meta?.panel_title)?.meta?.panel_title;
  // Each new line is spoken once as it appears (synthesised voices; the film keeps its own audio).
  const newest = shown[shown.length - 1];
  const newestKey = newest && !outcomes[keyOf(newest)]?.done ? keyOf(newest) : null;
  // A partner's reply to the turn just answered plays first, then the next line.
  const answered = shown.filter((x) => outcomes[keyOf(x)]?.done);
  const lastAnswered = answered[answered.length - 1];
  useEffect(() => {
    const queue = [
      lastAnswered && newestKey !== keyOf(lastAnswered) ? lastAnswered.meta?.followup_audio : null,
      newestKey ? newest?.meta?.line_audio : null,
    ].filter((u): u is string => !!u);
    if (queue.length) playLessonSequence(queue);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [newestKey, lastAnswered?._id]);
  return (
    <section className="rounded-3xl border border-border/80 bg-card shadow-sm" aria-label={title || t('blocks.conversation')}>
      <div className="flex flex-wrap items-center gap-2 border-b px-4 py-3">
        <MessagesSquare className="h-4 w-4 text-primary" />
        {title ? <h2 dir="auto" className="font-bold">{title}</h2> : <h2 className="font-bold">{t('blocks.conversation')}</h2>}
        <span className="ms-auto rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">{t('blocks.scripted')}</span>
        {turns.some((x) => outcomes[keyOf(x)]?.done) && (
          <Button variant="outline" size="sm" onClick={onRestart}>
            <RotateCcw className="h-3.5 w-3.5 me-1.5" /> {t('blocks.startAgain')}
          </Button>
        )}
      </div>
      <ol className="space-y-4 p-4" aria-live="polite">
        {shown.map((turn) => {
          const o = outcomes[keyOf(turn)];
          const label = outcomeLabel(o);
          return (
            <li key={turn._id} className="space-y-2">
              {typeof turn.meta?.narration === 'string' && (
                <p dir="auto" className="text-sm italic text-muted-foreground text-start">{turn.meta.narration}</p>
              )}
              {turn.meta?.role_switch && (
                <p dir="auto" className="rounded-xl bg-warning/5 px-3 py-2 text-sm font-semibold text-warning-ink text-start">{turn.meta.role_switch}</p>
              )}
              {turn.meta?.line && (turn.meta?.speaker ? (
                <div className="flex max-w-[85%] items-start gap-2 rounded-2xl rounded-ss-sm bg-muted px-4 py-2">
                  <div className="flex-1">
                    <p dir="auto" className="text-xs font-semibold text-muted-foreground text-start">{turn.meta.speaker}</p>
                    <p {...lang} className="text-start">{turn.meta.line}</p>
                  </div>
                  {turn.meta.line_audio && <ReplayButton url={turn.meta.line_audio} label={t('blocks.hear', { name: turn.meta.speaker })} />}
                </div>
              ) : (
                <p {...lang} className="text-sm italic text-muted-foreground text-start">{turn.meta.line}</p>
              ))}
              {o?.done ? (
                <div className="ms-auto max-w-[85%] rounded-2xl rounded-se-sm bg-primary/10 px-4 py-2 text-end">
                  <p className="text-xs font-semibold text-primary/70">{t('blocks.you')}</p>
                  {o.mode === 'skipped'
                    ? <p className="font-medium">{t('blocks.skippedTurn')}</p>
                    : <p {...lang} className="font-medium">{responses[keyOf(turn)] || '…'}</p>}
                  {label && turn.evidence === 'production' && (
                    <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${label.cls}`}>{t(`blocks.${label.key}`)}</span>
                  )}
                </div>
              ) : null}
              {o?.done && turn.meta?.followup_line && (
                <div className="flex max-w-[85%] items-start gap-2 rounded-2xl rounded-ss-sm bg-muted px-4 py-2">
                  <div className="flex-1">
                    {turn.meta.speaker && <p dir="auto" className="text-xs font-semibold text-muted-foreground text-start">{turn.meta.speaker}</p>}
                    <p {...lang} className="text-start">{turn.meta.followup_line}</p>
                  </div>
                  {turn.meta.followup_audio && (
                    <ReplayButton url={turn.meta.followup_audio}
                      label={turn.meta.speaker ? t('blocks.hear', { name: turn.meta.speaker }) : t('blocks.hearReply')} />
                  )}
                </div>
              )}
              {o?.done ? null : (
                <div className="rounded-xl border p-3">
                  <ProduceTask card={turn} inPanel languageCode={languageCode} onDone={(r) => record(turn, r)} />
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
};

const ReplayButton: React.FC<{ url: string; label: string }> = ({ url, label }) => (
  <button type="button" aria-label={label} onClick={() => playLessonAudio(url)}
    className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full text-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
    <Volume2 className="h-4 w-4" />
  </button>
);
