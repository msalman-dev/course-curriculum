// The end of a review, game or line round: the server's round bonus when finished, otherwise the day's
// totals (no bonus); the client never sends counts.
import { describe, expect, it, vi } from 'vitest';
import { LearningApiError, learningApi } from '@/lib/learning/api';
import type { SessionResult } from '@/types/progress';
import { roundReward } from './serverReward';

const result = (xp: number) => ({ xp_awarded: xp } as SessionResult);

describe('roundReward', () => {
  it('claims the round by one of its instances', async () => {
    const claim = vi.spyOn(learningApi, 'completeRound').mockResolvedValue(result(5));
    const summary = vi.spyOn(learningApi, 'rewardSummary').mockResolvedValue(result(0));
    expect(await roundReward('ins_abc12345')).toEqual(result(5));
    expect(claim).toHaveBeenCalledWith('ins_abc12345');
    expect(summary).not.toHaveBeenCalled();
  });
  it('an unfinished round (409) shows the day\'s totals without a bonus', async () => {
    vi.spyOn(learningApi, 'completeRound').mockRejectedValue(new LearningApiError(409, 'round_unfinished', 'finish first'));
    vi.spyOn(learningApi, 'rewardSummary').mockResolvedValue(result(0));
    expect(await roundReward('ins_abc12345')).toEqual(result(0));
  });
  it('another failure also falls back to the summary; when everything fails there is no result, not an invented one', async () => {
    vi.spyOn(learningApi, 'completeRound').mockRejectedValue(new LearningApiError(0, null, 'offline'));
    vi.spyOn(learningApi, 'rewardSummary').mockRejectedValue(new LearningApiError(0, null, 'offline'));
    expect(await roundReward('ins_abc12345')).toBeNull();
  });
  it('no instance (an empty round): the summary only', async () => {
    const claim = vi.spyOn(learningApi, 'completeRound');
    vi.spyOn(learningApi, 'rewardSummary').mockResolvedValue(result(0));
    expect(await roundReward(undefined)).toEqual(result(0));
    expect(claim).not.toHaveBeenCalled();
  });
});
