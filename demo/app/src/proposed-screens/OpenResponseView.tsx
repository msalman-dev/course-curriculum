import React, { useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Check, Mic, Square } from 'lucide-react';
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
 * single right answer, so nothing is marked wrong. After "Done" they see what they wrote,
 * targeted tips for common slips (watch_for), an encouraging note, an optional self-check and an
 * example to compare with. The screen never blocks: the first submission unlocks Continue.
 */
export const OpenResponseView: React.FC<{ screen: OpenResponseScreen; onResolved: (firstTryCorrect: boolean) => void }> = ({ screen, onResolved }) => {
  const t = useTranslations('lesson.answer');
  const tp = useTranslations('lessonPreview');
  const speech = useSpeechRecognition(speechLocaleFor(screen.id));
  const canSpeak = screen.allow_speech && speech.supported;
  const [draft, setDraft] = useState('');
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [showModel, setShowModel] = useState(false);
  const resolved = useRef(false);

  const tips = useMemo(
    () => (submitted ? screen.watch_for.filter((tip) => matchesTip(tip.pattern, submitted)) : []),
    [submitted, screen.watch_for]
  );

  const submit = () => {
    const answer = draft.trim();
    if (!answer) return;
    setSubmitted(answer);
    if (!resolved.current) {
      resolved.current = true;
      onResolved(true);
    }
  };

  const toggleMic = () => {
    if (speech.listening) speech.stop();
    else speech.start((text) => setDraft((d) => (d.trim() ? `${d.trim()} ${text}` : text)));
  };

  return (
    <div className="space-y-5">
      <ScreenTitle>{screen.title}</ScreenTitle>
      {screen.situation && (
        <p dir="auto" className="text-lg text-slate-600">
          <RichText text={screen.situation} />
        </p>
      )}
      <p dir="auto" className="text-lg font-semibold text-slate-900">
        <RichText text={screen.prompt} />
      </p>
      {screen.support?.text && (
        <div dir="ltr">
          <p className="inline-flex whitespace-pre-line rounded-xl border border-dashed border-blue-200 bg-blue-50 px-4 py-2 text-lg font-medium leading-relaxed text-blue-900">
            {screen.support.text}
          </p>
        </div>
      )}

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
            rows={4}
            dir="ltr"
            autoCapitalize="sentences"
            placeholder={tp('writePlaceholder')}
            className="block w-full resize-y rounded-2xl border border-slate-300 bg-white px-4 py-3 text-lg text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
          {speech.listening && speech.transcript && <p dir="auto" className="text-slate-600">“{speech.transcript}”</p>}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="submit"
              disabled={!draft.trim()}
              className="rounded-2xl bg-slate-900 px-5 py-2.5 font-semibold text-white transition hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400"
            >
              {tp('done')}
            </button>
            {canSpeak && (
              <button
                type="button"
                onClick={toggleMic}
                aria-label={speech.listening ? t('stopRecording') : t('tapToSpeak')}
                className={cn(
                  'inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 font-semibold transition',
                  speech.listening ? 'bg-rose-500 text-white' : 'text-blue-600 hover:bg-blue-50'
                )}
              >
                {speech.listening ? <Square className="h-4 w-4" aria-hidden /> : <Mic className="h-4 w-4" aria-hidden />}
                {speech.listening ? tp('stop') : tp('speak')}
              </button>
            )}
          </div>
          {speech.error && <p className="text-sm text-amber-700">{t('speechErrors.generic')}</p>}
        </form>
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-slate-500">{t('youWrote')}</p>
          <Card dir="ltr" className="whitespace-pre-line text-lg text-slate-900">
            {submitted}
          </Card>
          {tips.map((tip) => (
            <Feedback key={tip.pattern} tone="retry" message={tip.feedback} />
          ))}
          <Feedback tone="correct" message={screen.feedback_done} />

          {screen.checklist.length > 0 && (
            <Card className="space-y-2">
              <p className="text-sm font-semibold text-slate-500">{tp('checkYourself')}</p>
              {screen.checklist.map((item, i) => (
                <label key={i} dir="auto" className="flex cursor-pointer items-start gap-3 text-slate-800">
                  <input
                    type="checkbox"
                    checked={!!checked[i]}
                    onChange={(e) => setChecked((c) => ({ ...c, [i]: e.target.checked }))}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden
                    className={cn(
                      'mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border transition peer-focus-visible:ring-2 peer-focus-visible:ring-blue-400',
                      checked[i] ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300 text-transparent'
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
              className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 font-semibold text-slate-700 transition hover:border-blue-300"
            >
              {showModel ? tp('hideExample') : tp('compareExample')}
            </button>
            <button
              type="button"
              onClick={() => {
                setDraft(submitted);
                setSubmitted(null);
              }}
              className="rounded-2xl px-4 py-2.5 font-semibold text-slate-600 hover:bg-slate-100"
            >
              {tp('editAnswer')}
            </button>
          </div>
          {showModel && (
            <div dir="ltr" className="flex items-start gap-3 rounded-2xl bg-amber-50 px-4 py-3">
              <AudioButton audio={screen.model.audio} size="sm" label={screen.model.text} />
              <div>
                <p dir="auto" className="text-xs font-semibold uppercase tracking-wide text-amber-700">{tp('anExample')}</p>
                <p className="whitespace-pre-line text-lg text-amber-950">{screen.model.text}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
