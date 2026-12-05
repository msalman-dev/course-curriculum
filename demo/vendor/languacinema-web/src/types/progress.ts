// Learner progress and rewards, as returned by /dashboard (server: modules/users/dashboard.service.ts).

export type ActivityKind = 'lesson' | 'checkpoint' | 'film_part' | 'reading' | 'review' | 'game' | 'practice';

/** One study session. XP is awarded by the server from this. */
export interface SessionReport {
  time_spent: number; // seconds
  kind?: ActivityKind;
  correct?: number;
  total?: number;
  completed?: boolean;
  passed?: boolean;
  words_reviewed?: number;
  sentences_reviewed?: number;
}

export interface UnlockedAchievement {
  key: string;
  family: string;
  tier: number;
  threshold: number;
  unlocked_at: string;
}

export interface SessionResult {
  xp_awarded: number;
  xp_earned: number; // today
  xp_total: number;
  streak: number;
  best_streak: number;
  streak_extended: boolean;
  daily_goal: number;
  daily_goal_progress: number;
  goal_reached_now: boolean;
  achievements_unlocked: UnlockedAchievement[];
}

export interface LearnerStats {
  streak: number;
  best_streak: number;
  daily_goal: number;
  daily_goal_progress: number;
  daily_goal_percentage: number;
  words_learned: number;
  time_today_seconds: number;
  time_today_minutes: number;
  xp_today: number;
  xp_week: number;
  xp_total: number;
  lessons_completed: number;
  minutes_total: number;
  week: { date: string; active: boolean; minutes: number }[];
}

export interface AchievementProgress {
  key: string;
  family: string;
  tier: number;
  metric: string;
  threshold: number;
  value: number;
  unlocked_at: string | null;
}
