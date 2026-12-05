'use client';

import React from 'react';
import { useParams } from '@/lib/router';
import { PartStudy } from '@/components/study/PartStudy';

/** Study one part of a YouTube video (staged story lesson, authored cards, or its lines). */
export const YouTubeVideoPartsStudy: React.FC = () => {
  const { videoId, partId } = useParams<{ videoId: string; partId: string }>();
  if (!videoId || !partId) return null;
  return <PartStudy kind="youtube" mediaId={videoId} partId={partId} backHref={`/youtube/${videoId}/study`} />;
};
