// The learning engine's HTTP API (server/src/modules/learning/learning.routes.ts). Same origin and cookie
// session as the rest of the app (lib/api.ts). The server decides results, grades, progress and schedules.
import { isAxiosError } from 'axios';
import type { ActivityResponse } from '@languacinema/learning/contracts';
import { api } from '@/lib/api';
import type { SessionResult } from '@/types/progress';
import type {
  ActivityOutcome,
  ApiErrorDetails,
  CandidateView,
  CompleteResult,
  CourseDetail,
  CourseSummary,
  DeckItemView,
  DeckView,
  GameRoundSession,
  GradeResponse,
  LearningSettings,
  LessonCard,
  LessonSession,
  LineSession,
  MediaCatalogEntry,
  MediaSource,
  ReviewSession,
  ReviewSummary,
} from './types';

const http = () => api.http;
const data = <T>(p: Promise<{ data: { data: T } }>) => p.then((r) => r.data.data);

/** An API error with the server's code (`lesson_incomplete`, `source_empty`, `attempt_in_progress` …). */
export class LearningApiError extends Error {
  constructor(public status: number, public code: string | null, message: string, public details: ApiErrorDetails = {}) {
    super(message);
  }
}

export function asLearningError(err: unknown): LearningApiError {
  if (err instanceof LearningApiError) return err;
  if (isAxiosError(err)) {
    const body = err.response?.data as { message?: string; details?: ApiErrorDetails } | undefined;
    return new LearningApiError(err.response?.status ?? 0, body?.details?.code ?? null, body?.message ?? err.message, body?.details ?? {});
  }
  return new LearningApiError(0, null, err instanceof Error ? err.message : String(err));
}

const call = async <T>(p: Promise<{ data: { data: T } }>): Promise<T> => {
  try {
    return await data(p);
  } catch (err) {
    throw asLearningError(err);
  }
};

export const learningApi = {
  // Browsing
  courses: () => call<CourseSummary[]>(http().get('/learn/courses')),
  course: (key: string) => call<CourseDetail>(http().get(`/learn/courses/${encodeURIComponent(key)}`)),
  mediaCatalog: () => call<MediaCatalogEntry[]>(http().get('/learn/media')),
  mediaLessons: (model: string, id: string) => call<{ source: MediaSource; lessons: LessonCard[] }>(http().get(`/learn/media/${model}/${id}/lessons`)),

  // Lessons
  lessonSession: (key: string, stage?: string | null) => call<LessonSession>(http().get(`/lessons/${encodeURIComponent(key)}/session`, { params: stage ? { stage } : {} })),
  completeLesson: (key: string, stage?: string | null) => call<CompleteResult>(http().post(`/lessons/${encodeURIComponent(key)}/complete`, stage ? { stage } : {})),
  lineSession: (model: string, id: string, activity = 'dictation', limit = 10) => call<LineSession>(http().get(`/lines/${model}/${id}/session`, { params: { activity, limit } })),

  // Attempts and grades
  submitAttempt: (body: ActivityResponse) => call<ActivityOutcome>(http().post('/learning/attempts', body)),
  grade: (attemptId: string, grade: 1 | 2 | 3 | 4 | 'suggested') => call<GradeResponse>(http().post(`/learning/attempts/${attemptId}/grade`, { grade })),

  // Rewards (the server derives every XP point; the client only shows what it recorded)
  completeRound: (instanceId: string) => call<SessionResult>(http().post('/learning/rounds/complete', { instance_id: instanceId })),
  rewardSummary: () => call<SessionResult>(http().get('/learning/rewards/summary')),

  // Review
  reviewSummary: (deckId?: string) => call<ReviewSummary>(http().get('/review/summary', { params: deckId ? { deck_id: deckId } : {} })),
  reviewSession: (params: { limit?: number; deck_id?: string } = {}) => call<ReviewSession>(http().get('/review/session', { params })),
  createTasks: (body: { content: { kind: string; id: string }; practices: Array<{ activity: string; variant?: string }>; deck_id?: string }) =>
    call<{ results: Array<{ status: string; task_id?: string; reason?: string }> }>(http().post('/review/tasks', body)),
  setTaskStatus: (id: string, status: 'active' | 'suspended', opId: string) => call<unknown>(http().patch(`/review/tasks/${id}`, { status, op_id: opId })),
  resetTask: (id: string, opId: string) => call<unknown>(http().post(`/review/tasks/${id}/reset`, { op_id: opId })),
  retireTask: (id: string, opId: string) => call<unknown>(http().delete(`/review/tasks/${id}`, { params: { op_id: opId } })),
  candidates: (status: 'pending' | 'dismissed' = 'pending') => call<CandidateView[]>(http().get('/review/candidates', { params: { status } })),
  acceptCandidates: (ids: string[]) => call<{ results: Array<{ status: string }> }>(http().post('/review/candidates/accept', { ids })),
  dismissCandidates: (ids: string[]) => call<unknown>(http().post('/review/candidates/dismiss', { ids })),
  restoreCandidates: (ids: string[]) => call<unknown>(http().post('/review/candidates/restore', { ids })),

  // Decks and items
  decks: () => call<DeckView[]>(http().get('/decks')),
  createDeck: (name: string, languageId: string) => call<DeckView>(http().post('/decks', { name, language_id: languageId })),
  renameDeck: (id: string, name: string) => call<DeckView>(http().patch(`/decks/${id}`, { name })),
  archiveDeck: (id: string, archived: boolean) => call<DeckView>(http().patch(`/decks/${id}`, { archived })),
  deleteDeck: (id: string) => call<unknown>(http().delete(`/decks/${id}`)),
  deckItems: (id: string) => call<{ deck: DeckView; total: number; items: DeckItemView[] }>(http().get(`/decks/${id}/items`, { params: { limit: 200 } })),
  removeFromDeck: (id: string, taskIds: string[]) => call<unknown>(http().delete(`/decks/${id}/items`, { data: { task_ids: taskIds } })),
  createCustomItem: (body: { language_id: string; question: string; answer: string; deck_id?: string }) =>
    call<{ item: { _id: string }; task_id: string; deck_id: string }>(http().post('/custom-items', body)),
  markKnown: (content: { kind: string; id: string }) => call<unknown>(http().post('/known-items', { content })),
  unmarkKnown: (content: { kind: string; id: string }) => call<unknown>(http().delete('/known-items', { data: { content } })),

  // Settings and games
  settings: () => call<LearningSettings>(http().get('/me/learning-settings')),
  updateSettings: (patch: Partial<LearningSettings>) => call<LearningSettings>(http().patch('/me/learning-settings', patch)),
  gameRound: (slug: string, source?: string, mode?: string) =>
    call<GameRoundSession>(http().get(`/games/${slug}/round`, { params: { ...(source ? { source } : {}), ...(mode ? { mode } : {}) } })),
};
