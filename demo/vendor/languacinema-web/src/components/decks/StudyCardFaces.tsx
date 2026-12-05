'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Check, Loader2, RotateCcw, Square, Volume2 } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { CueClipPlayer, type CueClip } from '@/components/study/CueClipPlayer';
import { contentProps } from '@/lib/languages';
import { cn } from '@/lib/utils';
import type { PronunciationState } from './usePronunciation';
import type { StudyCard } from './types';

export type Verdict = 'correct' | 'notYet' | null;

/** Text size for the main line of a card: words big, sentences readable. */
const sizeFor = (text: string) => (text.length <= 18 ? 'text-4xl sm:text-5xl' : text.length <= 60 ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl');

export function CardEyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{children}</p>;
}

export function ListenButton({
  state,
  onPlay,
  onStop,
  compact,
}: {
  state: PronunciationState;
  onPlay: () => void;
  onStop: () => void;
  compact?: boolean;
}) {
  const t = useTranslations('decks.study');
  const playing = state === 'playing';
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        if (playing) onStop();
        else onPlay();
      }}
      aria-label={playing ? t('audio.stop') : t('audio.listen')}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full bg-primary/10 font-semibold text-primary transition-colors hover:bg-primary/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        compact ? 'h-10 w-10' : 'h-11 px-4 text-sm'
      )}
    >
      {state === 'loading' ? (
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
      ) : playing ? (
        <Square className="h-4 w-4 fill-current" aria-hidden />
      ) : (
        <Volume2 className="h-5 w-5" aria-hidden />
      )}
      {!compact && <span>{playing ? t('audio.stop') : t('audio.listen')}</span>}
    </button>
  );
}

/** The question side. */
export function FrontFace({
  card,
  eyebrow,
  deckLanguage,
  promptLanguage,
  audio,
  children,
}: {
  card: StudyCard;
  eyebrow: string;
  deckLanguage: string | null;
  /** Language code of the prompt (null: unknown, the browser decides the direction). */
  promptLanguage: string | null;
  audio?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const t = useTranslations('decks.study');
  const showTarget = card.mode === 'pronounce' || card.mode === 'recognize';
  const text = showTarget ? card.target : (card.prompt ?? '');
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <CardEyebrow>{eyebrow}</CardEyebrow>
        {!showTarget && card.prompt_fallback && <Badge variant="muted">{t('inEnglish')}</Badge>}
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-4 py-6 text-center">
        <p {...contentProps(showTarget ? deckLanguage : promptLanguage)} className={cn('font-bold leading-tight tracking-tight [overflow-wrap:anywhere]', sizeFor(text))}>
          {text}
        </p>
        {card.mode === 'translate' && card.word?.word_type && (
          <p className="text-sm text-muted-foreground">
            <bdi>{card.word.word_type}</bdi>
          </p>
        )}
        {audio}
      </div>
      {children}
    </>
  );
}

/** The answer side. */
export function BackFace({
  card,
  deckLanguage,
  promptLanguage,
  verdict,
  given,
  audio,
  clipAutoPlay,
  playToken,
  active,
}: {
  card: StudyCard;
  deckLanguage: string | null;
  promptLanguage: string | null;
  verdict: Verdict;
  /** What the learner typed or said, when they answered. */
  given: string;
  audio?: React.ReactNode;
  clipAutoPlay: boolean;
  playToken: number;
  /** The answer side faces the learner (the clip is only mounted then). */
  active: boolean;
}) {
  const t = useTranslations('decks.study');
  const clip: CueClip | null = card.cue
    ? card.cue.youtube_id
      ? { type: 'youtube', youtubeId: card.cue.youtube_id, start: card.cue.start, end: card.cue.end }
      : card.cue.media_url
        ? { type: 'movie', videoUrl: card.cue.media_url, start: card.cue.start, end: card.cue.end }
        : null
    : null;
  // The prompt (or, for cards asked in the target language, the meaning) under the answer.
  const meaning = card.mode === 'translate' || card.mode === 'reorder' ? card.prompt : null;

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <CardEyebrow>{t('answer')}</CardEyebrow>
        {verdict === 'correct' && (
          <Badge variant="success" className="animate-pop">
            <Check aria-hidden /> {t('verdict.correct')}
          </Badge>
        )}
        {verdict === 'notYet' && <Badge variant="warning">{t('verdict.notYet')}</Badge>}
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-3 py-5 text-center">
        {clip && active && (
          <div className="aspect-video w-full overflow-hidden rounded-2xl bg-cinema" data-no-swipe onClick={(e) => e.stopPropagation()}>
            <CueClipPlayer clip={clip} autoPlay={clipAutoPlay} playToken={playToken} />
          </div>
        )}
        <p {...contentProps(deckLanguage)} className={cn('font-bold leading-tight tracking-tight [overflow-wrap:anywhere]', sizeFor(card.target))}>
          {card.target}
        </p>
        {meaning && (
          <p {...contentProps(promptLanguage)} className="text-lg text-muted-foreground">
            {meaning}
          </p>
        )}
        {card.word && (card.word.word_type || card.word.gender || card.word.plural) && (
          <div className="flex flex-wrap justify-center gap-2">
            {card.word.word_type && <Badge variant="muted">{card.word.word_type}</Badge>}
            {card.word.gender && (
              <Badge variant="muted">
                <span {...contentProps(deckLanguage)}>{card.word.gender}</span>
              </Badge>
            )}
            {card.word.plural && (
              <Badge variant="muted">
                {t('plural')} <span {...contentProps(deckLanguage)}>{card.word.plural}</span>
              </Badge>
            )}
          </div>
        )}
        {audio}
      </div>
      {given && verdict === 'notYet' && (
        <p className="rounded-2xl bg-warning/10 px-4 py-3 text-center text-sm text-warning-ink">
          {t('youAnswered')} <span {...contentProps(deckLanguage)} className="font-semibold">{given}</span>
        </p>
      )}
    </>
  );
}

/** Word-order exercise: tap tiles to build the sentence, tap a placed tile to take it back. */
export function ReorderBoard({
  tiles,
  picked,
  slots,
  language,
  onPick,
  onUnpick,
  onReset,
}: {
  tiles: { id: number; text: string }[];
  picked: number[];
  slots: number;
  language: string | null;
  onPick: (id: number) => void;
  onUnpick: (id: number) => void;
  onReset: () => void;
}) {
  const t = useTranslations('decks.study');
  const byId = new Map(tiles.map((tile) => [tile.id, tile]));
  const pool = tiles.filter((tile) => !picked.includes(tile.id));
  const tileClass =
    'min-h-11 rounded-xl border-2 px-3.5 py-2 text-base font-semibold shadow-sm transition-[background-color,border-color,transform] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';
  return (
    <div className="space-y-4" data-no-swipe onClick={(e) => e.stopPropagation()}>
      <div
        {...contentProps(language)}
        className="flex min-h-[4.5rem] flex-wrap items-center justify-center gap-2 rounded-2xl border-2 border-dashed bg-muted/40 p-3"
        aria-label={t('reorder.answerArea')}
        role="group"
      >
        {Array.from({ length: slots }, (_, i) => {
          const tile = picked[i] !== undefined ? byId.get(picked[i]!) : undefined;
          return tile ? (
            <button key={`slot-${tile.id}`} type="button" onClick={() => onUnpick(tile.id)} className={cn(tileClass, 'border-primary/30 bg-primary/10 text-primary')}>
              {tile.text}
            </button>
          ) : (
            <span key={`empty-${i}`} className="h-11 w-12 rounded-xl border-2 border-dashed border-border" aria-hidden />
          );
        })}
      </div>
      <div {...contentProps(language)} className="flex flex-wrap justify-center gap-2" role="group" aria-label={t('reorder.wordBank')}>
        {pool.map((tile) => (
          <button
            key={tile.id}
            type="button"
            onClick={() => onPick(tile.id)}
            disabled={picked.length >= slots}
            className={cn(tileClass, 'border-border bg-card hover:border-primary/40 disabled:opacity-50')}
          >
            {tile.text}
          </button>
        ))}
      </div>
      {picked.length > 0 && (
        <div className="flex justify-center">
          <button type="button" onClick={onReset} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
            <RotateCcw className="h-4 w-4" aria-hidden />
            {t('reorder.reset')}
          </button>
        </div>
      )}
    </div>
  );
}
