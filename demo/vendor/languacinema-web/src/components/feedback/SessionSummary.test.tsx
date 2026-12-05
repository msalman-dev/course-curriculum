// The end of a session shows the XP the server recorded (never a client estimate), and says so honestly
// when no result arrived.
import { act, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderIntl } from '@/test/intl';
import type { SessionResult } from '@/types/progress';
import { SessionSummary } from './SessionSummary';

const reward = (xp: number): SessionResult => ({
  xp_awarded: xp, xp_earned: xp, xp_total: 100 + xp, streak: 2, best_streak: 4, streak_extended: false,
  daily_goal: 15, daily_goal_progress: 3, goal_reached_now: false, achievements_unlocked: [],
});

describe('SessionSummary', () => {
  it('shows the server\'s XP', async () => {
    renderIntl(<SessionSummary correct={4} total={5} timeSpentSec={95} reward={reward(17)} />);
    expect(await screen.findByText('+17', {}, { timeout: 3000 })).toBeTruthy();
    expect(screen.getByText('1:35')).toBeTruthy();
  });

  it('waits for the server, then shows a dash rather than a made-up number', () => {
    vi.useFakeTimers();
    renderIntl(<SessionSummary correct={1} total={1} timeSpentSec={10} reward={null} />);
    expect(screen.getByText('…')).toBeTruthy();
    act(() => { vi.advanceTimersByTime(8000); });
    expect(screen.getByText('—')).toBeTruthy();
    vi.useRealTimers();
  });
});
