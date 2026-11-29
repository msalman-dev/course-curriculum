import React, { useCallback, useMemo, useState } from 'react';
import { CastNamesProvider } from '@/components/course-player/castNames';
import type { ChapterCompletion, LessonScreenDoc } from '@/types/course';
import type { StoryLessonItem } from '@/types';
import { PreviewCoursePlayer } from '../player/PreviewCoursePlayer';
import { ReviewDrawer } from './ReviewDrawer';
import { store } from './storage';
import { useLocaleSwitch } from './locale';
import { localizeScenario, localizeScreen } from '../proposed-screens/localize';

/* eslint-disable @typescript-eslint/no-explicit-any */

/** Lesson screens as the app serves them after import: one StoryLessonItem per screen, in order. */
const itemsOf = (lesson: any, support: string | null): StoryLessonItem[] =>
  (lesson.screens ?? []).map((raw: any) => localizeScreen(raw, support)).map((screen: any, position: number) => ({
    _id: screen.id,
    tree_node_id: lesson.id,
    position,
    item_model: 'LessonScreen',
    card_type_slug: screen.type,
    content: { _id: screen.id, external_id: screen.id, type: screen.type, payload: screen } satisfies Partial<LessonScreenDoc>,
  }));

/** The full-screen lesson route, like the app's (bare) /lesson/[nodeId]/study page. */
export const LessonRoute: React.FC<{
  lesson: any;
  characters: { id: string; name: string }[];
  chapterCompletion: ChapterCompletion | null;
  onExit: () => void;
}> = ({ lesson, characters, chapterCompletion, onExit }) => {
  const { support } = useLocaleSwitch();
  const items = useMemo(() => itemsOf(lesson, support), [lesson, support]);
  const scenarios = useMemo(() => (lesson.ai_scenarios ?? []).map((s: any) => localizeScenario(s, support)), [lesson, support]);
  const [screenId, setScreenId] = useState<string | null>(null);
  const onScreenChange = useCallback((id: string | null) => setScreenId(id), []);

  return (
    <>
      <CastNamesProvider characters={characters}>
        <PreviewCoursePlayer
          key={lesson.id}
          items={items}
          completion={lesson.completion ?? null}
          scenarios={scenarios}
          kind={lesson.kind}
          scoring={lesson.scoring}
          results={lesson.results}
          chapterCompletion={lesson.kind === 'checkpoint' ? chapterCompletion : null}
          onReview={() => undefined}
          onFinish={() => store.update((s) => void (s.finished[lesson.id] = true))}
          onExit={onExit}
          onScreenChange={onScreenChange}
        />
      </CastNamesProvider>
      <ReviewDrawer lesson={lesson} screenId={screenId} characters={characters} />
    </>
  );
};
