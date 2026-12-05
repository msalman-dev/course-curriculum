'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '@/lib/api';
import { isFeatureEnabled } from '@/lib/features';

export interface ContributionTerms {
  enabled: boolean;
  version: string;
}

let termsRequest: Promise<ContributionTerms | null> | null = null;

function fetchTerms(): Promise<ContributionTerms | null> {
  termsRequest ??= api
    .getContributionTerms()
    .then((r) => (r.success && r.data ? r.data : null))
    .catch(() => null)
    .then((terms) => {
      if (!terms) termsRequest = null; // try again on the next page
      return terms;
    });
  return termsRequest;
}

/**
 * The contributor terms when learners may send recordings: the web feature is on
 * (`pronunciationContributions` in lib/features.ts) AND the server says contributions are open.
 * Null otherwise, and every entry point stays hidden.
 */
export function useContributionTerms(): ContributionTerms | null {
  const featureOn = isFeatureEnabled('pronunciationContributions');
  const [terms, setTerms] = useState<ContributionTerms | null>(null);
  useEffect(() => {
    if (!featureOn) return;
    let live = true;
    void fetchTerms().then((t) => live && setTerms(t));
    return () => {
      live = false;
    };
  }, [featureOn]);
  return featureOn && terms?.enabled ? terms : null;
}

// ---- Recording in the browser -------------------------------------------------------------------

/** The server takes one short audio file of at most 2 MB. */
export const MAX_RECORDING_BYTES = 2 * 1024 * 1024;

const TYPES: Array<[string, string]> = [
  ['audio/webm;codecs=opus', 'webm'],
  ['audio/webm', 'webm'],
  ['audio/ogg;codecs=opus', 'ogg'],
  ['audio/mp4', 'm4a'],
];

export type RecorderState = 'idle' | 'starting' | 'recording' | 'recorded' | 'denied' | 'error';

/**
 * Records one take with the microphone (MediaRecorder), stopping by itself after `maxSeconds`.
 * The take stays in memory until it is sent; nothing is uploaded from here.
 */
export function useRecorder(maxSeconds: number) {
  const supported = typeof window !== 'undefined' && typeof MediaRecorder !== 'undefined' && !!navigator.mediaDevices?.getUserMedia;
  const [state, setState] = useState<RecorderState>('idle');
  const [take, setTake] = useState<{ blob: Blob; url: string; filename: string } | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const recorder = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const timer = useRef<number | null>(null);

  const release = useCallback(() => {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
  }, []);

  const stop = useCallback(() => {
    if (recorder.current?.state === 'recording') recorder.current.stop();
  }, []);

  const reset = useCallback(() => {
    stop();
    release();
    setTake((old) => {
      if (old) URL.revokeObjectURL(old.url);
      return null;
    });
    setElapsed(0);
    setState('idle');
  }, [release, stop]);

  const start = useCallback(async () => {
    if (!supported) return;
    reset();
    setState('starting');
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (e) {
      setState((e as { name?: string })?.name === 'NotAllowedError' ? 'denied' : 'error');
      return;
    }
    const [mimeType, ext] = TYPES.find(([type]) => MediaRecorder.isTypeSupported?.(type)) ?? ['', 'webm'];
    let rec: MediaRecorder;
    try {
      rec = new MediaRecorder(stream.current, mimeType ? { mimeType } : undefined);
    } catch {
      release();
      setState('error');
      return;
    }
    const chunks: Blob[] = [];
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    rec.onstop = () => {
      release();
      const type = rec.mimeType || mimeType || 'audio/webm';
      const blob = new Blob(chunks, { type });
      const extension = TYPES.find(([t]) => type.startsWith(t.split(';')[0]!))?.[1] ?? ext;
      setTake({ blob, url: URL.createObjectURL(blob), filename: `recording.${extension}` });
      setState('recorded');
    };
    recorder.current = rec;
    rec.start();
    setElapsed(0);
    setState('recording');
    const began = Date.now();
    timer.current = window.setInterval(() => {
      const s = (Date.now() - began) / 1000;
      setElapsed(s);
      if (s >= maxSeconds) stop();
    }, 200);
  }, [maxSeconds, release, reset, stop, supported]);

  // Stop the microphone and free the take when the component goes away.
  const takeRef = useRef(take);
  useEffect(() => {
    takeRef.current = take;
  }, [take]);
  useEffect(
    () => () => {
      if (recorder.current?.state === 'recording') {
        recorder.current.onstop = null;
        recorder.current.stop();
      }
      release();
      if (takeRef.current) URL.revokeObjectURL(takeRef.current.url);
    },
    [release]
  );

  return { supported, state, take, elapsed, start, stop, reset, tooLarge: !!take && take.blob.size > MAX_RECORDING_BYTES };
}

export type Recorder = ReturnType<typeof useRecorder>;
