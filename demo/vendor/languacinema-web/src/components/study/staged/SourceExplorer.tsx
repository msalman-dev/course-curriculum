'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Captions, ChevronLeft, ChevronRight, Clapperboard, Info, Languages, ListVideo, Mic, Play, Snail, Square, TriangleAlert, Volume2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { CueClipPlayer, isVisualClip, type CueClip } from '@/components/study/CueClipPlayer';
import { contentProps } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { InsightBody } from '@/components/study/InsightSections';
import { pickSourceLang } from '@/components/study/cards/types';
import type { PartCard } from '@/types';

export interface PlayRequest {
  start: number;
  end: number;
  token: number;
}

interface SceneLine {
  _id: string;
  start: number;
  end: number;
  text: string;
  translations?: Array<{ target_language_id: string; text: string }>;
}

interface SourceExplorerProps {
  card: PartCard;
  /** Line notes of this lesson; each shows beside the line it is anchored to. */
  notes: PartCard[];
  sourceLanguageId?: string;
  /** Seconds added to every clip time (alignment of a differently-cut file). */
  offset: number;
  /** A focus tab asked to play a line here. */
  request?: PlayRequest | null;
  /** Code of the language being learned (direction and `lang` of the lines). */
  languageCode?: string;
  /** Inside another card (a teaching screen): no frame of its own. */
  embedded?: boolean;
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`;
const chip =
  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary';

/**
 * The source, with everything that belongs to it attached: the clip, subtitles,
 * meanings, per-line replay, slow playback, line notes and a record-yourself
 * repeat. "Listen first" clips start with subtitles hidden.
 */
export const SourceExplorer: React.FC<SourceExplorerProps> = ({ card, notes, sourceLanguageId, offset, request, languageCode, embedded }) => {
  const t = useTranslations('study');
  const lang = contentProps(languageCode);
  const content = card.content || {};
  const listenFirst = card.card_type_slug === 'cue_listen';
  const baseClip = content.clip as CueClip | undefined;
  const lines: SceneLine[] = content.scene_lines?.length ? content.scene_lines : content.text ? [content] : [];
  const focusCue = card.meta?.focus_line?.cue_id;

  const [subs, setSubs] = useState(!listenFirst);
  const [meaning, setMeaning] = useState(false);
  const [slow, setSlow] = useState(false);
  const [unavailable, setUnavailable] = useState(!baseClip?.videoUrl && !baseClip?.youtubeId);
  const [openNote, setOpenNote] = useState<string | null>(null);
  const [idx, setIdx] = useState(() => Math.max(0, lines.findIndex((l) => l._id === focusCue)));
  const [transcript, setTranscript] = useState(false);
  // One player for the whole screen; a new token plays its range again (each replay = one line).
  const [clip, setClip] = useState<{ start: number; end: number; token: number; auto: boolean } | null>(
    baseClip ? { start: baseClip.start, end: baseClip.end, token: 0, auto: false } : null
  );

  const play = (start: number, end: number) => setClip((c) => ({ start, end, token: (c?.token ?? 0) + 1, auto: true }));
  const goLine = (i: number) => {
    const l = lines[i];
    if (!l) return;
    setIdx(i);
    setOpenNote(null);
    play(l.start, l.end);
  };
  // Follow playback: the current line is the last one that has started.
  const onTime = (t: number) => {
    const at = t - offset;
    let i = -1;
    lines.forEach((l, j) => { if (l.start <= at + 0.05) i = j; });
    if (i >= 0 && i !== idx) { setIdx(i); setOpenNote(null); }
  };

  useEffect(() => {
    if (request) play(request.start, request.end);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request?.token]);

  const noteFor = (cueId: string) => notes.filter((n) => n.meta?.anchor?.cue_id === cueId);
  const current = lines[idx];
  const currentNotes = current ? noteFor(current._id) : [];
  const currentMeaning = current ? pickSourceLang(current.translations || [], sourceLanguageId) : null;
  const currentLabel = current ? card.meta?.line_labels?.[current._id] : undefined;

  return (
    <section
      className={cn(embedded ? '' : 'overflow-hidden rounded-3xl border border-border/80 bg-card shadow-sm')}
      aria-label={card.meta?.label || t('source.sourceClip')}
    >
      <div className={cn('flex items-center gap-2 text-sm font-semibold text-primary', embedded ? '' : 'px-4 pt-4')}>
        <Clapperboard className="h-4 w-4 shrink-0" /> {card.meta?.label ? <bdi>{card.meta.label}</bdi> : t('source.source')}
        <span className="ms-auto text-xs font-normal text-muted-foreground">{t('source.originalAudio')}</span>
      </div>
      {card.meta?.prompt && (
        <p className={cn('pt-2 text-lg font-bold', embedded ? '' : 'px-4')}>{t('source.whileYouWatch')} <bdi dir="auto">{card.meta.prompt}</bdi></p>
      )}

      <div className={embedded ? 'pt-3' : 'p-4'}>
        {!unavailable && baseClip && clip ? (
          <div dir="ltr" className={cn('mx-auto w-full overflow-hidden', isVisualClip(baseClip) ? 'aspect-video max-w-xl rounded-2xl bg-cinema' : 'max-w-xl')}>
            <CueClipPlayer
              clip={{ ...baseClip, start: clip.start + offset, end: clip.end + offset }}
              autoPlay={clip.auto}
              playToken={clip.token}
              rate={slow ? 0.75 : 1}
              onUnavailable={() => setUnavailable(true)}
              onTime={onTime}
            />
          </div>
        ) : (
          <div role="status" className="rounded-xl border border-dashed bg-muted/40 p-4 text-sm text-muted-foreground">
            <p className="font-semibold">
              {baseClip
                ? t.rich('source.unavailableRange', {
                  range: `${fmt(baseClip.start)}–${fmt(baseClip.end)}`,
                  t: (c) => <bdi dir="ltr" className="tabular-nums">{c}</bdi>,
                })
                : t('source.unavailable')}
            </p>
            <p className="mt-1">{t('source.readInstead')}</p>
          </div>
        )}

        <div className="mt-3 flex flex-wrap gap-2" role="toolbar" aria-label={t('source.clipControls')}>
          {!unavailable && baseClip && (
            <button type="button" className={`${chip} bg-background hover:bg-muted`}
              onClick={() => play(baseClip.start, baseClip.end)}>
              <Play className="h-3.5 w-3.5" /> {t('source.playClip')}
            </button>
          )}
          {!unavailable && (
            <button type="button" aria-pressed={subs} className={`${chip} ${subs ? 'border-primary bg-primary/10 text-primary' : 'bg-background hover:bg-muted'}`}
              onClick={() => setSubs((v) => !v)}>
              <Captions className="h-3.5 w-3.5" /> {t('source.subtitles')}
            </button>
          )}
          <button type="button" aria-pressed={meaning} className={`${chip} ${meaning ? 'border-primary bg-primary/10 text-primary' : 'bg-background hover:bg-muted'}`}
            onClick={() => setMeaning((v) => !v)}>
            <Languages className="h-3.5 w-3.5" /> {t('source.meaning')}
          </button>
          {!unavailable && (
            <button type="button" aria-pressed={slow} className={`${chip} ${slow ? 'border-primary bg-primary/10 text-primary' : 'bg-background hover:bg-muted'}`}
              onClick={() => setSlow((v) => !v)}>
              <Snail className="h-3.5 w-3.5" /> {t('source.slow')}
            </button>
          )}
        </div>

        {/* The line being spoken — one at a time, like the movie player. */}
        {current && !unavailable && (
          <div className="mt-4 rounded-2xl border bg-background p-5 text-center" aria-live="polite">
            <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground">
              <button type="button" aria-label={t('source.prevLine')} disabled={idx === 0}
                className="grid h-9 w-9 place-items-center rounded-full hover:bg-muted disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                onClick={() => goLine(idx - 1)}>
                <ChevronLeft className="rtl:-scale-x-100 h-5 w-5" />
              </button>
              <span className="tabular-nums">{t('source.lineOf', { n: idx + 1, total: lines.length })}</span>
              <button type="button" aria-label={t('source.nextLine')} disabled={idx === lines.length - 1}
                className="grid h-9 w-9 place-items-center rounded-full hover:bg-muted disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                onClick={() => goLine(idx + 1)}>
                <ChevronRight className="rtl:-scale-x-100 h-5 w-5" />
              </button>
            </div>
            {subs ? (
              <p {...lang} className={`text-2xl sm:text-3xl font-bold leading-snug whitespace-pre-line ${current._id === focusCue ? 'text-primary' : ''}`}>
                {current.text.replace(/\r/g, '')}
              </p>
            ) : (
              <p className="text-muted-foreground">{t('source.subsOff')}</p>
            )}
            {meaning && currentMeaning && <p dir="auto" className="mt-2 text-lg text-muted-foreground">{currentMeaning}</p>}
            {currentLabel?.mode && (
              <p className="mt-2 text-xs text-muted-foreground">
                {t('source.modeNote', { mode: currentLabel.mode === 'sung' ? 'sung' : 'spoken' })}
              </p>
            )}
            {currentLabel?.note && (
              <p dir="auto" className="mx-auto mt-2 flex max-w-md items-start gap-1.5 rounded-lg bg-warning/10 px-3 py-2 text-start text-xs text-warning-ink">
                <TriangleAlert className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden /> <span>{currentLabel.note}</span>
              </p>
            )}
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <button type="button" className={`${chip} bg-background hover:bg-muted`} onClick={() => goLine(idx)}>
                <Volume2 className="h-3.5 w-3.5" /> {t('source.replayLine')}
              </button>
              {currentNotes.map((n) => (
                <button key={n._id} type="button" aria-expanded={openNote === n._id}
                  className={`${chip} border-primary/25 text-primary hover:bg-primary/5`}
                  onClick={() => setOpenNote(openNote === n._id ? null : n._id)}>
                  <Info className="h-3.5 w-3.5" /> {n.content?.title ? <bdi>{n.content.title}</bdi> : t('source.note')}
                </button>
              ))}
            </div>
            {currentNotes.filter((n) => n._id === openNote).map((n) => (
              <div key={n._id} className="mt-3 rounded-xl border border-primary/15 bg-primary/5 p-3 text-start text-sm">
                {n.content && <InsightBody insight={n.content} sourceLanguageId={sourceLanguageId} />}
              </div>
            ))}
          </div>
        )}

        {/* Whole transcript: on request, or as the reading route when the video is missing. */}
        {lines.length > 1 && !unavailable && (
          <button type="button" aria-expanded={transcript}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
            onClick={() => setTranscript((v) => !v)}>
            <ListVideo className="h-4 w-4" /> {transcript ? t('source.hideTranscript') : t('source.showTranscript')}
          </button>
        )}
        {(transcript || unavailable) && (
          <ol className="mt-3 space-y-2 text-start">
            {lines.map((l, i) => {
              const tr = meaning || unavailable ? pickSourceLang(l.translations || [], sourceLanguageId) : null;
              return (
                <li key={l._id}>
                  <button type="button" disabled={unavailable}
                    className={`w-full rounded-lg px-3 py-2 text-start ${i === idx && !unavailable ? 'bg-primary/10' : 'hover:bg-muted'} disabled:hover:bg-transparent`}
                    onClick={() => goLine(i)}>
                    <span {...lang} className="block font-medium whitespace-pre-line text-start">{l.text.replace(/\r/g, '')}</span>
                    {tr && <span dir="auto" className="block text-sm text-muted-foreground">{tr}</span>}
                  </button>
                  {unavailable && noteFor(l._id).map((n) => (
                    <div key={n._id} className="ms-3 mt-1 rounded-xl border border-primary/15 bg-primary/5 p-3 text-sm">
                      {n.content && <InsightBody insight={n.content} sourceLanguageId={sourceLanguageId} />}
                    </div>
                  ))}
                </li>
              );
            })}
          </ol>
        )}

        {!unavailable && <RepeatRecorder line={current || null} languageCode={languageCode} />}
      </div>
    </section>
  );
};

/** Record yourself after a line and play it back. Nothing is uploaded or scored. */
const RepeatRecorder: React.FC<{ line: SceneLine | null; languageCode?: string }> = ({ line, languageCode }) => {
  const t = useTranslations('study');
  const [state, setState] = useState<'idle' | 'recording' | 'ready' | 'blocked'>('idle');
  const recorder = useRef<MediaRecorder | null>(null);
  const url = useRef<string | null>(null);
  const supported = typeof window !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined';

  useEffect(() => () => { if (url.current) URL.revokeObjectURL(url.current); }, []);
  if (!supported) return null;

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks: Blob[] = [];
      const rec = new MediaRecorder(stream);
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (url.current) URL.revokeObjectURL(url.current);
        url.current = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }));
        setState('ready');
      };
      recorder.current = rec;
      rec.start();
      setState('recording');
    } catch {
      setState('blocked');
    }
  };

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2 border-t pt-3 text-sm">
      <span className="text-muted-foreground">
        {line
          ? t.rich('source.repeatLine', {
            line: line.text.replace(/\s+/g, ' '),
            l: (c) => <bdi {...contentProps(languageCode)} className="font-medium text-foreground/80">“{c}”</bdi>,
          })
          : t('source.repeatAny')}
      </span>
      {state === 'recording' ? (
        <button type="button" className={`${chip} border-destructive/35 text-destructive`} onClick={() => recorder.current?.stop()}>
          <Square className="h-3.5 w-3.5" /> {t('source.stop')}
        </button>
      ) : (
        <button type="button" className={`${chip} bg-background hover:bg-muted`} onClick={start}>
          <Mic className="h-3.5 w-3.5" /> {t('source.recordYourself')}
        </button>
      )}
      {state === 'ready' && (
        <button type="button" className={`${chip} bg-background hover:bg-muted`} onClick={() => url.current && void new Audio(url.current).play()}>
          <Play className="h-3.5 w-3.5" /> {t('source.playMine')}
        </button>
      )}
      <span className="w-full text-xs text-muted-foreground">
        {state === 'blocked' ? t('source.micBlocked') : t('source.recordingPrivate')}
      </span>
    </div>
  );
};
