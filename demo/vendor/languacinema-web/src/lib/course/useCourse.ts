'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import type { Level, Tree, TreeNodeWithProgress, TreeRowWithProgress } from '@/types';

/** A course level that exists for the learner's language (a Tree), in level order. */
export interface CourseLevel {
  tree: Tree;
  level: Level;
}

const levelOf = (tree: Tree): Level | null => (typeof tree.level_id === 'object' ? tree.level_id : null);

/**
 * The course for the learner's current target language: the levels it actually has, and the
 * learner's own level. Language comes from the preferences context, so switching the
 * learning language in the header switches the course.
 */
export function useCourseLevels() {
  const { user } = useAuth();
  const { currentTarget } = useLanguagePrefs();
  const languageId = currentTarget?._id ?? user?.target_language_id ?? null;
  const query = useQuery({
    queryKey: ['course-levels', languageId],
    enabled: !!languageId,
    queryFn: async (): Promise<CourseLevel[]> => {
      const res = await api.getTrees({ language_id: languageId! });
      // One course per level: the first tree the API lists for it (as the course map always did).
      const byLevel = new Map<string, CourseLevel>();
      for (const tree of res.data ?? []) {
        const level = levelOf(tree);
        if (level && !byLevel.has(level._id)) byLevel.set(level._id, { tree, level });
      }
      return [...byLevel.values()].sort((a, b) => (a.level.position ?? 0) - (b.level.position ?? 0));
    },
    staleTime: 5 * 60_000,
  });
  const levels = query.data ?? [];
  const userLevel = levels.find((l) => l.level._id === user?.level_id) ?? levels[0] ?? null;
  return { ...query, languageId, levels, userLevel };
}

export interface CourseLesson extends TreeNodeWithProgress {
  row: TreeRowWithProgress;
  /** 1-based number across the whole level. */
  number: number;
}

/** One level's chapters with progress, plus the lesson to do next. */
export function useCourseTree(treeId: string | null | undefined) {
  return useQuery({
    queryKey: ['course-tree', treeId],
    enabled: !!treeId,
    queryFn: async () => {
      const res = await api.getTreeWithProgress(treeId!);
      const tree = res.data ?? null;
      const rows = (tree?.tree_rows ?? []).slice().sort((a, b) => a.position - b.position);
      let n = 0;
      const lessons: CourseLesson[] = rows.flatMap((row) =>
        row.tree_nodes
          .slice()
          .sort((a, b) => a.position - b.position)
          .map((node) => ({ ...node, row, number: ++n }))
      );
      // Next: the first lesson not finished and not locked. Everything done → null.
      const next = lessons.find((l) => !l.is_completed && !l.is_locked) ?? null;
      const completed = lessons.filter((l) => l.is_completed).length;
      return { tree, rows, lessons, next, completed, total: lessons.length };
    },
  });
}

/** The learner's next lesson in their own level: what "Continue" opens. */
export function useNextLesson() {
  const { userLevel, isLoading: levelsLoading } = useCourseLevels();
  const tree = useCourseTree(userLevel?.tree._id);
  return {
    level: userLevel,
    next: tree.data?.next ?? null,
    completed: tree.data?.completed ?? 0,
    total: tree.data?.total ?? 0,
    isLoading: levelsLoading || tree.isLoading,
  };
}

/** Estimated minutes for a lesson: authored when present, otherwise ~0.75 min per card. */
export const lessonMinutes = (lesson: Pick<TreeNodeWithProgress, 'estimated_minutes' | 'total_cards'>): number | null =>
  lesson.estimated_minutes ?? (lesson.total_cards > 0 ? Math.max(2, Math.round(lesson.total_cards * 0.75)) : null);
