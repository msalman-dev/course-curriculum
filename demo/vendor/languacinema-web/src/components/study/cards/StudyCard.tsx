'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { BookOpen, Clapperboard, Loader2, Mic, Sparkles, Sprout, Square, Volume2 } from 'lucide-react';
import DOMPurify from 'dompurify';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Feedback } from '@/components/course-player/ui';
import { OptionButton, type OptionVisualState } from '@/components/course-player/primitives';
import { CueClipPlayer, isVisualClip, type CueClip } from '@/components/study/CueClipPlayer';
import { InsightSection, pickLocalizedSections } from '@/components/study/InsightSections';
import { PlayerAction } from '@/components/study/player/PlayerShell';
import { ProduceTask } from '@/components/study/staged/ProduceTask';
import { useFeedback } from '@/contexts/ExperienceContext';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { answerKey, contentProps, speechLocale } from '@/lib/languages';
import { cn } from '@/lib/utils';
import type { DisplayMedia, InsightSectionData, PartCard } from '@/types';
import { RevealMedia } from './RevealMedia';
import { useCardAudio, useCardBack } from './useCardAudio';
import { frontText, modeOf, pickSourceLang, shuffled, targetTextOf, type StudyCardItem } from './types';
import { mediaUrl } from '@/lib/config';

/** Insight types with their own badge label; any other type shows the generic "Insight" label. */
const INSIGHT_TYPES = ['grammar', 'pattern', 'idiom', 'cultural', 'tip', 'note'] as const;
type InsightType = (typeof INSIGHT_TYPES)[number];
const isInsightType = (type: unknown): type is InsightType => (INSIGHT_TYPES as readonly unknown[]).includes(type);

/** Item models the translate card can name in its badge. */
const MODEL_LABELS = ['Word', 'Sentence', 'Cue', 'Exercise'] as const;
type ModelLabel = (typeof MODEL_LABELS)[number];
const isModelLabel = (model: string): model is ModelLabel => (MODEL_LABELS as readonly string[]).includes(model);

/** Typed and spoken answers unlock Continue once right, or after this many tries (as in the course player). */
const ATTEMPTS_BEFORE_CONTINUE = 2;

export interface StudyCardProps {
  item: StudyCardItem;
  submitting: boolean;
  /** Move on from this card, with its grade. The only way forward; the runner owns what "advance" means.
   *  `correct` is the first try's result for checked answers, null for cards without one. */
  onGrade: (difficulty: 'hard' | 'good', outcome?: { correct: boolean | null }) => void;
  /** Called once, when a checked answer's first-try result is known (sounds, streak). */
  onAnswer?: (firstTryCorrect: boolean) => void;
  /** Inline inside a staged lesson screen. */
  embedded?: boolean;
  sourceLanguageId?: string;
  targetLanguageId?: string;
  /** Code of the language being learned (content direction, speech recognition, answer matching). */
  languageCode?: string;
  /** @deprecated alias of `languageCode`. */
  speechLangAbbr?: string;
}

const Surface: React.FC<React.PropsWithChildren<{ className?: string }>> = ({ children, className }) => (
  <section className={cn('rounded-3xl border border-border/80 bg-card p-5 shadow-sm sm:p-6', className)}>{children}</section>
);

const ModeBadge: React.FC<React.PropsWithChildren<{ icon?: React.ReactNode; tone?: 'primary' | 'success' }>> = ({ icon, tone = 'primary', children }) => (
  <span
    className={cn(
      'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset',
      tone === 'success' ? 'bg-success/10 text-success ring-success/20' : 'bg-primary/5 text-primary ring-primary/15'
    )}
  >
    {icon}
    {children}
  </span>
);

const AudioIconButton: React.FC<{ onClick: () => void; loading?: boolean; label: string; size?: 'md' | 'lg' }> = ({ onClick, loading, label, size = 'md' }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={loading}
    aria-label={label}
    className={cn(
      'grid shrink-0 place-items-center rounded-full bg-primary/10 text-primary transition hover:bg-primary/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:opacity-50',
      size === 'lg' ? 'h-24 w-24' : 'h-11 w-11'
    )}
  >
    {loading ? <Loader2 className={cn('animate-spin', size === 'lg' ? 'h-10 w-10' : 'h-5 w-5')} /> : <Volume2 className={size === 'lg' ? 'h-10 w-10' : 'h-5 w-5'} />}
  </button>
);

/**
 * One study card — the whole learner-facing surface for a single item, chosen by
 * `modeOf(item)`. All per-card state lives here, so the parent remounts it with
 * `key={item._id}` to move on. Every mode has exactly one way forward (its
 * <PlayerAction>), and a miss ("not yet") never moves on by itself.
 */
export const StudyCard: React.FC<StudyCardProps> = ({
  item,
  submitting,
  onGrade,
  onAnswer,
  sourceLanguageId,
  targetLanguageId,
  languageCode: languageCodeProp,
  speechLangAbbr,
}) => {
  const t = useTranslations('lesson.card');
  const ts = useTranslations('study');
  const feedback = useFeedback();
  const languageCode = languageCodeProp ?? speechLangAbbr;
  const content = contentProps(languageCode);
  const keyOf = (text: string) => answerKey(text, languageCode);
  const mode = modeOf(item);
  const target = targetTextOf(item);
  const rawInsightType: unknown = item.content?.type;
  const insightType: InsightType = isInsightType(rawInsightType) ? rawInsightType : 'note';

  const { loadingAudio, hasAudio, playAudio, playListenAudio } = useCardAudio(item, targetLanguageId);
  const { revealed, back, loadingBack, reveal } = useCardBack(item, sourceLanguageId);

  // The first checked attempt is reported once (streak, sound pitch).
  const answered = useRef(false);
  const [firstTry, setFirstTry] = useState<boolean | null>(null);
  const answer = (correct: boolean) => {
    if (answered.current) return;
    answered.current = true;
    setFirstTry(correct);
    onAnswer?.(correct);
  };

  // translate: self-check after the reveal
  const [knew, setKnew] = useState<boolean | null>(null);

  // pronounce
  const speech = useSpeechRecognition(speechLocale(languageCode));
  const [spoken, setSpoken] = useState<{ text: string; ok: boolean } | null>(null);
  const [speakAttempts, setSpeakAttempts] = useState(0);

  // reorder — the word pool is shuffled once, when the card mounts
  const [pool] = useState<string[]>(() => {
    if (modeOf(item) !== 'reorder') return [];
    const words = targetTextOf(item).split(/\s+/).filter(Boolean);
    const extra: string[] = item.content?.extra_words || [];
    return shuffled([...words, ...extra].map((w, i) => `${w}__${i}`));
  });
  const [selected, setSelected] = useState<string[]>([]);

  // typed answers (reorder / fill in the blank): attempts and the last result
  const [attempts, setAttempts] = useState(0);
  const [lastOk, setLastOk] = useState<boolean | null>(null);

  // choice questions: every pick stays marked; the first right pick resolves the card
  const [picks, setPicks] = useState<number[]>([]);

  const [fillValue, setFillValue] = useState('');

  // cue "listen first" cards: subtitles hidden → text → text + meaning
  const [cueSubs, setCueSubs] = useState<'none' | 'text' | 'meaning'>('none');

  // Comprehension cards show the meaning up front, so load it immediately.
  useEffect(() => {
    if (mode === 'comprehend') reveal();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Choice questions ──
  // Anchored questions ("from a word/sentence") derive the correct answer from the anchor's
  // target_text and the prompt from its localized translation; custom ones use stored fields.
  const mcqView = useMemo<{ options: string[]; correctIdx: number; prompt: string }>(() => {
    const c = item.content;
    if (!c) return { options: [], correctIdx: -1, prompt: '' };
    if (c.anchor) {
      const correct: string = c.anchor.target_text;
      const all = shuffled([correct, ...(c.options || [])]);
      // For listen & choose the audio is the prompt, so the translation stays hidden.
      const prompt =
        item.card_type_slug === 'listen_and_choose'
          ? c.prompt || ''
          : pickSourceLang(c.anchor.translations || [], sourceLanguageId) || c.prompt || '';
      return { options: all, correctIdx: all.indexOf(correct), prompt };
    }
    return { options: c.options || [], correctIdx: c.correct_index ?? -1, prompt: c.prompt || '' };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item]);
  const choiceDone = picks.includes(mcqView.correctIdx);
  const lastPick = picks.length ? picks[picks.length - 1]! : null;
  const pick = (i: number) => {
    if (choiceDone || picks.includes(i)) return;
    feedback.select();
    setPicks((p) => [...p, i]);
    if (picks.length === 0) answer(i === mcqView.correctIdx);
  };
  const optionState = (i: number): OptionVisualState =>
    picks.includes(i) ? (i === mcqView.correctIdx ? 'correct' : 'incorrect') : choiceDone ? 'muted' : 'idle';

  // ── Fill in the blank ──
  const fillBank = useMemo<string[]>(() => {
    if (mode !== 'fillblank') return [];
    const ans = item.content?.answer;
    const extras: string[] = item.content?.extra_words || [];
    if (!ans || extras.length === 0) return [];
    return shuffled([ans, ...extras]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item]);
  const fillAccepted = useMemo<string[]>(() => {
    const c = item.content;
    return [c?.answer, ...(c?.accepted_answers || [])].filter(Boolean).map((a: string) => keyOf(a));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item, languageCode]);

  // ── Reorder ──
  const requiredSlots = mode === 'reorder' ? target.split(/\s+/).filter(Boolean).length : 0;
  const built = selected.map((w) => w.split('__')[0]).join(' ');

  /** Reorder / fill in the blank: check the current answer. */
  const checkTyped = () => {
    const ok =
      mode === 'reorder'
        ? keyOf(built) === keyOf(target.split(/\s+/).filter(Boolean).join(' '))
        : !!fillValue.trim() && fillAccepted.includes(keyOf(fillValue));
    setAttempts((n) => n + 1);
    setLastOk(ok);
    answer(ok);
  };
  const retryTyped = () => {
    setLastOk(null);
    if (mode === 'reorder') setSelected([]);
    else setFillValue('');
  };
  const typedResolved = lastOk === true || (lastOk === false && attempts >= ATTEMPTS_BEFORE_CONTINUE);

  // ── Pronounce ──
  const startSpeaking = () => {
    setSpoken(null);
    speech.start((text) => {
      const ok = keyOf(text) === keyOf(target || frontText(item));
      setSpoken({ text, ok });
      setSpeakAttempts((n) => n + 1);
      answer(ok);
    });
  };
  const pronounceResolved = !speech.supported || spoken?.ok === true || speakAttempts >= ATTEMPTS_BEFORE_CONTINUE;

  // Insight cards: sanitized rich-text (allow media + youtube embeds).
  const insightHtml = useMemo<string>(() => {
    const html = item.content?.content;
    if (!html) return '';
    return DOMPurify.sanitize(html, {
      ADD_TAGS: ['iframe'],
      ADD_ATTR: ['allow', 'allowfullscreen', 'frameborder', 'target', 'controls', 'poster'],
    });
  }, [item]);

  const grade = (difficulty: 'hard' | 'good', correct: boolean | null) => onGrade(difficulty, { correct });
  const continueLabel = t('continue');
  const answerText = mode === 'reorder' ? target : item.content?.answer || '';

  // ── Open answer: the shared production task (model shown after a first "not yet"; nothing moves on by itself) ──
  if (mode === 'produce') {
    return (
      <Surface>
        <ProduceTask
          card={item as unknown as PartCard}
          languageCode={languageCode}
          onDone={(r) => {
            answer(r.correct === true && r.mode !== 'supported');
            onGrade(r.difficulty, { correct: r.correct ?? null });
          }}
        />
      </Surface>
    );
  }

  return (
    <>
      {/* ── TRANSLATE (flashcard: recall, reveal, say honestly whether you knew it) ── */}
      {mode === 'translate' && (
        <Surface className="text-center">
          <ModeBadge>{isModelLabel(item.item_model) ? t(`models.${item.item_model}`) : item.item_model}</ModeBadge>
          <div className="mt-5 flex items-center justify-center gap-3">
            <h1 {...content} className="text-3xl font-bold tracking-tight">{frontText(item)}</h1>
            {hasAudio && <AudioIconButton onClick={playAudio} loading={loadingAudio} label={t('playAudio')} />}
          </div>
          {revealed && (
            <div className="mt-6 animate-fade-up border-t pt-5">
              {loadingBack ? (
                <Loader2 className="mx-auto h-5 w-5 animate-spin text-primary" />
              ) : back ? (
                <p dir="auto" className="text-xl text-foreground/80">{back}</p>
              ) : (
                <p className="text-xl text-muted-foreground">{t('noTranslation')}</p>
              )}
              <p className="mt-6 text-sm font-semibold text-muted-foreground">{ts('card.didYouKnow')}</p>
              <div className="mt-3 grid grid-cols-2 gap-3" role="radiogroup" aria-label={ts('card.didYouKnow')}>
                {([false, true] as const).map((v) => (
                  <OptionButton
                    key={String(v)}
                    state={knew === v ? 'selected' : 'idle'}
                    onClick={() => {
                      if (knew !== null) return;
                      setKnew(v);
                      answer(v);
                    }}
                    disabled={knew !== null && knew !== v}
                  >
                    {v ? ts('card.knewIt') : ts('card.notYetChoice')}
                  </OptionButton>
                ))}
              </div>
              {knew !== null && (
                <div className="mt-4 text-start">
                  <Feedback tone={knew ? 'correct' : 'retry'} message={knew ? ts('card.knewItNote') : ts('card.notYetNote')} />
                </div>
              )}
            </div>
          )}
          {!revealed ? (
            <PlayerAction onClick={() => { feedback.reveal(); void reveal(); }}>{t('showAnswer')}</PlayerAction>
          ) : (
            <PlayerAction onClick={() => grade(knew ? 'good' : 'hard', knew)} disabled={knew === null} loading={submitting} tone={knew ? 'success' : 'default'}>
              {continueLabel}
            </PlayerAction>
          )}
        </Surface>
      )}

      {/* ── COMPREHEND (teaching card: the item with its meaning and audio) ── */}
      {mode === 'comprehend' && (
        <Surface className="p-0 sm:p-0 overflow-hidden">
          <div className="flex flex-col gap-6 p-6 text-start sm:flex-row sm:items-center sm:gap-8 sm:p-8">
            {(() => {
              // The item's published images and videos (DisplayMedia), in order: the first one shows.
              const mediaList = (item.content?.media || []) as DisplayMedia[];
              const visual = mediaList.find((m) => m.role === 'image' || m.role === 'video');
              if (!visual?.url) return null;
              return (
                <div className="mx-auto aspect-square w-full max-w-[18rem] shrink-0 overflow-hidden rounded-2xl bg-muted ring-1 ring-border sm:mx-0 sm:w-72">
                  <RevealMedia src={mediaUrl(visual.url)} isVideo={visual.role === 'video' || visual.mimeType?.startsWith('video/')} alt={frontText(item)} />
                </div>
              );
            })()}
            <div className="min-w-0 flex-1">
              {item.item_model === 'Word' ? (
                <ModeBadge tone="success" icon={<Sprout className="h-3.5 w-3.5" />}>{t('badge.newWord')}</ModeBadge>
              ) : (
                <ModeBadge icon={<Sparkles className="h-3.5 w-3.5" />}>{item.content?.kind === 'chunk' ? t('badge.newChunk') : t('badge.newPhrase')}</ModeBadge>
              )}
              <div className="mt-4 flex items-start gap-3">
                <h1 {...content} className="flex-1 text-balance text-3xl font-bold leading-tight tracking-tight text-start sm:text-4xl">{frontText(item)}</h1>
                {hasAudio && <AudioIconButton onClick={playAudio} loading={loadingAudio} label={t('playAudio')} />}
              </div>
              {item.content?.pronunciation && (
                <p dir="ltr" className="mt-2 font-mono text-base text-muted-foreground text-start">{item.content.pronunciation}</p>
              )}
              <div className="mt-5 border-t pt-4">
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{t('translation')}</p>
                {loadingBack ? (
                  <Loader2 className="h-5 w-5 animate-spin text-primary" />
                ) : back ? (
                  <p dir="auto" className="text-xl font-medium leading-snug text-foreground/90 sm:text-2xl">{back}</p>
                ) : (
                  <p className="text-xl text-muted-foreground">{t('noTranslation')}</p>
                )}
              </div>
            </div>
          </div>
          <PlayerAction onClick={() => grade('good', null)} loading={submitting}>{continueLabel}</PlayerAction>
        </Surface>
      )}

      {/* ── CUE (a line in context, with its clip) ── */}
      {mode === 'cue' && (() => {
        const clip = item.content?.clip as CueClip | undefined;
        // A clip window (whole scene) carries every line inside it; a plain cue is its own line.
        const lines: Array<{ text: string; translation: string | null }> = item.content?.scene_lines?.length
          ? (item.content.scene_lines as Array<{ text: string; translations?: Array<{ target_language_id: string; text: string }> }>).map((l) => ({
              text: l.text,
              translation: pickSourceLang(l.translations || [], sourceLanguageId),
            }))
          : [{ text: frontText(item), translation: pickSourceLang(item.content?.translations || [], sourceLanguageId) }];
        // "Listen first" cards hide the subtitles until the learner asks for them.
        const listenFirst = item.card_type_slug === 'cue_listen';
        const showText = !listenFirst || cueSubs !== 'none';
        const showMeaning = !listenFirst || cueSubs === 'meaning';
        return (
          <Surface className="flex flex-col items-center text-center">
            <ModeBadge icon={<Clapperboard className="h-3.5 w-3.5" />}>
              {listenFirst ? (item.content?.scene_lines?.length ? t('badge.watchScene') : t('badge.listen')) : t('badge.inContext')}
            </ModeBadge>
            {clip && (
              <div dir="ltr" className={cn('mx-auto mt-4 w-full overflow-hidden', isVisualClip(clip) ? 'aspect-video max-w-md rounded-2xl bg-cinema ring-1 ring-border' : 'max-w-md')}>
                <CueClipPlayer clip={clip} />
              </div>
            )}
            {showText && (
              <div className="mt-6 space-y-3">
                {lines.map((l, i) => (
                  <div key={i}>
                    <p {...content} className={cn('whitespace-pre-line text-balance font-bold leading-snug tracking-tight', lines.length > 1 ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl')}>
                      {l.text.replace(/\r/g, '')}
                    </p>
                    {showMeaning && l.translation && <p dir="auto" className="mt-1 text-base font-medium text-muted-foreground sm:text-lg">{l.translation}</p>}
                  </div>
                ))}
              </div>
            )}
            {listenFirst && cueSubs !== 'meaning' && (
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {cueSubs === 'none' && (
                  <Button variant="outline" size="sm" onClick={() => { feedback.reveal(); setCueSubs('text'); }}>{t('showSubtitles')}</Button>
                )}
                <Button variant="outline" size="sm" onClick={() => { feedback.reveal(); setCueSubs('meaning'); }}>{t('showMeaning')}</Button>
              </div>
            )}
            <PlayerAction onClick={() => grade('good', null)} loading={submitting}>{continueLabel}</PlayerAction>
          </Surface>
        );
      })()}

      {/* ── PRONOUNCE ── */}
      {mode === 'pronounce' && (
        <Surface className="text-center">
          <ModeBadge>{t('badge.pronounce')}</ModeBadge>
          <div className="mt-5 flex items-center justify-center gap-3">
            <h1 {...content} className="text-3xl font-bold tracking-tight">{target || frontText(item)}</h1>
            {hasAudio && <AudioIconButton onClick={playAudio} loading={loadingAudio} label={t('playAudio')} />}
          </div>
          {speech.supported ? (
            <div className="mt-6 flex flex-col items-center gap-3">
              {!spoken && (
                <>
                  <button
                    type="button"
                    onClick={() => (speech.listening ? speech.stop() : startSpeaking())}
                    aria-label={speech.listening ? t('stop') : t('speak')}
                    className={cn(
                      'relative grid h-20 w-20 place-items-center rounded-full text-white shadow-lg transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
                      speech.listening ? 'bg-destructive shadow-destructive/30' : 'bg-primary shadow-primary/30 hover:bg-primary/90'
                    )}
                  >
                    {speech.listening && <span className="absolute inset-0 animate-ping rounded-full bg-destructive/40 motion-reduce:hidden" aria-hidden />}
                    {speech.listening ? <Square className="h-7 w-7" aria-hidden /> : <Mic className="h-8 w-8" aria-hidden />}
                  </button>
                  <p className="text-sm font-medium text-muted-foreground" role="status">{speech.listening ? ts('card.listening') : t('speak')}</p>
                  {speech.transcript && <p {...content} className="text-foreground/80">“{speech.transcript}”</p>}
                </>
              )}
              {spoken && (
                <div className="w-full space-y-3 text-start">
                  <p className="text-sm text-muted-foreground">{ts('card.youSaid')} <bdi {...content} className="font-medium text-foreground/80">“{spoken.text}”</bdi></p>
                  <Feedback tone={spoken.ok ? 'correct' : 'retry'} message={spoken.ok ? t('pronounceGood') : ts('card.pronounceNotYet')}>
                    {!spoken.ok && (
                      <button type="button" onClick={() => setSpoken(null)} className="mt-2 block text-sm font-semibold text-warning-ink underline underline-offset-2">
                        {ts('card.tryAgain')}
                      </button>
                    )}
                  </Feedback>
                </div>
              )}
            </div>
          ) : (
            <p className="mt-6 text-sm text-muted-foreground">{ts('card.noSpeech')}</p>
          )}
          <PlayerAction
            onClick={() => grade(spoken?.ok ? 'good' : 'hard', speakAttempts > 0 ? firstTry : null)}
            disabled={!pronounceResolved}
            loading={submitting}
            tone={spoken?.ok ? 'success' : 'default'}
          >
            {continueLabel}
          </PlayerAction>
        </Surface>
      )}

      {/* ── REORDER ── */}
      {mode === 'reorder' && (
        <Surface>
          <ModeBadge>{t('badge.reorder')}</ModeBadge>
          {(item.content?.sentenceTranslation || item.content?.prompt) && (
            <p dir="auto" className="mt-4 text-lg font-semibold text-foreground">{item.content?.sentenceTranslation || item.content?.prompt}</p>
          )}
          <div {...content} className="mt-4 flex min-h-[3.5rem] flex-wrap justify-center gap-2 border-b pb-3">
            {selected.length === 0 && <span dir="auto" className="self-center text-sm text-muted-foreground">{t('tapWords')}</span>}
            {selected.map((w) => (
              <button key={w} type="button" onClick={() => lastOk === null && setSelected((s) => s.filter((x) => x !== w))} disabled={lastOk !== null}
                className="rounded-xl bg-primary/10 px-3 py-2 font-medium text-primary transition hover:bg-primary/15 disabled:opacity-80">
                {w.split('__')[0]}
              </button>
            ))}
          </div>
          <div {...content} className="mt-4 flex flex-wrap justify-center gap-2">
            {pool.filter((w) => !selected.includes(w)).map((w) => (
              <button key={w} type="button" data-tile onClick={() => { if (lastOk !== null) return; feedback.select(); setSelected((s) => [...s, w]); }} disabled={lastOk !== null}
                className="rounded-xl border-2 border-border bg-card px-3 py-2 font-medium transition hover:border-primary/40 hover:bg-primary/5 disabled:opacity-60">
                {w.split('__')[0]}
              </button>
            ))}
          </div>
          <TypedFeedback ok={lastOk} attempts={attempts} answer={answerText} explanation={item.content?.explanation} languageCode={languageCode} onRetry={retryTyped} />
          {!typedResolved ? (
            <PlayerAction onClick={checkTyped} disabled={lastOk !== null || selected.length < requiredSlots || requiredSlots === 0}>{t('check')}</PlayerAction>
          ) : (
            <PlayerAction onClick={() => grade(firstTry ? 'good' : 'hard', firstTry)} loading={submitting} tone={lastOk ? 'success' : 'default'}>{continueLabel}</PlayerAction>
          )}
        </Surface>
      )}

      {/* ── MULTIPLE CHOICE / TRUE-FALSE / LISTEN & CHOOSE: pick until right; the first pick is the score ── */}
      {mode === 'mcq' && (
        <Surface>
          <ModeBadge>{t('badge.question')}</ModeBadge>
          {item.card_type_slug === 'listen_and_choose' && (
            <div className="mt-5 flex justify-center">
              <AudioIconButton onClick={playListenAudio} loading={loadingAudio} label={t('playAudio')} size="lg" />
            </div>
          )}
          {mcqView.prompt && <h1 dir="auto" className="mt-4 whitespace-pre-line text-xl font-bold leading-snug sm:text-2xl">{mcqView.prompt}</h1>}
          <div className="mt-5 space-y-3" role="group" aria-label={ts('card.options')}>
            {mcqView.options.map((opt, i) => (
              <OptionButton key={i} state={optionState(i)} onClick={() => pick(i)} disabled={choiceDone || picks.includes(i)}>
                {opt}
              </OptionButton>
            ))}
          </div>
          {lastPick !== null && (
            <div className="mt-5">
              <Feedback
                tone={lastPick === mcqView.correctIdx ? 'correct' : 'retry'}
                message={lastPick === mcqView.correctIdx ? t('correct') : ts('card.pickAgain')}
              >
                {choiceDone && item.content?.explanation && <p dir="auto" className="mt-1 text-sm text-muted-foreground">{item.content.explanation}</p>}
              </Feedback>
            </div>
          )}
          <PlayerAction onClick={() => grade(firstTry ? 'good' : 'hard', firstTry)} disabled={!choiceDone} loading={submitting} tone={choiceDone && firstTry ? 'success' : 'default'}>
            {continueLabel}
          </PlayerAction>
        </Surface>
      )}

      {/* ── FILL IN THE BLANK ── */}
      {mode === 'fillblank' && (
        <Surface>
          <ModeBadge>{t('badge.fillBlank')}</ModeBadge>
          <p {...content} className="mt-4 text-xl font-semibold leading-relaxed sm:text-2xl text-start">
            {(() => {
              const parts = String(item.content?.prompt || '').split(/_{2,}|_/);
              const filled = typedResolved && !lastOk ? item.content?.answer || fillValue : fillValue;
              return (
                <>
                  {parts[0]}
                  <span
                    className={cn(
                      'mx-1 inline-block min-w-[3rem] border-b-2 px-2 align-middle',
                      !filled ? 'border-input text-transparent' : lastOk === true ? 'border-success text-success' : lastOk === false ? 'border-warning text-warning-ink' : 'border-primary text-primary'
                    )}
                  >
                    {filled || '···'}
                  </span>
                  {parts.slice(1).join(' ')}
                </>
              );
            })()}
          </p>
          {fillBank.length > 0 ? (
            <div {...content} className="mt-5 flex flex-wrap justify-center gap-2">
              {fillBank.map((w, i) => (
                <button
                  key={`${w}-${i}`}
                  type="button"
                  data-tile
                  disabled={lastOk !== null}
                  onClick={() => { feedback.select(); setFillValue(w); }}
                  className={cn(
                    'rounded-xl border-2 px-4 py-2 font-medium transition-colors',
                    fillValue === w ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-card hover:border-primary/40 hover:bg-primary/5'
                  )}
                >
                  {w}
                </button>
              ))}
            </div>
          ) : (
            <Input
              value={fillValue}
              disabled={lastOk !== null}
              placeholder={t('fillPlaceholder')}
              aria-label={t('fillPlaceholder')}
              {...content}
              autoComplete="off"
              className="mt-5 h-12 text-center text-lg"
              onChange={(e) => setFillValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && fillValue.trim() && lastOk === null) {
                  e.preventDefault();
                  checkTyped();
                }
              }}
            />
          )}
          <TypedFeedback ok={lastOk} attempts={attempts} answer={answerText} explanation={item.content?.explanation} languageCode={languageCode} onRetry={retryTyped} />
          {!typedResolved ? (
            <PlayerAction onClick={checkTyped} disabled={lastOk !== null || !fillValue.trim()}>{t('check')}</PlayerAction>
          ) : (
            <PlayerAction onClick={() => grade(firstTry ? 'good' : 'hard', firstTry)} loading={submitting} tone={lastOk ? 'success' : 'default'}>{continueLabel}</PlayerAction>
          )}
        </Surface>
      )}

      {/* ── INSIGHT / GRAMMAR / PATTERN (read-only teaching note) ── */}
      {mode === 'insight' && (() => {
        const c = item.content;
        // Localized sections (learner's source language) → base sections → legacy HTML.
        const sections: InsightSectionData[] = pickLocalizedSections(c?.translations, sourceLanguageId) || c?.sections || [];
        const type = c?.type as string | undefined;
        return (
          <Surface className="text-start">
            <ModeBadge>{t(`insightTypes.${insightType}`)}</ModeBadge>
            <div className="mb-4 mt-4 flex items-start gap-3">
              {(type === 'grammar' || type === 'pattern') && (
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <BookOpen className="h-5 w-5" />
                </span>
              )}
              {c?.title && <h1 dir="auto" className="text-2xl font-bold leading-tight">{c.title}</h1>}
            </div>
            {sections.length > 0 ? (
              <div className="space-y-4">
                {sections.map((s, i) => <InsightSection key={i} section={s} />)}
              </div>
            ) : (
              <div dir="auto" className="sentence-rich" dangerouslySetInnerHTML={{ __html: insightHtml }} />
            )}
            <PlayerAction onClick={() => grade('good', null)} loading={submitting}>{continueLabel}</PlayerAction>
          </Surface>
        );
      })()}
    </>
  );
};

/** Result of a typed / built answer: right, "not yet, try again", or (after two tries) the answer. */
const TypedFeedback: React.FC<{
  ok: boolean | null;
  attempts: number;
  answer: string;
  explanation?: string;
  languageCode?: string;
  onRetry: () => void;
}> = ({ ok, attempts, answer, explanation, onRetry }) => {
  const t = useTranslations('lesson.card');
  const ts = useTranslations('study');
  if (ok === null) return null;
  const showAnswer = !ok && attempts >= ATTEMPTS_BEFORE_CONTINUE;
  return (
    <div className="mt-5">
      <Feedback
        tone={ok ? 'correct' : 'retry'}
        message={ok ? t('correct') : showAnswer ? ts('card.answerIs', { answer }) : ts('card.notYetTryAgain')}
      >
        {!ok && !showAnswer && (
          <button type="button" onClick={onRetry} className="mt-2 block text-sm font-semibold text-warning-ink underline underline-offset-2">
            {ts('card.tryAgain')}
          </button>
        )}
        {(ok || showAnswer) && explanation && <p dir="auto" className="mt-1 text-sm text-muted-foreground">{explanation}</p>}
      </Feedback>
    </div>
  );
};
