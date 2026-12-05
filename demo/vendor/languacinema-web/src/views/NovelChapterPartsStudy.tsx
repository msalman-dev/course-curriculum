'use client';

import React from 'react';
import { useParams } from '@/lib/router';
import { PartStudy } from '@/components/study/PartStudy';

/** Study one part of a novel chapter; its clips are the chapter's narration. */
export const NovelChapterPartsStudy: React.FC = () => {
  const { novelId, chapterId, partId } = useParams<{ novelId: string; chapterId: string; partId: string }>();
  if (!novelId || !chapterId || !partId) return null;
  return <PartStudy kind="novel" mediaId={chapterId} partId={partId} backHref={`/novels/${novelId}/chapters/${chapterId}/study`} />;
};
