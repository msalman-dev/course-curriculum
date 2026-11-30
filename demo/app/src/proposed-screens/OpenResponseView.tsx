import React, { useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Check, ClipboardCheck, Mic, Square } from 'lucide-react';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { speechLocaleFor } from '@/lib/course/contentLanguage';
import { cn } from '@/lib/utils';
import { AudioButton } from '@/components/course-player/LessonAudio';
import { Card, Feedback, RichText, ScreenTitle } from '@/components/course-player/ui';
import type { OpenResponseScreen } from './types';

/** watch_for patterns are authored regular expressions; a broken one is skipped, never shown. */
const matchesTip = (pattern: string, answer: string): boolean => {
  try {
    return new RegExp(pattern, 'iu').test(answer);
  } catch {
    return false;
  }
};

/**
 * Open response (proposed). The learner says or writes something of their own; there is no
 * single right answer, so nothing is marked wrong or right. After "Done" the answer is saved and
 * the learner sees: what they wrote; what worked (look_for, rule-based noticing); tips for common
 * slips (watch_for); a neutral "saved, not graded" note; a self-check with a count; and an example
 * to compare with, only when asked. Editing and resubmitting recomputes the notes. The screen never
 * blocks: the first submission unlocks Continue. It never shows a success state for submitting.
 *
 * Owner decisions for writing (L13, 30 Nov 2026):
 * - the learner's text is kept exactly as typed (case, punctuation, spelling, spaces, line breaks);
 *   the first submitted draft and the latest revision are both kept for this session
 *   (`data-writing-evidence`), never stored permanently;
 * - a submission is recorded as "submitted", never as "correct", once (revisions add no record);
 * - no "Saved" wording (nothing is stored): a neutral "Not graded" note;
 * - writing-only (`allow_speech: false`): a five-line box and "Review my writing";
 * - keyword support is shown as compact chips, one per line of the support text;
 * - optional Arabic for the checklist items and the closing text (`localizations.ar.checklist`,
 *   `localizations.ar.feedback_done`), resolved by localizeScreen like other support text;
 * - on focus, the box and its button are kept clear of the sticky Continue bar (keyboard open).
 */
export const OpenResponseView: React.FC<{
  screen: OpenResponseScreen;
  onResolved: (firstTryCorrect: boolean) => void;
  /** Records the screen as "submitted" (ungraded), instead of a right/wrong result. */
  onSubmitted?: () => void;
}> = ({ screen, onResolved, onSubmitted }) => {
  const t = useTranslations('lesson.answer');
  const tp = useTranslations('lessonPreview');
  const speech = useSpeechRecognition(speechLocaleFor(screen.id));
  const canSpeak = screen.allow_speech && speech.supported;
  const [draft, setDraft] = useState('');
  const [submitted, setSubmitted] = useState<string | null>(null);
  // The first submitted draft and the latest one, exactly as typed (this session only).
  const [evidence, setEvidence] = useState<{ first: string; latest: string; revisions: number } | null>(null);
  const writingOnly = !screen.allow_speech;
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [showModel, setShowModel] = useState(false);
  const [spoke, setSpoke] = useState(false);
  const resolved = useRef(false);

  const tips = useMemo(
    () => (submitted ? screen.watch_for.filter((tip) => matchesTip(tip.pattern, submitted)) : []),
    [submitted, screen.watch_for]
  );
  const worked = useMemo(
    () => (submitted ? (screen.look_for ?? []).filter((rule) => matchesTip(rule.pattern, submitted)) : []),
    [submitted, screen.look_for]
  );
  const checkedCount = Object.values(checked).filter(Boolean).length;

  const submit = () => {
    if (!draft.trim()) return; // empty or only spaces: nothing to submit
    setSubmitted(draft); // exactly as typed
    setEvidence((e) => (e ? { ...e, latest: draft, revisions: e.revisions + (draft === e.latest ? 0 : 1) } : { first: draft, latest: draft, revisions: 0 }));
    if (!resolved.current) {
      resolved.current = true;
      if (onSubmitted) onSubmitted();
      else onResolved(true);
    }
  };
  // Keyboard open: keep the box and its button above the sticky Continue bar.
  const keepClear = (el: HTMLElement | null) => {
    if (!el) return;
    window.setTimeout(() => el.closest('form')?.querySelector('button[type="submit"]')?.scrollIntoView({ block: 'nearest' }), 250);
  };

  const toggleMic = () => {
    if (speech.listening) speech.stop();
    else
      speech.start((text) => {
        setSpoke(true);
        setDraft((d) => (d.trim() ? `${d.trim()} ${text}` : text));
      });
  };

  return (
    <div className="space-y-5">
      <ScreenTitle>{screen.title}</ScreenTitle>
      {screen.situation && (
        <p dir="auto" className="text-lg text-muted-foreground">
          <RichText text={screen.situation} />
        </p>
      )}
      <p dir="auto" className="text-lg font-semibold text-foreground">
        <RichText text={screen.prompt} />
      </p>
      {screen.support?.text &&
        (screen.support.kind === 'keywords' ? (
          // Keywords as compact chips, one per line of the support text (never sentence frames).
          <ul data-content="" data-keywords="" className="flex flex-wrap gap-1.5">
            {screen.support.text
              .split('\n')
              .filter((k) => k.trim())
              .map((k, i) => (
                <li key={i} dir="auto" className="rounded-full border border-primary/25 bg-primary/5 px-3 py-1 text-sm font-medium text-primary">
                  {k}
                </li>
              ))}
          </ul>
        ) : (
          <div data-content="">
            <p className="inline-flex whitespace-pre-line rounded-xl border border-dashed border-primary/25 bg-primary/5 px-4 py-2 text-lg font-medium leading-relaxed text-primary">
              {screen.support.text}
            </p>
          </div>
        ))}
      {evidence && <div data-writing-evidence={JSON.stringify(evidence)} hidden />}

      {submitted === null ? (
        <form
          className="space-y-3 pt-2"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <label className="sr-only" htmlFor={`open-${screen.id}`}>
            {t('yourAnswer')}
          </label>
          <textarea
            id={`open-${screen.id}`}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={writingOnly ? 5 : 4}
            dir="ltr"
            autoCapitalize="sentences"
            onFocus={(e) => keepClear(e.currentTarget)}
            style={{ scrollMarginBottom: 'calc(8rem + env(safe-area-inset-bottom, 0px))' }}
            placeholder={tp('writePlaceholder')}
            className="block w-full resize-y rounded-2xl border border-input bg-card px-4 py-3 text-lg text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
          {speech.listening && speech.transcript && <p dir="auto" className="text-muted-foreground">“{speech.transcript}”</p>}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="submit"
              disabled={!draft.trim()}
              style={{ scrollMarginBottom: 'calc(7rem + env(safe-area-inset-bottom, 0px))' }}
              className="rounded-2xl bg-cinema px-5 py-2.5 font-semibold text-white transition hover:bg-cinema disabled:bg-muted disabled:text-muted-foreground/80"
            >
              {writingOnly ? tp('reviewMyWriting') : tp('done')}
            </button>
            {canSpeak && (
              <button
                type="button"
                onClick={toggleMic}
                aria-label={speech.listening ? t('stopRecording') : t('tapToSpeak')}
                className={cn(
                  'inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 font-semibold transition',
                  speech.listening ? 'bg-destructive text-white' : 'text-primary hover:bg-primary/5'
                )}
              >
                {speech.listening ? <Square className="h-4 w-4" aria-hidden /> : <Mic className="h-4 w-4" aria-hidden />}
                {speech.listening ? tp('stop') : tp('speak')}
              </button>
            )}
          </div>
          {speech.error && <p className="text-sm text-warning-ink">{t('speechErrors.generic')}</p>}
        </form>
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">{t('youWrote')}</p>
          <Card data-content="" data-submitted-text="" className="whitespace-pre-wrap break-words text-lg text-foreground">
            {submitted}
          </Card>
          {/* Not graded: neutral, never the green "correct" state, and no "saved" claim (nothing is stored). */}
          <div dir="auto" role="status" className="flex items-start gap-3 rounded-2xl border border-border bg-muted/50 px-4 py-3 text-foreground/80">
            <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
            <div>
              <p className="font-semibold">{tp('notGraded')}</p>
              <p>
                <RichText text={screen.feedback_done} />
              </p>
              {spoke && <p className="mt-1 text-sm text-muted-foreground">{tp('speechWordsOnly')}</p>}
            </div>
          </div>
          {worked.length > 0 && (
            <Card className="space-y-2 border-success/30 bg-success/5">
              <p className="text-sm font-semibold text-success">{tp('whatWorked')}</p>
              <ul className="space-y-1">
                {worked.map((rule) => (
                  <li key={rule.pattern} dir="auto" className="flex items-start gap-2 text-foreground">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-success" aria-hidden />
                    <RichText text={rule.feedback} />
                  </li>
                ))}
              </ul>
            </Card>
          )}
          {tips.map((tip) => (
            <Feedback key={tip.pattern} tone="retry" message={tip.feedback} />
          ))}

          {screen.checklist.length > 0 && (
            <Card className="space-y-2">
              <p className="text-sm font-semibold text-muted-foreground">
                {tp('checkYourself')} · {tp('checkedCount', { done: checkedCount, total: screen.checklist.length })}
              </p>
              {screen.checklist.map((item, i) => (
                <label key={i} dir="auto" className="flex cursor-pointer items-start gap-3 text-foreground">
                  <input
                    type="checkbox"
                    checked={!!checked[i]}
                    onChange={(e) => setChecked((c) => ({ ...c, [i]: e.target.checked }))}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden
                    className={cn(
                      'mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border transition peer-focus-visible:ring-2 peer-focus-visible:ring-primary/50',
                      checked[i] ? 'border-success bg-success text-white' : 'border-input text-transparent'
                    )}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>
                    <RichText text={item} />
                  </span>
                </label>
              ))}
            </Card>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowModel((s) => !s)}
              className="rounded-2xl border border-border bg-card px-4 py-2.5 font-semibold text-foreground/80 transition hover:border-primary/35"
            >
              {showModel ? tp('hideExample') : tp('compareExample')}
            </button>
            <button
              type="button"
              onClick={() => {
                setDraft(submitted);
                setSubmitted(null);
                setShowModel(false);
              }}
              className="rounded-2xl px-4 py-2.5 font-semibold text-muted-foreground hover:bg-muted"
            >
              {tp('editAnswer')}
            </button>
          </div>
          {showModel && (
            <div data-content="" className="flex items-start gap-3 rounded-2xl bg-warning/5 px-4 py-3">
              <AudioButton audio={screen.model.audio} size="sm" label={screen.model.text} />
              <div>
                <p dir="auto" className="text-xs font-semibold uppercase tracking-wide text-warning-ink">{tp('anExample')}</p>
                <p className="whitespace-pre-line text-lg text-warning-ink">{screen.model.text}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
