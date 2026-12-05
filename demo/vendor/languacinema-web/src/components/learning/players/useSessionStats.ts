'use client';

import { useCallback, useRef, useState } from 'react';
import type { ActivityOutcome } from '@/lib/learning/types';
import type { SessionResult } from '@/types/progress';

const ANSWERED = new Set(['correct', 'near_miss', 'incorrect', 'unverified', 'self_rated']);

/** What the server recorded for the attempts of this session (each attempt's `reward`, summed). */
export interface RewardTally { xp: number; streakExtended: boolean; goalReached: boolean; attempts: number }
export const emptyTally = (): RewardTally => ({ xp: 0, streakExtended: false, goalReached: false, attempts: 0 });

/** Adds one attempt's server-recorded reward to the tally (an attempt seen twice, e.g. a replayed response, counts once). */
export function addReward(tally: RewardTally, outcome: Pick<ActivityOutcome, 'reward'>): RewardTally {
  const r = outcome.reward;
  if (!r) return tally;
  return { xp: tally.xp + r.xp, streakExtended: tally.streakExtended || r.streak_extended, goalReached: tally.goalReached || r.goal_reached_now, attempts: tally.attempts + 1 };
}

/**
 * Adds a server end-of-round result (a completion, a finished round, the day's summary) to the tally and
 * returns the session's result as the learner sees it: the latest totals, with the XP and the streak and goal
 * moments of the whole session. Every number comes from the server; nothing is counted on the client.
 */
export function settleSession(tally: RewardTally, server: SessionResult): { tally: RewardTally; shown: SessionResult } {
  const next: RewardTally = {
    ...tally,
    xp: tally.xp + server.xp_awarded,
    streakExtended: tally.streakExtended || server.streak_extended,
    goalReached: tally.goalReached || server.goal_reached_now,
  };
  return { tally: next, shown: { ...server, xp_awarded: next.xp, streak_extended: next.streakExtended, goal_reached_now: next.goalReached } };
}

/** A session's first-try score, its streak and its time (for the summary screen), and the server's rewards. */
export function useSessionStats() {
  const started = useRef<number | null>(null);
  const [stats, setStats] = useState({ correct: 0, total: 0, streak: 0 });
  const seen = useRef(new Set<string>());
  const tally = useRef<RewardTally>(emptyTally());
  const begin = useCallback(() => {
    if (started.current === null) started.current = Date.now();
  }, []);
  const record = useCallback((o: ActivityOutcome) => {
    if (!o.first_try || !ANSWERED.has(o.result)) return;
    setStats((s) => ({ correct: s.correct + (o.result === 'correct' ? 1 : 0), total: s.total + 1, streak: o.result === 'correct' ? s.streak + 1 : 0 }));
  }, []);
  /** Every server outcome (first tries and retries): its reward joins the tally once per attempt. */
  const reward = useCallback((o: ActivityOutcome) => {
    if (seen.current.has(o.attempt_id)) return;
    seen.current.add(o.attempt_id);
    tally.current = addReward(tally.current, o);
  }, []);
  /** Adds a server end-of-round result and returns the session's result to show (call from an event handler). */
  const settle = useCallback((server: SessionResult) => {
    const { tally: next, shown } = settleSession(tally.current, server);
    tally.current = next;
    return shown;
  }, []);
  /** Seconds since the session began (call from an event handler, not during render). */
  const seconds = useCallback(() => (started.current === null ? 0 : Math.round((Date.now() - started.current) / 1000)), []);
  return { ...stats, begin, record, reward, settle, seconds };
}
