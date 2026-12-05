'use client';

// The end of a review, game or line-practice round: the server's round bonus when the round is finished,
// otherwise the day's totals without a bonus. The client never reports counts or XP (E5 closure §1).
import { asLearningError, learningApi } from '@/lib/learning/api';
import type { SessionResult } from '@/types/progress';

export async function roundReward(instanceId: string | undefined): Promise<SessionResult | null> {
  if (instanceId) {
    try {
      return await learningApi.completeRound(instanceId);
    } catch (err) {
      // An unfinished or all-skipped round earns no bonus: show the day's totals instead.
      if (asLearningError(err).status !== 409) return learningApi.rewardSummary().catch(() => null);
    }
  }
  return learningApi.rewardSummary().catch(() => null);
}
