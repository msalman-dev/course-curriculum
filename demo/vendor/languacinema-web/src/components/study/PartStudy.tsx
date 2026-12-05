'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useNavigate } from '@/lib/router';
import { api } from '@/lib/api';
import { mediaUrl } from '@/lib/config';
import { Loading } from '@/components/common/Loading';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { PlayerShell } from '@/components/study/player/PlayerShell';
import { resolveMovieVideoUrl } from '@/components/movies/videoPlayerAdapter';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { pickSourceLang } from '@/components/study/cards/types';
import type { CueClip } from './CueClipPlayer';
import { CueStudy, type StudyCue } from './CueStudy';
import { PartCardStudy } from './PartCardStudy';
import { StagedPartPlayer } from './staged/StagedPartPlayer';
import type { PartCard, PartDetail, PartTargetModel } from '@/types';

export type PartMediaKind = 'movie' | 'youtube' | 'novel';

const TARGET_MODEL: Record<PartMediaKind, PartTargetModel> = { movie: 'Movie', youtube: 'YouTubeVideo', novel: 'NovelChapter' };

/** What the player needs from the movie, video or chapter a part belongs to. */
interface MediaInfo {
  title: string;
  languageId?: string | null;
  /** Builds the clip for a range of this media (film file, YouTube video or narration audio). */
  clip: ((start: number, end: number) => CueClip) | null;
}

const youtubeIdOf = (url?: string): string | null => {
  const m = url?.match(/^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/);
  return m && m[2]?.length === 11 ? m[2] : null;
};

async function loadMedia(kind: PartMediaKind, mediaId: string): Promise<MediaInfo> {
  if (kind === 'movie') {
    const [movie, videoUrl] = await Promise.all([api.getMovieById(mediaId).catch(() => null), resolveMovieVideoUrl(mediaId)]);
    const m = movie?.success ? movie.data : null;
    return {
      title: m?.title ?? '',
      languageId: m?.target_language_id,
      clip: videoUrl ? (start, end) => ({ type: 'movie', videoUrl, thumbnailUrl: null, start, end }) : null,
    };
  }
  if (kind === 'youtube') {
    const res = await api.getYouTubeVideoById(mediaId).catch(() => null);
    const v = res?.success ? res.data : null;
    const youtubeId = v?.youtube_id || youtubeIdOf(v?.youtube_url);
    return {
      title: v?.title ?? '',
      languageId: v?.target_language_id,
      clip: youtubeId ? (start, end) => ({ type: 'youtube', youtubeId, thumbnailUrl: v?.thumbnail_url ?? null, start, end }) : null,
    };
  }
  const res = await api.getNovelChapterById(mediaId).catch(() => null);
  const c = res?.success ? res.data : null;
  // The chapter's narration (NovelChapter.audio_media_id, populated).
  const media = c?.audio_media_id;
  const audioUrl = typeof media === 'object' && media?.url ? mediaUrl(media.url) : '';
  const novel = typeof c?.novel_id === 'object' ? c.novel_id : null;
  return {
    title: [novel?.title, c?.title].filter(Boolean).join(' · '),
    languageId: novel?.target_language_id,
    clip: audioUrl ? (start, end) => ({ type: 'audio', audioUrl, start, end }) : null,
  };
}

/**
 * Cue cards of a novel come without a clip (the server attaches film and YouTube clips only);
 * give them the chapter narration, limited to their line or scene.
 */
function withClips(cards: PartCard[], media: MediaInfo): PartCard[] {
  if (!media.clip) return cards;
  return cards.map((c) => {
    if (c.item_model !== 'Cue' || !c.content || c.content.clip) return c;
    const lines: Array<{ start: number; end: number }> = c.content.scene_lines?.length ? c.content.scene_lines : [c.content];
    const start = lines[0]?.start;
    const end = lines[lines.length - 1]?.end;
    if (typeof start !== 'number' || typeof end !== 'number') return c;
    return { ...c, content: { ...c.content, clip: media.clip!(start, end) } };
  });
}

/**
 * Study one part of a movie, YouTube video or novel chapter. Every kind plays the same way:
 * staged story lessons in the staged player, other authored cards in the card runner, and
 * parts nobody has authored cards for line by line from their cues.
 */
export const PartStudy: React.FC<{
  kind: PartMediaKind;
  /** Movie, YouTube video or novel chapter id. */
  mediaId: string;
  partId: string;
  /** Where "back" goes: the media's list of parts. */
  backHref: string;
}> = ({ kind, mediaId, partId, backHref }) => {
  const t = useTranslations('study');
  const navigate = useNavigate();
  const { languages, sourceLanguageId, targetLanguageId, currentTarget } = useLanguagePrefs();
  const [state, setState] = useState<
    | { status: 'loading' }
    | { status: 'error' }
    | { status: 'ready'; media: MediaInfo; part: PartDetail; cards: PartCard[] }
  >({ status: 'loading' });

  useEffect(() => {
    let alive = true;
    setState({ status: 'loading' });
    (async () => {
      try {
        const [media, partRes] = await Promise.all([
          loadMedia(kind, mediaId),
          partId === 'unassigned'
            ? api.getUnassignedSegments({ target_model: TARGET_MODEL[kind], target_id: mediaId })
            : api.getPartById(partId),
        ]);
        if (!partRes.success || !partRes.data) throw new Error('part not found');
        // The virtual "unassigned" group can't own cards.
        const cardRes = partId === 'unassigned' ? null : await api.getPartCards(partId).catch(() => null);
        const cards = cardRes?.success && cardRes.data ? withClips(cardRes.data, media) : [];
        if (alive) setState({ status: 'ready', media, part: partRes.data, cards });
      } catch {
        if (alive) setState({ status: 'error' });
      }
    })();
    return () => { alive = false; };
  }, [kind, mediaId, partId]);

  const ready = state.status === 'ready' ? state : null;
  const languageCode = useMemo(() => {
    const id = ready?.part.target_language_id || ready?.media.languageId;
    return (id && languages.find((l) => l._id === id)?.abbreviation) || currentTarget?.abbreviation || undefined;
  }, [ready, languages, currentTarget]);

  const cues = useMemo<StudyCue[]>(
    () =>
      (ready?.part.items || [])
        .filter((item) => item.item_model === 'Cue' && item.content)
        .map((item) => {
          const cue = item.content as StudyCue & { translations?: Array<{ target_language_id: string; text: string }> };
          return { ...cue, translation: pickSourceLang(cue.translations || [], sourceLanguageId) };
        }),
    [ready, sourceLanguageId]
  );

  const backLabel = kind === 'movie' ? t('player.backToMovie') : kind === 'youtube' ? t('player.backToVideo') : t('player.backToChapter');
  const exit = () => navigate(backHref);
  const activity = kind === 'novel' ? 'reading' : 'film_part';

  if (state.status === 'loading') return <Loading label={t('cards.loading')} />;
  if (state.status === 'error' || !ready) {
    return (
      <PlayerShell onExit={exit} progress={null} streak={0}>
        <EmptyState title={t('loadFailed')} action={<Button onClick={exit}>{backLabel}</Button>} />
      </PlayerShell>
    );
  }

  const { part, cards, media } = ready;
  if (cards.length > 0 && part.stages?.length && cards.some((c) => c.stage)) {
    return (
      <StagedPartPlayer
        part={part}
        cards={cards}
        targetId={mediaId}
        onExit={exit}
        backLabel={backLabel}
        kind={activity}
        sourceLanguageId={sourceLanguageId}
        targetLanguageId={targetLanguageId}
        languageCode={languageCode}
      />
    );
  }
  if (cards.length > 0) {
    return (
      <PartCardStudy
        part={part}
        cards={cards}
        onExit={exit}
        backLabel={backLabel}
        kind={activity}
        sourceLanguageId={sourceLanguageId}
        targetLanguageId={targetLanguageId}
        languageCode={languageCode}
      />
    );
  }
  return (
    <CueStudy
      part={part}
      cues={cues}
      clipFor={(cue) => {
        const own = (cue as StudyCue & { clip?: CueClip }).clip;
        return own ? { ...own, start: cue.start, end: cue.end } : media.clip ? media.clip(cue.start, cue.end) : null;
      }}
      kind={activity}
      mediaTitle={media.title}
      backLabel={backLabel}
      onExit={exit}
      languageCode={languageCode}
      sourceLanguageId={sourceLanguageId}
    />
  );
};
