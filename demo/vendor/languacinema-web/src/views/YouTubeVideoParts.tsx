'use client';

import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { PlayCircle } from 'lucide-react';
import { useParams } from '@/lib/router';
import { api } from '@/lib/api';
import { Badge } from '@/components/ui/Badge';
import { PartsPage, useMediaParts, type PartsHeader } from '@/components/media/PartsPage';
import { extractYouTubeId, youtubeThumb } from '@/components/media/mediaUtils';
import { isKnownCategory } from '@/components/youtube/categories';

/** A YouTube video's study parts. */
export const YouTubeVideoParts: React.FC = () => {
  const { videoId = '' } = useParams<{ videoId: string }>();
  const tCat = useTranslations('youtube.categories');
  const data = useMediaParts('YouTubeVideo', videoId);
  const [header, setHeader] = useState<PartsHeader | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!videoId) return;
    setLoading(true);
    api
      .getYouTubeVideoById(videoId)
      .then((res) => {
        const v = res.success ? res.data : null;
        if (!v) return setHeader(null);
        const yid = v.youtube_id || extractYouTubeId(v.youtube_url);
        setHeader({
          title: v.title,
          image: v.thumbnail_url || (yid ? youtubeThumb(yid) : null),
          placeholderIcon: <PlayCircle />,
          languageId: v.target_language_id,
          facts: (
            <>
              {v.channel_name ? (
                <Badge variant="muted" dir="auto">
                  {v.channel_name}
                </Badge>
              ) : null}
              {v.category ? (
                <Badge variant="muted" dir="auto">
                  {isKnownCategory(v.category) ? tCat(v.category) : v.category}
                </Badge>
              ) : null}
            </>
          ),
        });
      })
      .catch(() => setHeader(null))
      .finally(() => setLoading(false));
  }, [videoId, tCat]);

  return (
    <PartsPage
      kind="video"
      targetModel="YouTubeVideo"
      targetId={videoId}
      data={data}
      header={header}
      headerLoading={loading}
      backHref={`/youtube/${videoId}/watch`}
      partHref={(id) => `/youtube/${videoId}/study/${id}`}
      unassignedHref={`/youtube/${videoId}/study/unassigned`}
    />
  );
};
