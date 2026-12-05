// The XP a session shows is the server's: each attempt's recorded reward plus the server's end-of-session
// result. Nothing is counted on the client, and an attempt seen twice counts once.
import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { ActivityOutcome } from '@/lib/learning/types';
import type { SessionResult } from '@/types/progress';
import { addReward, emptyTally, settleSession, useSessionStats } from './useSessionStats';

const server = (over: Partial<SessionResult> = {}): SessionResult => ({
  xp_awarded: 10, xp_earned: 40, xp_total: 140, streak: 3, best_streak: 5, streak_extended: false,
  daily_goal: 15, daily_goal_progress: 9, goal_reached_now: false, achievements_unlocked: [], ...over,
});
const attempt = (id: string, xp: number, extra: Partial<NonNullable<ActivityOutcome['reward']>> = {}, over: Partial<ActivityOutcome> = {}) =>
  ({ attempt_id: id, result: 'correct', first_try: true, can_retry: false, reward: { xp, streak_extended: false, goal_reached_now: false, ...extra }, ...over }) as ActivityOutcome;

describe('reward tally', () => {
  it('adds what the server recorded per attempt; an outcome without a reward adds nothing', () => {
    let t = emptyTally();
    t = addReward(t, attempt('a', 2));
    t = addReward(t, attempt('b', 3, { streak_extended: true }));
    t = addReward(t, { reward: undefined });
    expect(t).toEqual({ xp: 5, streakExtended: true, goalReached: false, attempts: 2 });
  });

  it('settles with the server result: its totals, the session XP and the moments of the whole session', () => {
    const t = addReward(emptyTally(), attempt('a', 4, { goal_reached_now: true }));
    const { tally, shown } = settleSession(t, server({ xp_awarded: 10, streak_extended: true }));
    expect(shown.xp_awarded).toBe(14);
    expect(shown.xp_total).toBe(140);
    expect(shown.streak_extended).toBe(true);
    expect(shown.goal_reached_now).toBe(true);
    // A second round (a review in batches) adds its bonus to the same session.
    expect(settleSession(tally, server({ xp_awarded: 5 })).shown.xp_awarded).toBe(19);
  });
});

describe('useSessionStats', () => {
  it('counts a replayed outcome once, and shows the server XP', () => {
    const { result } = renderHook(() => useSessionStats());
    act(() => {
      result.current.reward(attempt('a', 2));
      result.current.reward(attempt('a', 2));
      result.current.reward(attempt('b', 0, {}, { result: 'incorrect' } as never));
    });
    expect(result.current.settle(server({ xp_awarded: 10 })).xp_awarded).toBe(12);
  });

  it('first-try score: correct and answered first tries only; viewed content is not an answer', () => {
    const { result } = renderHook(() => useSessionStats());
    act(() => {
      result.current.record(attempt('a', 2));
      result.current.record(attempt('b', 0, {}, { result: 'incorrect' } as never));
      result.current.record(attempt('c', 0, {}, { result: 'viewed' } as never));
      result.current.record(attempt('d', 0, {}, { first_try: false } as never));
    });
    expect([result.current.correct, result.current.total, result.current.streak]).toEqual([1, 2, 0]);
  });
});
