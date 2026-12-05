'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Film, Loader2, Play, Youtube } from 'lucide-react';
import { api } from '@/lib/api';
import { mediaUrl } from '@/lib/config';
import { contentProps } from '@/lib/languages';
import { Badge } from '@/components/ui/Badge';
import { Dialog } from '@/components/ui/Dialog';
import { EmptyState } from '@/components/ui/EmptyState';
import { LearnerTranslation } from '@/components/common/LearnerTranslation';
import type { Cue } from '@/types';

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
const idOf = (v: unknown): string => (v && typeof v === 'object' ? String((v as { _id?: unknown })._id ?? '') : String(v ?? ''));
const titleOf = (v: unknown): string | null =>
  v && typeof v === 'object' ? ((v as { title?: string; name?: string }).title || (v as { name?: string }).name || null) : null;

/** Subtitle lines from films and YouTube videos that use the word; each plays its own clip. */
export function WordCuesTab({ cues, languageCode }: { cues: Cue[]; languageCode?: string }) {
  const t = useTranslations('vocabulary.word.cues');
  const [open, setOpen] = useState<Cue | null>(null);

  if (cues.length === 0) return <EmptyState compact icon={<Film />} title={t('none')} description={t('noneHint')} />;

  return (
    <>
      <ul className="divide-y">
        {cues.map((cue) => {
          const source = titleOf(cue.target_id);
          const youtube = cue.target_model === 'YouTubeVideo';
          return (
            <li key={cue._id}>
              <button
                type="button"
                onClick={() => setOpen(cue)}
                className="group flex w-full items-start gap-4 rounded-xl px-3 py-4 text-start transition-colors hover:bg-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary" aria-hidden>
                  <Play className="h-4 w-4 fill-current" />
                </span>
                <span className="min-w-0 flex-1 space-y-1">
                  <span className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <Badge variant="muted">
                      {youtube ? <Youtube aria-hidden /> : <Film aria-hidden />}
                      {youtube ? t('youtube') : t('movie')}
                    </Badge>
                    {source && (
                      <span dir="auto" className="font-medium text-foreground/80">
                        {source}
                      </span>
                    )}
                    <span dir="ltr" className="tabular-nums">
                      {clock(cue.start)}–{clock(cue.end)}
                    </span>
                  </span>
                  <span {...contentProps(languageCode)} className="block text-start font-medium group-hover:text-primary">
                    {cue.text}
                  </span>
                  <LearnerTranslation translations={cue.translations as never[]} className="text-start text-sm text-muted-foreground" />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <CuePlayerDialog cue={open} onClose={() => setOpen(null)} languageCode={languageCode} />
    </>
  );
}

/** Plays exactly the cue's own range (start → end) of its film or YouTube video. */
function CuePlayerDialog({ cue, onClose, languageCode }: { cue: Cue | null; onClose: () => void; languageCode?: string }) {
  const t = useTranslations('vocabulary.word.cues');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [youtubeId, setYoutubeId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const video = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setVideoUrl(null);
    setYoutubeId(null);
    if (!cue) return;
    let live = true;
    setLoading(true);
    (async () => {
      try {
        const targetId = idOf(cue.target_id);
        if (cue.target_model === 'YouTubeVideo') {
          const r = await api.getYouTubeVideoById(targetId);
          const ytId = r.data?.youtube_id || r.data?.youtube_url?.match(/(?:v=|\/embed\/|youtu\.be\/)([\w-]+)/)?.[1] || null;
          if (live) setYoutubeId(ytId);
        } else {
          const r = await api.getMovieById(targetId);
          const media = r.data?.media_id as unknown;
          if (media && typeof media === 'object' && (media as { url?: string }).url) {
            if (live) setVideoUrl(mediaUrl((media as { url: string }).url));
          } else if (media) {
            // Not public: ask for a (short-lived) URL the viewer may use.
            const m = await api.getMediaAccess(idOf(media));
            if (live && m.success && m.data?.url) setVideoUrl(mediaUrl(m.data.url));
          }
        }
      } catch {
        /* shown as "video not available" */
      } finally {
        if (live) setLoading(false);
      }
    })();
    return () => {
      live = false;
    };
  }, [cue]);

  return (
    <Dialog
      open={!!cue}
      onClose={onClose}
      size="lg"
      title={cue?.target_model === 'YouTubeVideo' ? t('youtube') : t('movie')}
      description={cue ? <span dir="ltr" className="tabular-nums">{`${clock(cue.start)}–${clock(cue.end)}`}</span> : undefined}
    >
      {cue && (
        <div className="space-y-4 pb-3">
          <div dir="ltr" className="grid aspect-video place-items-center overflow-hidden rounded-xl bg-cinema">
            {loading ? (
              <Loader2 className="h-10 w-10 animate-spin text-white/60" aria-hidden />
            ) : youtubeId ? (
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId}?start=${Math.floor(cue.start)}&end=${Math.ceil(cue.end)}&autoplay=1&rel=0&modestbranding=1&enablejsapi=1`}
                className="h-full w-full"
                allow="autoplay; encrypted-media"
                title={cue.text}
                allowFullScreen
              />
            ) : videoUrl ? (
              <video
                ref={video}
                src={`${videoUrl}#t=${cue.start},${cue.end}`}
                controls
                autoPlay
                className="h-full w-full"
                onLoadedMetadata={() => {
                  if (video.current) video.current.currentTime = cue.start;
                }}
                onTimeUpdate={() => {
                  if (video.current && video.current.currentTime >= cue.end) {
                    video.current.pause();
                    video.current.currentTime = cue.start;
                  }
                }}
              />
            ) : (
              <p className="text-sm text-white/60">{t('videoUnavailable')}</p>
            )}
          </div>
          <p {...contentProps(languageCode)} className="text-start text-lg font-medium">
            {cue.text}
          </p>
          <LearnerTranslation translations={cue.translations as never[]} className="text-start text-muted-foreground" />
        </div>
      )}
    </Dialog>
  );
}
