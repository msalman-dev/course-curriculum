'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from '@/lib/router';
import { api } from '@/lib/api';
import { WatchPage, type WatchItem } from '@/components/media/WatchPage';
import type { MediaSource } from '@/components/media/MediaSurface';
import { extractYouTubeId } from '@/components/media/mediaUtils';
import type { Cue } from '@/types';

/** Watch a YouTube video line by line. */
export const YouTubeVideoStudy: React.FC = () => {
  const { videoId } = useParams<{ videoId: string }>();
  const [item, setItem] = useState<WatchItem | null>(null);
  const [cues, setCues] = useState<Cue[]>([]);
  const [youtubeId, setYoutubeId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!videoId) return;
    let cancelled = false;
    setLoading(true);
    (async () => {
      try {
        const [video, cueRes] = await Promise.all([api.getYouTubeVideoById(videoId), api.getYouTubeVideoCues(videoId).catch(() => null)]);
        if (cancelled) return;
        const v = video.success ? video.data : null;
        setItem(v ? { title: v.title, subtitle: v.channel_name, languageId: v.target_language_id } : null);
        setYoutubeId(v ? v.youtube_id || extractYouTubeId(v.youtube_url) : null);
        setCues(cueRes?.success && Array.isArray(cueRes.data) ? [...cueRes.data].sort((a, b) => a.start - b.start) : []);
      } catch {
        if (!cancelled) setItem(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [videoId]);

  const source: MediaSource | null = youtubeId ? { kind: 'youtube', youtubeId } : null;

  return (
    <WatchPage
      kind="video"
      loading={loading}
      item={item}
      source={source}
      sourceError={!loading && !youtubeId}
      cues={cues}
      backHref="/youtube"
      studyHref={`/youtube/${videoId}/study`}
      externalHref={youtubeId ? `https://www.youtube.com/watch?v=${youtubeId}` : undefined}
    />
  );
};
