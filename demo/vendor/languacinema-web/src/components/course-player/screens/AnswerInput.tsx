'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Keyboard, Mic, Square } from 'lucide-react';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { speechLocaleFor } from '@/lib/course/contentLanguage';
import { cn } from '@/lib/utils';

export type AnswerVia = 'speech' | 'typing';

// useSpeechRecognition (shared hook) reports English sentences. Until it exposes error codes,
// its known messages map to translated ones here; anything else gets the generic message.
const SPEECH_ERROR_KEYS: Record<string, 'micBlocked' | 'noSpeech' | 'noMic' | 'offline'> = {
  'Microphone access is blocked. Allow it in your browser, or type your answer.': 'micBlocked',
  "We didn't hear anything. Try again.": 'noSpeech',
  'No microphone was found. You can type your answer.': 'noMic',
  'Speech recognition needs an internet connection. You can type your answer.': 'offline',
};

/**
 * How the learner gives an answer: the mic (with live transcript) or a text field. Browsers
 * without speech recognition always get the text field, so voice problems never block (D13).
 */
export const AnswerInput: React.FC<{
  inputId: string;
  /** Id of the screen being answered; its language prefix picks the speech locale ("DE-…" → de-DE). */
  contentId: string;
  allowSpeech: boolean;
  allowTyping: boolean;
  onSubmit: (answer: string, via: AnswerVia) => void;
}> = ({ inputId, contentId, allowSpeech, allowTyping, onSubmit }) => {
  const t = useTranslations('lesson.answer');
  const speech = useSpeechRecognition(speechLocaleFor(contentId));
  const speechErrorKey = speech.error ? SPEECH_ERROR_KEYS[speech.error] : undefined;
  const canSpeak = allowSpeech && speech.supported;
  const canType = allowTyping || !canSpeak;
  const [mode, setMode] = useState<AnswerVia>(canSpeak ? 'speech' : 'typing');
  const [typed, setTyped] = useState('');

  if (mode === 'speech') {
    return (
      <div className="flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={() => (speech.listening ? speech.stop() : speech.start((text) => onSubmit(text, 'speech')))}
          aria-label={speech.listening ? t('stopRecording') : t('tapToSpeak')}
          className={cn(
            'relative grid h-20 w-20 place-items-center rounded-full text-white shadow-lg transition',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
            speech.listening
              ? 'bg-destructive shadow-destructive/30 focus-visible:ring-destructive/50'
              : 'bg-primary shadow-primary/30 hover:bg-primary/90 focus-visible:ring-primary/50'
          )}
        >
          {speech.listening && <span className="absolute inset-0 animate-ping rounded-full bg-destructive/40" aria-hidden />}
          {speech.listening ? <Square className="h-7 w-7" aria-hidden /> : <Mic className="h-8 w-8" aria-hidden />}
        </button>
        <p className="text-sm font-medium text-muted-foreground" role="status">
          {speech.listening ? t('listeningTapToStop') : t('tapToSpeak')}
        </p>
        {speech.transcript && <p dir="auto" className="text-foreground/80">“{speech.transcript}”</p>}
        {speech.error && (
          <p className="text-center text-sm text-warning-ink">
            {speechErrorKey ? t(`speechErrors.${speechErrorKey}`) : t('speechErrors.generic')}
          </p>
        )}
        {canType && (
          <button type="button" onClick={() => setMode('typing')} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
            <Keyboard className="h-4 w-4" aria-hidden /> {t('typeInstead')}
          </button>
        )}
      </div>
    );
  }

  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(typed, 'typing');
      }}
    >
      <label className="sr-only" htmlFor={inputId}>
        {t('yourAnswer')}
      </label>
      <div className="flex gap-2">
        <input
          id={inputId}
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          autoComplete="off"
          autoCapitalize="sentences"
          data-content=""
          placeholder={t('typePlaceholder')}
          className="min-w-0 flex-1 rounded-2xl border border-input bg-card px-4 py-3 text-lg text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
        />
        <button
          type="submit"
          disabled={!typed.trim()}
          className="rounded-2xl bg-cinema px-5 font-semibold text-white transition hover:bg-cinema disabled:bg-muted disabled:text-muted-foreground/80"
        >
          {t('check')}
        </button>
      </div>
      {canSpeak && (
        <button type="button" onClick={() => setMode('speech')} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
          <Mic className="h-4 w-4" aria-hidden /> {t('speakInstead')}
        </button>
      )}
    </form>
  );
};
