'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

// Browser speech recognition (Web Speech API) for one short utterance at a time.
// Browsers without it report `supported: false`; callers then offer typing instead (D13).

interface RecognitionResultList {
  length: number;
  [index: number]: { isFinal: boolean; 0: { transcript: string } };
}

interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results: RecognitionResultList }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

type RecognitionConstructor = new () => Recognition;

const getRecognition = (): RecognitionConstructor | null => {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionConstructor; webkitSpeechRecognition?: RecognitionConstructor };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
};

const ERROR_MESSAGES: Record<string, string> = {
  'not-allowed': 'Microphone access is blocked. Allow it in your browser, or type your answer.',
  'service-not-allowed': 'Microphone access is blocked. Allow it in your browser, or type your answer.',
  'no-speech': "We didn't hear anything. Try again.",
  'audio-capture': 'No microphone was found. You can type your answer.',
  network: 'Speech recognition needs an internet connection. You can type your answer.',
};

export function useSpeechRecognition(lang = 'en-GB') {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<Recognition | null>(null);
  const supported = getRecognition() !== null;

  useEffect(() => () => recognitionRef.current?.abort(), []);

  /** Starts listening; `onDone` receives the final transcript when the learner stops talking. */
  const start = useCallback(
    (onDone: (text: string) => void) => {
      const RecognitionImpl = getRecognition();
      if (!RecognitionImpl) return;
      recognitionRef.current?.abort();

      const recognition = new RecognitionImpl();
      recognition.lang = lang;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      let latest = '';
      recognition.onresult = (event) => {
        latest = Array.from({ length: event.results.length }, (_, i) => event.results[i]?.[0].transcript ?? '')
          .join(' ')
          .trim();
        setTranscript(latest);
      };
      recognition.onerror = (event) => {
        if (event.error !== 'aborted') setError(ERROR_MESSAGES[event.error] ?? 'Speech recognition failed. You can type your answer.');
      };
      recognition.onend = () => {
        setListening(false);
        if (recognitionRef.current === recognition) recognitionRef.current = null;
        if (latest) onDone(latest);
      };

      recognitionRef.current = recognition;
      setTranscript('');
      setError(null);
      recognition.start();
      setListening(true);
    },
    [lang]
  );

  const stop = useCallback(() => recognitionRef.current?.stop(), []);

  return { supported, listening, transcript, error, start, stop };
}
