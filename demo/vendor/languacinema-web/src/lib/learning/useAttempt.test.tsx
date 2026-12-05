// Attempt identity and retries (ARCHITECTURE.md §7.2): one client_attempt_id per answer, reused for every
// retry of the same answer after a network failure, never for a different answer or after a refusal.
import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LearningApiError, learningApi } from './api';
import { localVerdict, useAttempt } from './useAttempt';
import type { ActivityInstance, ActivityOutcome } from './types';

const instance = (over: Partial<ActivityInstance> = {}) => ({
  instance_id: 'ins_test0001', activity: 'choice_question', variant: 'text', feedback_mode: 'server_only',
  answer: { methods: ['choice'], preferred: 'choice', max_chars: 0 }, policy: { attempts: 'until_correct' },
  ...over,
}) as unknown as ActivityInstance;
const outcome = (id: string): ActivityOutcome => ({ attempt_id: id, result: 'correct', first_try: true, can_retry: false } as unknown as ActivityOutcome);
const choice = (id: string) => ({ method: 'choice' as const, value: { option_id: id } });

beforeEach(() => vi.useRealTimers());

describe('useAttempt: client_attempt_id', () => {
  it('a network failure is retried with the very same body, so the server stores the answer once', async () => {
    const sent: Array<{ client_attempt_id: string; value: unknown }> = [];
    vi.spyOn(learningApi, 'submitAttempt').mockImplementation(async (body) => {
      sent.push({ client_attempt_id: body.client_attempt_id, value: body.value });
      if (sent.length < 3) throw new LearningApiError(0, null, 'offline');
      return outcome('a1');
    });
    const { result } = renderHook(() => useAttempt(instance()));
    let got: ActivityOutcome | null = null;
    await act(async () => { got = await result.current.submit(choice('o1')); });
    expect(got).toEqual(outcome('a1'));
    expect(sent).toHaveLength(3);
    expect(new Set(sent.map((s) => s.client_attempt_id)).size).toBe(1);
    expect(result.current.error).toBeNull();
  });

  it('after the retries run out the answer stays unconfirmed: sending it again reuses its id; a different answer gets a new one', async () => {
    const ids: string[] = [];
    let fail = true;
    vi.spyOn(learningApi, 'submitAttempt').mockImplementation(async (body) => {
      ids.push(body.client_attempt_id);
      if (fail) throw new LearningApiError(503, null, 'unavailable');
      return outcome('a2');
    });
    const { result } = renderHook(() => useAttempt(instance()));
    await act(async () => { await result.current.submit(choice('o1')); });
    expect(result.current.error?.status).toBe(503);
    const first = ids[0]!;
    expect(ids.every((id) => id === first)).toBe(true);
    fail = false;
    await act(async () => { await result.current.submit(choice('o1')); });
    expect(ids.at(-1)).toBe(first);
    await act(async () => { await result.current.submit(choice('o2')); });
    expect(ids.at(-1)).not.toBe(first);
  }, 15_000);

  it('a refusal (4xx) is not retried and the next submission gets a new id', async () => {
    const ids: string[] = [];
    vi.spyOn(learningApi, 'submitAttempt').mockImplementation(async (body) => {
      ids.push(body.client_attempt_id);
      if (ids.length === 1) throw new LearningApiError(422, 'invalid_response', 'no');
      return outcome('a3');
    });
    const { result } = renderHook(() => useAttempt(instance()));
    await act(async () => { await result.current.submit(choice('o1')); });
    expect(ids).toHaveLength(1);
    expect(result.current.error?.code).toBe('invalid_response');
    await act(async () => { await result.current.submit(choice('o1')); });
    expect(ids).toHaveLength(2);
    expect(ids[1]).not.toBe(ids[0]);
  });

  it('"attempt in progress" (409) is transient: retried with the same id', async () => {
    const ids: string[] = [];
    vi.spyOn(learningApi, 'submitAttempt').mockImplementation(async (body) => {
      ids.push(body.client_attempt_id);
      if (ids.length === 1) throw new LearningApiError(409, 'attempt_in_progress', 'busy');
      return outcome('a4');
    });
    const { result } = renderHook(() => useAttempt(instance()));
    await act(async () => { await result.current.submit(choice('o1')); });
    expect(ids).toHaveLength(2);
    expect(ids[1]).toBe(ids[0]);
  });

  it('the submitting state covers the whole request', async () => {
    let release!: () => void;
    vi.spyOn(learningApi, 'submitAttempt').mockImplementation(() => new Promise((r) => { release = () => r(outcome('a5')); }));
    const { result } = renderHook(() => useAttempt(instance()));
    let pending!: Promise<unknown>;
    act(() => { pending = result.current.submit(choice('o1')); });
    expect(result.current.submitting).toBe(true);
    await act(async () => { release(); await pending; });
    expect(result.current.submitting).toBe(false);
  });
});

describe('localVerdict: instant feedback only where the server allows it', () => {
  const local = instance({ feedback_mode: 'local_then_confirm', local_key: { v: 1, expected: 'b', options: { correct: 'b', feedback: {} } } } as never);
  it('evaluates locally with the instance key in local_then_confirm', () => {
    expect(localVerdict(local, choice('b'))).toBe('correct');
    expect(localVerdict(local, choice('a'))).toBe('incorrect');
  });
  it('never evaluates (or reveals) a server_only instance', () => {
    expect(localVerdict(instance(), choice('b'))).toBeNull();
  });
});
