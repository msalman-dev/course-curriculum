'use client';

import React, { useEffect, useState } from 'react';
import { Film } from 'lucide-react';
import { useParams } from '@/lib/router';
import { api } from '@/lib/api';
import { Badge } from '@/components/ui/Badge';
import { PartsPage, useMediaParts, type PartsHeader } from '@/components/media/PartsPage';

/** A film's study parts. */
export const MovieParts: React.FC = () => {
  const { movieId = '' } = useParams<{ movieId: string }>();
  const data = useMediaParts('Movie', movieId);
  const [header, setHeader] = useState<PartsHeader | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!movieId) return;
    setLoading(true);
    api
      .getMovieById(movieId)
      .then((res) => {
        const m = res.success ? res.data : null;
        setHeader(
          m
            ? {
                title: m.title,
                image: m.thumbnail_url,
                placeholderIcon: <Film />,
                languageId: m.target_language_id,
                facts: (
                  <>
                    {m.year ? <Badge variant="muted">{m.year}</Badge> : null}
                    {m.genre ? (
                      <Badge variant="muted" dir="auto">
                        {m.genre}
                      </Badge>
                    ) : null}
                  </>
                ),
              }
            : null
        );
      })
      .catch(() => setHeader(null))
      .finally(() => setLoading(false));
  }, [movieId]);

  return (
    <PartsPage
      kind="movie"
      targetModel="Movie"
      targetId={movieId}
      data={data}
      header={header}
      headerLoading={loading}
      backHref={`/movies/${movieId}/watch`}
      partHref={(id) => `/movies/${movieId}/study/${id}`}
      unassignedHref={`/movies/${movieId}/study/unassigned`}
    />
  );
};
