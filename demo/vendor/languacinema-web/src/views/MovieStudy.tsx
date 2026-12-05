'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from '@/lib/router';
import { api } from '@/lib/api';
import { resolveMovieVideoUrl } from '@/components/movies/videoPlayerAdapter';
import { WatchPage, type WatchItem } from '@/components/media/WatchPage';
import type { MediaSource } from '@/components/media/MediaSurface';
import type { Cue } from '@/types';

/** Watch a film line by line. */
export const MovieStudy: React.FC = () => {
  const { movieId } = useParams<{ movieId: string }>();
  const [item, setItem] = useState<WatchItem | null>(null);
  const [cues, setCues] = useState<Cue[]>([]);
  const [source, setSource] = useState<MediaSource | null>(null);
  const [sourceError, setSourceError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!movieId) return;
    let cancelled = false;
    setLoading(true);
    (async () => {
      try {
        const [movie, cueRes, url] = await Promise.all([
          api.getMovieById(movieId),
          api.getCues({ target_model: 'Movie', target_id: movieId, limit: 5000 }).catch(() => null),
          resolveMovieVideoUrl(movieId),
        ]);
        if (cancelled) return;
        setItem(movie.success && movie.data ? { title: movie.data.title, languageId: movie.data.target_language_id } : null);
        const list: Cue[] = cueRes?.success && cueRes.data ? cueRes.data.data || cueRes.data : [];
        setCues([...list].sort((a, b) => a.start - b.start));
        setSource(url ? { kind: 'file', url } : null);
        setSourceError(!url);
      } catch {
        if (!cancelled) setItem(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [movieId]);

  return (
    <WatchPage
      kind="movie"
      loading={loading}
      item={item}
      source={source}
      sourceError={sourceError}
      cues={cues}
      backHref="/movies"
      studyHref={`/movies/${movieId}/study`}
    />
  );
};
