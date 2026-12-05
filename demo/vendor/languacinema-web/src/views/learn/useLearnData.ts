'use client';

// Data hooks for the learning-engine screens (React Query; keys under 'learn').
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { learningApi } from '@/lib/learning/api';

export const learnKeys = {
  courses: ['learn', 'courses'] as const,
  course: (key: string) => ['learn', 'course', key] as const,
  media: ['learn', 'media'] as const,
  mediaLessons: (model: string, id: string) => ['learn', 'media', model, id] as const,
  summary: (deckId?: string) => ['learn', 'review-summary', deckId ?? 'all'] as const,
  decks: ['learn', 'decks'] as const,
  deck: (id: string) => ['learn', 'deck', id] as const,
  candidates: ['learn', 'candidates'] as const,
  settings: ['learn', 'settings'] as const,
};

/** The learner's target language code (the language their learning content is in). */
export function useTargetLanguage(): { code: string | null; id: string | null } {
  const { user } = useAuth();
  return { code: user?.target_language?.abbreviation?.toLowerCase() ?? null, id: user?.target_language_id ?? null };
}

export const useCourses = () => useQuery({ queryKey: learnKeys.courses, queryFn: learningApi.courses });
export const useCourse = (key: string) => useQuery({ queryKey: learnKeys.course(key), queryFn: () => learningApi.course(key) });
export const useMediaCatalog = () => useQuery({ queryKey: learnKeys.media, queryFn: learningApi.mediaCatalog });
export const useMediaLessons = (model: string, id: string) => useQuery({ queryKey: learnKeys.mediaLessons(model, id), queryFn: () => learningApi.mediaLessons(model, id) });
export const useReviewSummary = (deckId?: string) => useQuery({ queryKey: learnKeys.summary(deckId), queryFn: () => learningApi.reviewSummary(deckId), staleTime: 0 });
export const useDecks = () => useQuery({ queryKey: learnKeys.decks, queryFn: learningApi.decks });
export const useDeckItems = (id: string) => useQuery({ queryKey: learnKeys.deck(id), queryFn: () => learningApi.deckItems(id) });
export const useCandidates = () => useQuery({ queryKey: learnKeys.candidates, queryFn: () => learningApi.candidates('pending') });
export const useLearnSettings = () => useQuery({ queryKey: learnKeys.settings, queryFn: learningApi.settings });
