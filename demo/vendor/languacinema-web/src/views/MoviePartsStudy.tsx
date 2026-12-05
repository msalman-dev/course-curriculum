'use client';

import React from 'react';
import { useParams } from '@/lib/router';
import { PartStudy } from '@/components/study/PartStudy';

/** Study one part of a movie (staged story lesson, authored cards, or its lines). */
export const MoviePartsStudy: React.FC = () => {
  const { movieId, partId } = useParams<{ movieId: string; partId: string }>();
  if (!movieId || !partId) return null;
  return <PartStudy kind="movie" mediaId={movieId} partId={partId} backHref={`/movies/${movieId}/study`} />;
};
