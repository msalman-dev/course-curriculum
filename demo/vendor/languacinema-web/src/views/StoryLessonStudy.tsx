'use client';

import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useParams, useNavigate } from '@/lib/router';
import { StudyCardRunner } from '@/components/study/cards/StudyCardRunner';
import type { StudyCardItem } from '@/components/study/cards/types';
import { CoursePlayer } from '@/components/course-player/CoursePlayer';
import { CastNamesProvider } from '@/components/course-player/castNames';
import { hydrateExerciseItems } from '@/lib/study/hydrateExerciseItems';
import { api } from '@/lib/api';
import { Loading } from '@/components/common/Loading';
import { useAuth } from '@/contexts/AuthContext';
import { useReportSession } from '@/contexts/RewardsContext';
import type { StoryLessonItem, TreeNode } from '@/types';
import type { ChapterCompletion } from '@/types/course';

/**
 * Practice for one tree-node lesson. Lessons imported from authored course content
 * (every item is a LessonScreen) play in <CoursePlayer>; all other lessons use the
 * flashcard-style <StudyCardRunner> shared with part study. Either way this page only
 * loads the node's items and persists reviews against them.
 */
export const StoryLessonStudy: React.FC = () => {
  const { nodeId } = useParams<{ nodeId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const report = useReportSession();
  const t = useTranslations('lesson');

  const [items, setItems] = useState<StoryLessonItem[]>([]);
  const [node, setNode] = useState<TreeNode | null>(null);
  const [isScreenLesson, setIsScreenLesson] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!nodeId) return;
      setIsLoading(true);
      // Counts the attempt and creates the progress record (the course map opens lessons directly).
      void api.startTreeNode(nodeId).catch(() => undefined);
      try {
        const r = await api.getStoryLessonItems(nodeId);
        const base = r.success && r.data ? r.data : [];
        if (base.length && base.every((i) => i.item_model === 'LessonScreen')) {
          const nodeResponse = await api.getTreeNode(nodeId).catch(() => null);
          setNode(nodeResponse?.success && nodeResponse.data ? nodeResponse.data : null);
          setItems(base);
          setIsScreenLesson(true);
        } else {
          setItems(await hydrateExerciseItems(base as StudyCardItem[], user?.source_language_id) as StoryLessonItem[]);
        }
      } finally {
        setIsLoading(false);
      }
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodeId]);

  // Leaving goes back where the learner came from (Home or the course map); the map when opened directly.
  const backToLesson = () => (window.history.length > 1 ? navigate(-1) : navigate('/stories'));

  /** After a finished lesson: the next unfinished lesson in this level, else the course map. */
  const continueOn = async () => {
    const rowId = node ? (typeof node.tree_row_id === 'object' ? (node.tree_row_id as { _id: string })._id : node.tree_row_id) : null;
    if (rowId) {
      try {
        const row = (await api.getTreeRow(rowId)).data;
        const treeId = row ? (typeof row.tree_id === 'object' ? row.tree_id._id : row.tree_id) : null;
        if (!treeId) throw new Error('no tree');
        const tree = (await api.getTreeWithProgress(treeId)).data;
        const lessons = (tree?.tree_rows ?? [])
          .slice()
          .sort((a, b) => a.position - b.position)
          .flatMap((r) => r.tree_nodes.slice().sort((a, b) => a.position - b.position));
        const here = lessons.findIndex((l) => l._id === nodeId);
        const next = lessons.slice(here + 1).find((l) => !l.is_completed && !l.is_locked);
        if (next) {
          navigate(`/lesson/${next._id}/study`);
          return;
        }
      } catch {
        // Fall through to the course map.
      }
    }
    navigate('/stories');
  };

  if (isLoading) return <Loading label={t('loadingPractice')} />;

  if (isScreenLesson) {
    const chapterContent =
      node && typeof node.tree_row_id === 'object'
        ? (node.tree_row_id as unknown as { chapter_content?: { characters?: { id: string; name?: string }[] } }).chapter_content
        : undefined;
    return (
      // Speaker labels use the chapter cast's display names ("Frau Kaya"), not raw ids.
      <CastNamesProvider characters={chapterContent?.characters}>
      <CoursePlayer
        key={nodeId}
        items={items}
        completion={node?.lesson_content?.completion ?? null}
        scenarios={node?.lesson_content?.ai_scenarios ?? []}
        kind={node?.kind}
        scoring={node?.lesson_content?.scoring}
        results={node?.lesson_content?.results}
        chapterCompletion={
          node && typeof node.tree_row_id === 'object'
            ? ((node.tree_row_id as unknown as { chapter_content?: { completion?: ChapterCompletion } }).chapter_content?.completion ?? null)
            : null
        }
        // The latest checkpoint result replaces the stored one (D12); it never locks the next chapter (D17).
        onCheckpointResult={(result) =>
          void api.updateTreeNodeProgress(nodeId as string, { score: result.overallScore, mastery_state: result.state }).catch(() => undefined)
        }
        // Every screen counts towards lesson progress once passed; answered screens also
        // record whether the first attempt was right (D6).
        onReview={(item, firstTryCorrect) =>
          void api
            .submitStoryLessonItemReview(
              item._id,
              firstTryCorrect === null ? { difficulty: 'good' } : { difficulty: firstTryCorrect ? 'good' : 'hard', correct: firstTryCorrect }
            )
            .catch(() => undefined)
        }
        // The completion screen shows XP and streak itself, so only extras (goal, achievements) are announced.
        onFinish={async ({ timeSpentSec, correct, total, passed }) => {
          void api.updateTreeNodeProgress(nodeId as string, { time_spent: timeSpentSec }).catch(() => undefined);
          const isCheckpoint = node?.kind === 'checkpoint';
          return report(
            { time_spent: timeSpentSec, kind: isCheckpoint ? 'checkpoint' : 'lesson', correct, total, completed: true, passed: isCheckpoint ? passed : undefined },
            'extras'
          );
        }}
        // Leaving early still counts the minutes towards the streak and the daily goal.
        onLeave={({ timeSpentSec, correct, total }) => {
          void api.updateTreeNodeProgress(nodeId as string, { time_spent: timeSpentSec }).catch(() => undefined);
          void report({ time_spent: timeSpentSec, kind: node?.kind === 'checkpoint' ? 'checkpoint' : 'lesson', correct, total }, 'none');
        }}
        onExit={backToLesson}
        onContinue={() => void continueOn()}
      />
      </CastNamesProvider>
    );
  }

  return (
    <StudyCardRunner
      items={items as StudyCardItem[]}
      sourceLanguageId={user?.source_language_id}
      targetLanguageId={user?.target_language_id}
      speechLangAbbr={user?.target_language?.abbreviation}
      onGrade={(item, difficulty, correct) =>
        api.submitStoryLessonItemReview(item._id, { difficulty, correct }).then(() => undefined)
      }
      // Lesson progress is card-level: each review above already advanced it server-side,
      // so quitting mid-deck keeps what was studied. Only the session time is left to report.
      onFinish={({ timeSpentSec, goodCount, total }) => {
        void report({ time_spent: timeSpentSec, kind: 'lesson', correct: goodCount, total, completed: true });
        return api.updateTreeNodeProgress(nodeId as string, { time_spent: timeSpentSec }).then(() => undefined);
      }}
      onExit={backToLesson}
      backLabel={t('runner.backToLesson')}
    />
  );
};
