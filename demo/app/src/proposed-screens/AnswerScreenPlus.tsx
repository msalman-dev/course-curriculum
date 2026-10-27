// PREVIEW FORK of LanguaCinema web/src/components/course-player/screens/AnswerScreen.tsx.
// Proposed player behaviour (no schema change), marked "PREVIEW":
//   1. Fill-in completion: when a text_input/speaking screen shows a frame with "___" and the answer
//      is accepted, the frame is shown completed with the learner's words highlighted, instead of
//      repeating "You wrote …".
//   2. Honest assessment mode: speaking and pronunciation screens say what was actually checked:
//      typed answers check the words only; spoken answers check the recognised words, not sound.
//      The mode is reported through onAttempt so a host can store it (the app should not record
//      pronunciation mastery from typed input).
import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Sparkles } from 'lucide-react';
import { classifyAnswer, normalizeAnswer, spellingNote, type AnswerResult } from '@/lib/course/answerPattern';
import { runtimeLanguageOf } from '@/lib/course/contentLanguage';
import type { AnswerScreenPayload } from '@/types/course';
import { AudioButton } from '@/components/course-player/LessonAudio';
import { useLessonAudio } from '@/components/course-player/lessonAudioContext';
import { useSpeakerName } from '@/components/course-player/castNames';
import { Card, Feedback, RichText, ScreenTitle } from '@/components/course-player/ui';
import { AnswerInput, type AnswerVia } from '@/components/course-player/screens/AnswerInput';

// Unlock Continue after an accepted answer, or after this many attempts so imperfect speech
// recognition never traps a learner on a practice screen (D13).
const ATTEMPTS_BEFORE_CONTINUE = 2;

interface Attempt {
  answer: string;
  via: AnswerVia;
  outcome: AnswerResult;
}

/**
 * PREVIEW: the frame with its blank filled in, for an accepted answer. If the learner typed just the
 * missing words, they go into the blank; if they typed the whole sentence, it is shown as written.
 * Returns null when the screen has no fill-in frame.
 */
const completedFrame = (frame: string | null | undefined, answer: string, language: 'en' | 'de'): { before: string; filled: string; after: string } | null => {
  if (!frame || !frame.includes('___')) return null;
  const [before = '', after = ''] = frame.split('___');
  // A blank holds a word or two; a longer answer is the learner's whole sentence.
  if (normalizeAnswer(answer, { language }).split(' ').length > 2) return { before: '', filled: answer.trim(), after: '' };
  return { before, filled: answer.trim().replace(/[.!?]$/, ''), after };
};

export const AnswerScreenPlus: React.FC<{
  screen: AnswerScreenPayload;
  onResolved: (firstTryCorrect: boolean) => void;
  /** PREVIEW: how each attempt was given (speech or typing), for honest progress records. */
  onAttempt?: (via: AnswerVia, accepted: boolean) => void;
}> = ({ screen, onResolved, onAttempt }) => {
  const t = useTranslations('lesson.answer');
  const tp = useTranslations('lessonPreview');
  const { play } = useLessonAudio();
  const speakerName = useSpeakerName();
  const listenOnly = screen.type === 'pronunciation' && !screen.record;
  const language = runtimeLanguageOf(screen.id);
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const attempts = useRef(0);
  const resolved = useRef(false);

  const resolve = (firstTryCorrect: boolean) => {
    if (resolved.current) return;
    resolved.current = true;
    onResolved(firstTryCorrect);
  };

  useEffect(() => {
    if (listenOnly) resolve(true);
    if (screen.type === 'speaking' && screen.partner) void play(screen.partner.audio);
    if (screen.type === 'text_input' && screen.stimulus?.audio) void play(screen.stimulus.audio);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submit = (answer: string, via: AnswerVia) => {
    const trimmed = answer.trim();
    if (!trimmed) return;
    attempts.current += 1;
    const outcome = classifyAnswer(trimmed, screen, { contractionSensitive: screen.contraction_sensitive === true, language });
    setAttempt({ answer: trimmed, via, outcome });
    onAttempt?.(via, outcome.result === 'accepted');
    if (outcome.result === 'accepted' || attempts.current >= ATTEMPTS_BEFORE_CONTINUE) {
      resolve(outcome.result === 'accepted' && attempts.current === 1);
    }
  };

  const accepted = attempt?.outcome.result === 'accepted';
  const successMessage = screen.type === 'pronunciation' ? screen.feedback_clear : screen.feedback_success;
  const feedbackMessage =
    attempt?.outcome.result === 'accepted'
      ? [successMessage, spellingNote(attempt.outcome.spelling)].filter(Boolean).join(' ')
      : attempt?.outcome.result === 'near_miss'
        ? attempt.outcome.feedback
        : screen.feedback_no_match;
  const frame = screen.type === 'pronunciation' ? null : screen.support?.kind === 'frame' ? screen.support.text : null;
  const filled = accepted && attempt ? completedFrame(frame, attempt.answer, language) : null;
  // PREVIEW: what this attempt actually checked.
  const modeNote =
    attempt && (screen.type === 'speaking' || screen.type === 'pronunciation')
      ? attempt.via === 'typing'
        ? tp('typedNotChecked')
        : tp('speechWordsOnly')
      : null;

  return (
    <div className="space-y-5">
      <ScreenTitle>{screen.title}</ScreenTitle>

      {screen.type === 'pronunciation' ? (
        <>
          <p dir="auto" className="text-slate-600">
            <RichText text={screen.instruction} />
          </p>
          <Card className="flex flex-col items-center gap-4 py-8 text-center">
            <p dir="ltr" className="text-3xl font-bold tracking-tight text-slate-900">
              <RichText text={screen.focus.marked_text} className="[&_strong]:text-blue-600" />
            </p>
            <AudioButton audio={screen.model.audio} size="lg" showSlow label={screen.model.text} />
          </Card>
          <p dir="auto" className="flex items-start gap-2 rounded-2xl bg-violet-50 px-4 py-3 text-violet-900">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <RichText text={screen.tip} />
          </p>
        </>
      ) : (
        <>
          {screen.type === 'speaking' && screen.situation && <p dir="auto" className="text-slate-600">{screen.situation}</p>}
          {screen.type === 'speaking' && screen.partner && (
            <Card className="flex items-center gap-4">
              <AudioButton audio={screen.partner.audio} label={t('says', { name: speakerName(screen.partner.audio.speaker) })} />
              <div dir="ltr" className="min-w-0">
                <p className="text-sm font-medium text-slate-500">{speakerName(screen.partner.audio.speaker)}</p>
                <p className="text-lg font-semibold text-slate-900">“{screen.partner.audio.text}”</p>
              </div>
            </Card>
          )}
          {screen.type === 'text_input' && screen.stimulus?.audio && (
            <Card className="flex items-center gap-4">
              <AudioButton audio={screen.stimulus.audio} size="lg" showSlow label={t('theAudio')} />
              <p className="text-sm font-medium text-slate-500">{t('listenThenType')}</p>
            </Card>
          )}
          <p dir="auto" className="text-lg font-semibold text-slate-900">
            <RichText text={screen.prompt} />
          </p>
          {screen.support?.text && (
            <div dir="ltr">
              {/* PREVIEW: the frame shows completed once the answer is accepted. */}
              {filled ? (
                <p className="inline-flex rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-lg font-medium text-emerald-950">
                  <span>
                    {filled.before}
                    <strong className="rounded bg-emerald-200/70 px-1 font-bold text-emerald-900">{filled.filled}</strong>
                    {filled.after}
                  </span>
                </p>
              ) : (
                <p className="inline-flex rounded-xl border border-dashed border-blue-200 bg-blue-50 px-4 py-2 text-lg font-medium text-blue-900">
                  {screen.support.text}
                </p>
              )}
            </div>
          )}
          {screen.secondary_text && <p dir="auto" className="text-sm text-slate-500">{screen.secondary_text}</p>}
        </>
      )}

      {!listenOnly && !attempt && (
        <div className="pt-2">
          <AnswerInput
            inputId={`answer-${screen.id}`}
            contentId={screen.id}
            allowSpeech={screen.type !== 'text_input'}
            allowTyping={screen.type === 'text_input' || screen.type === 'pronunciation' || screen.text_fallback}
            onSubmit={submit}
          />
        </div>
      )}

      {attempt && (
        <div className="space-y-3">
          {!filled && (
            <p className="text-sm text-slate-500">
              {attempt.via === 'speech' ? t('youSaid') : t('youWrote')}{' '}
              <bdi dir="auto" className="font-medium text-slate-700">“{attempt.answer}”</bdi>
            </p>
          )}
          <Feedback tone={accepted ? 'correct' : 'retry'} message={feedbackMessage}>
            {!accepted && (
              <button type="button" onClick={() => setAttempt(null)} className="mt-2 block text-sm font-semibold text-amber-800 underline underline-offset-2">
                {t('tryAgain')}
              </button>
            )}
          </Feedback>
          {modeNote && <p dir="auto" className="text-sm text-slate-500">{modeNote}</p>}
        </div>
      )}
    </div>
  );
};
