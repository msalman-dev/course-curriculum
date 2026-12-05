'use client';

// Submitting answers (ARCHITECTURE.md §7.2, §7.3). Each answer gets one client_attempt_id; a network failure or
// "attempt in progress" is retried with the very same body, so the server stores it once (idempotency). With
// local_then_confirm the shared evaluator gives instant feedback from the instance's local key; the server's
// outcome always wins. server_only instances carry no key, so nothing is evaluated (or revealed) locally.
import { useCallback, useRef, useState } from 'react';
import type { ActivityResponse, AnswerMethod, ResponseValue, SupportUsed } from '@languacinema/learning/contracts';
import { evaluateAnswer, type AnswerKey } from '@languacinema/learning/evaluation';
import { asLearningError, learningApi, LearningApiError } from './api';
import type { ActivityInstance, ActivityOutcome } from './types';

const RETRIES = 3;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const uuid = () => (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now().toString(16)}-0000-4000-8000-${Math.random().toString(16).slice(2, 14).padEnd(12, '0')}`);

export interface Answer { method: AnswerMethod; value: ResponseValue; support?: SupportUsed[] }

/** The result shown before the server confirms (local_then_confirm only). */
export type LocalVerdict = 'correct' | 'near_miss' | 'incorrect' | null;

export function localVerdict(instance: ActivityInstance, answer: Answer): LocalVerdict {
  if (instance.feedback_mode !== 'local_then_confirm' || !instance.local_key) return null;
  try {
    const r = evaluateAnswer(instance.local_key as AnswerKey, answer.method, answer.value as never).result;
    return r === 'correct' || r === 'near_miss' || r === 'incorrect' ? r : null;
  } catch {
    return null;
  }
}

export function useAttempt(instance: ActivityInstance) {
  const shownAt = useRef(new Date());
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<LearningApiError | null>(null);
  const [local, setLocal] = useState<LocalVerdict>(null);
  // An answer the server hasn't confirmed (the network failed): sending the same answer again reuses its body,
  // client_attempt_id included, so a request that did arrive is never stored twice.
  const unconfirmed = useRef<{ answer: string; body: ActivityResponse } | null>(null);

  const submit = useCallback(async (answer: Answer): Promise<ActivityOutcome | null> => {
    setError(null);
    setSubmitting(true);
    setLocal(localVerdict(instance, answer));
    const answeredAt = new Date();
    const fingerprint = JSON.stringify([answer.method, answer.value, answer.support ?? []]);
    const body: ActivityResponse = unconfirmed.current?.answer === fingerprint ? unconfirmed.current.body : {
      instance_id: instance.instance_id,
      client_attempt_id: uuid(),
      method: answer.method,
      value: answer.value,
      support_used: answer.support ?? [],
      timing: { shown_at: shownAt.current.toISOString(), answered_at: answeredAt.toISOString(), active_ms: Math.max(0, answeredAt.getTime() - shownAt.current.getTime()) },
    };
    unconfirmed.current = { answer: fingerprint, body };
    try {
      for (let attempt = 0; ; attempt++) {
        try {
          const outcome = await learningApi.submitAttempt(body);
          unconfirmed.current = null;
          shownAt.current = new Date(); // a retry on the same instance is timed from now
          return outcome;
        } catch (err) {
          const e = asLearningError(err);
          const transient = e.status === 0 || e.status >= 500 || e.code === 'attempt_in_progress';
          if (!transient) unconfirmed.current = null; // refused: nothing was stored
          if (!transient || attempt >= RETRIES) throw e;
          await wait(400 * (attempt + 1));
        }
      }
    } catch (err) {
      setError(asLearningError(err));
      return null;
    } finally {
      setSubmitting(false);
      setLocal(null);
    }
  }, [instance]);

  return { submit, submitting, error, local };
}
