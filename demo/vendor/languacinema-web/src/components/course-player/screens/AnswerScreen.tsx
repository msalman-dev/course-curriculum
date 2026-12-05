'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Sparkles } from 'lucide-react';
import { classifyAnswer, spellingNote, type AnswerResult } from '@/lib/course/answerPattern';
import { runtimeLanguageOf } from '@/lib/course/contentLanguage';
import type { AnswerScreenPayload } from '@/types/course';
import { AudioButton } from '../LessonAudio';
import { useLessonAudio } from '../lessonAudioContext';
import { useSpeakerName } from '../castNames';
import { Card, Feedback, RichText, ScreenTitle } from '../ui';
import { AnswerInput, type AnswerVia } from './AnswerInput';

// Unlock Continue after an accepted answer, or after this many attempts so imperfect speech
// recognition never traps a learner on a practice screen (D13).
const ATTEMPTS_BEFORE_CONTINUE = 2;

interface Attempt {
  answer: string;
  via: AnswerVia;
  outcome: AnswerResult;
}

/** Speaking (C-11), typed answer, and listen-and-repeat pronunciation (C-08) screens. */
export const AnswerScreen: React.FC<{ screen: AnswerScreenPayload; onResolved: (firstTryCorrect: boolean) => void }> = ({
  screen,
  onResolved,
}) => {
  const t = useTranslations('lesson.answer');
  const { play, autoplay } = useLessonAudio();
  const speakerName = useSpeakerName();
  const listenOnly = screen.type === 'pronunciation' && !screen.record;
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
    if (autoplay && screen.type === 'speaking' && screen.partner) void play(screen.partner.audio);
    if (autoplay && screen.type === 'text_input' && screen.stimulus?.audio) void play(screen.stimulus.audio);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submit = (answer: string, via: AnswerVia) => {
    const trimmed = answer.trim();
    if (!trimmed) return;
    attempts.current += 1;
    const outcome = classifyAnswer(trimmed, screen, {
      contractionSensitive: screen.contraction_sensitive === true,
      language: runtimeLanguageOf(screen.id),
    });
    setAttempt({ answer: trimmed, via, outcome });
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

  return (
    <div className="space-y-5">
      <ScreenTitle>{screen.title}</ScreenTitle>

      {screen.type === 'pronunciation' ? (
        <>
          <p dir="auto" className="text-muted-foreground">{screen.instruction}</p>
          <Card className="flex flex-col items-center gap-4 py-8 text-center">
            <p data-content="" className="text-3xl font-bold tracking-tight text-foreground">
              <RichText text={screen.focus.marked_text} className="[&_strong]:text-primary" />
            </p>
            <AudioButton audio={screen.model.audio} size="lg" showSlow label={screen.model.text} />
          </Card>
          <p dir="auto" className="flex items-start gap-2 rounded-2xl bg-primary/5 px-4 py-3 text-primary">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <RichText text={screen.tip} />
          </p>
        </>
      ) : (
        <>
          {screen.type === 'speaking' && screen.situation && <p dir="auto" className="text-muted-foreground">{screen.situation}</p>}
          {screen.type === 'speaking' && screen.partner && (
            <Card className="flex items-center gap-4">
              <AudioButton audio={screen.partner.audio} label={t('says', { name: speakerName(screen.partner.audio.speaker) })} />
              <div data-content="" className="min-w-0">
                <p className="text-sm font-medium text-muted-foreground">{speakerName(screen.partner.audio.speaker)}</p>
                <p className="text-lg font-semibold text-foreground">“{screen.partner.audio.text}”</p>
              </div>
            </Card>
          )}
          {screen.type === 'text_input' && screen.stimulus?.audio && (
            <Card className="flex items-center gap-4">
              <AudioButton audio={screen.stimulus.audio} size="lg" showSlow label={t('theAudio')} />
              <p className="text-sm font-medium text-muted-foreground">{t('listenThenType')}</p>
            </Card>
          )}
          <p dir="auto" className="text-lg font-semibold text-foreground">
            <RichText text={screen.prompt} />
          </p>
          {screen.support?.text && (
            <div data-content="">
              <p className="inline-flex rounded-xl border border-dashed border-primary/25 bg-primary/5 px-4 py-2 text-lg font-medium text-primary">
                {screen.support.text}
              </p>
            </div>
          )}
          {screen.secondary_text && <p dir="auto" className="text-sm text-muted-foreground">{screen.secondary_text}</p>}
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
          <p className="text-sm text-muted-foreground">
            {attempt.via === 'speech' ? t('youSaid') : t('youWrote')}{' '}
            <bdi dir="auto" className="font-medium text-foreground/80">“{attempt.answer}”</bdi>
          </p>
          <Feedback tone={accepted ? 'correct' : 'retry'} message={feedbackMessage}>
            {!accepted && (
              <button type="button" onClick={() => setAttempt(null)} className="mt-2 block text-sm font-semibold text-warning-ink underline underline-offset-2">
                {t('tryAgain')}
              </button>
            )}
          </Feedback>
        </div>
      )}
    </div>
  );
};
