'use client';

// /learn/lessons/:key — loads the lesson session and picks the player: staged media lessons step through their
// stages; course lessons and checkpoints play their steps in order. Only published lessons exist here.
import React, { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { PageSpinner } from '@/components/ui/Spinner';
import { ErrorPanel } from '@/components/learning/States';
import { LessonPlayer } from '@/components/learning/players/LessonPlayer';
import { StagedLessonPlayer } from '@/components/learning/players/StagedLessonPlayer';
import { asLearningError, learningApi } from '@/lib/learning/api';

/** Only paths inside the learning area are accepted as the way back. */
const safeBack = (from: string | undefined) => (from && /^\/learn(\/|$)/.test(from) ? from : '/learn');

export function LessonRunner({ lessonKey, from }: { lessonKey: string; from?: string }) {
  const queryClient = useQueryClient();
  // Each load issues fresh instances, so a session is fetched on purpose only (never on focus or reconnect).
  const [load, setLoad] = useState(0);
  const q = useQuery({
    queryKey: ['learn', 'lesson-session', lessonKey, load],
    queryFn: () => learningApi.lessonSession(lessonKey),
    staleTime: Infinity,
    gcTime: 0,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
  const back = safeBack(from);
  // Progress shown elsewhere (course page, review counts) changes while a lesson is played.
  useEffect(() => () => void queryClient.invalidateQueries({ queryKey: ['learn'] }), [queryClient]);

  if (q.error) return <div className="container max-w-xl py-10"><ErrorPanel error={asLearningError(q.error)} onRetry={() => setLoad((n) => n + 1)} /></div>;
  if (!q.data) return <PageSpinner />;
  return q.data.lesson.stages.length > 0
    ? <StagedLessonPlayer key={load} initial={q.data} backHref={back} />
    : <LessonPlayer key={load} session={q.data} backHref={back} onReload={() => setLoad((n) => n + 1)} />;
}
