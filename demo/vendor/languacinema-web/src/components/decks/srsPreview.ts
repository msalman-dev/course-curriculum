/**
 * What a grade will do to a card, shown on the Hard / Good buttons before the learner picks.
 * A dependency-free mirror of `server/src/shared/srs.ts` (the server decides; this only
 * previews). `server/src/shared/srs.sync.test.ts` checks both give the same results.
 */
export type ReviewDifficulty = 'hard' | 'good';

const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;
const HARD_INTERVAL_MS = 10 * MINUTE;
const GOOD_INTERVALS_MS = [1 * DAY, 3 * DAY, 7 * DAY, 14 * DAY, 30 * DAY];
const LEARNED_AFTER_GOOD_REVIEWS = 5;

export interface ReviewPreview {
  /** How long until the card is due again. */
  intervalMs: number;
  /** The card's rung on the Good ladder afterwards. */
  reviewCount: number;
  isLearned: boolean;
}

export function previewReview(difficulty: ReviewDifficulty, reviewCount: number, isLearned: boolean): ReviewPreview {
  const count = reviewCount || 0;
  if (difficulty === 'hard') {
    return { intervalMs: HARD_INTERVAL_MS, reviewCount: 1, isLearned: false };
  }
  const next = count + 1;
  const interval = GOOD_INTERVALS_MS[Math.min(count, GOOD_INTERVALS_MS.length - 1)] ?? GOOD_INTERVALS_MS[0]!;
  return { intervalMs: interval, reviewCount: next, isLearned: isLearned || next >= LEARNED_AFTER_GOOD_REVIEWS };
}

/** An interval as the unit and amount to show ("10 min", "3 days"). */
export function intervalParts(ms: number): { unit: 'minutes' | 'hours' | 'days'; count: number } {
  if (ms < 60 * MINUTE) return { unit: 'minutes', count: Math.round(ms / MINUTE) };
  if (ms < DAY) return { unit: 'hours', count: Math.round(ms / (60 * MINUTE)) };
  return { unit: 'days', count: Math.round(ms / DAY) };
}
