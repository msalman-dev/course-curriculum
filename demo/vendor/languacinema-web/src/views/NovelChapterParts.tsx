'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { BookMarked, BookOpen, Headphones, Pause, Play, RotateCcw } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { useParams } from '@/lib/router';
import { api } from '@/lib/api';
import { mediaUrl } from '@/lib/config';
import { Badge } from '@/components/ui/Badge';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { PartsPage, useMediaParts, type PartsHeader } from '@/components/media/PartsPage';
import { SpeedPicker } from '@/components/media/PronounceSearch';
import { formatClock } from '@/components/media/mediaUtils';
import type { PartSummary } from '@/types';

const RATES = [0.75, 1, 1.25, 1.5];

/**
 * The study parts of one book chapter. A narrated chapter can also be listened to part by
 * part: one shared <audio> plays the narration, clamped to the part's time range.
 */
export const NovelChapterParts: React.FC = () => {
  const { novelId = '', chapterId = '' } = useParams<{ novelId: string; chapterId: string }>();
  const t = useTranslations('novels.parts');
  const data = useMediaParts('NovelChapter', chapterId);
  const [header, setHeader] = useState<PartsHeader | null>(null);
  const [narration, setNarration] = useState('');
  const [loading, setLoading] = useState(true);

  const audio = useRef<HTMLAudioElement>(null);
  const [listening, setListening] = useState<PartSummary | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [rate, setRate] = useState(1);

  useEffect(() => {
    if (!novelId || !chapterId) return;
    setLoading(true);
    Promise.all([api.getNovelById(novelId).catch(() => null), api.getNovelChapterById(chapterId)])
      .then(([novelRes, chapterRes]) => {
        const chapter = chapterRes.success ? chapterRes.data : null;
        const novel = novelRes?.success ? novelRes.data : null;
        if (!chapter) return setHeader(null);
        const audioUrl = typeof chapter.audio_media_id === 'object' && chapter.audio_media_id?.url ? mediaUrl(chapter.audio_media_id.url) : '';
        const cover = novel && typeof novel.cover_media_id === 'object' && novel.cover_media_id?.url ? mediaUrl(novel.cover_media_id.url) : null;
        setNarration(audioUrl);
        setHeader({
          title: chapter.title,
          eyebrow: novel ? <bdi dir="auto">{novel.title}</bdi> : undefined,
          image: cover,
          placeholderIcon: <BookMarked />,
          languageId: novel?.target_language_id,
          facts: audioUrl ? (
            <Badge variant="success">
              <Headphones aria-hidden />
              {t('narrated')}
            </Badge>
          ) : null,
          actions: (
            <Link href={`/novels/${novelId}/chapters/${chapterId}/read`} className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              <BookOpen className="h-4 w-4" aria-hidden />
              {t('readInstead')}
            </Link>
          ),
        });
      })
      .catch(() => setHeader(null))
      .finally(() => setLoading(false));
  }, [novelId, chapterId, t]);

  // Stop at the end of the part being listened to.
  const onTimeUpdate = () => {
    const a = audio.current;
    if (!a || !listening || listening.end_time === null) return;
    if (a.currentTime >= listening.end_time) {
      a.pause();
      a.currentTime = listening.start_time ?? 0;
    }
    setTime(a.currentTime);
  };

  useEffect(() => {
    if (audio.current) audio.current.playbackRate = rate;
  }, [rate, listening]);

  const listen = (part: PartSummary) => {
    const a = audio.current;
    if (!a || part.start_time === null) return;
    if (listening?._id === part._id) {
      if (playing) a.pause();
      else void a.play().catch(() => undefined);
      return;
    }
    setListening(part);
    a.currentTime = part.start_time;
    setTime(part.start_time);
    a.playbackRate = rate;
    void a.play().catch(() => undefined);
  };

  const renderExtra = (part: PartSummary) => {
    if (!narration || part.start_time === null || part.end_time === null) return null;
    const active = listening?._id === part._id;
    const start = part.start_time;
    const span = Math.max(part.end_time - start, 0.001);
    const elapsed = Math.min(Math.max(time - start, 0), span);
    return (
      <>
        <button
          type="button"
          onClick={() => listen(part)}
          aria-pressed={active && playing}
          className={buttonVariants({ variant: active ? 'default' : 'soft', size: 'sm' })}
        >
          {active && playing ? <Pause className="h-4 w-4" aria-hidden /> : <Headphones className="h-4 w-4" aria-hidden />}
          {active && playing ? t('pause') : t('listen')}
          <span dir="ltr" className="font-normal tabular-nums opacity-70">
            {formatClock(part.end_time - start)}
          </span>
        </button>
        {active && (
          <div className="flex basis-full items-center gap-3 rounded-2xl bg-cinema p-3 text-cinema-foreground">
            <button
              type="button"
              onClick={() => listen(part)}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-cinema"
              aria-label={playing ? t('pause') : t('play')}
            >
              {playing ? <Pause className="h-4 w-4 fill-current" aria-hidden /> : <Play className="h-4 w-4 translate-x-px fill-current" aria-hidden />}
            </button>
            <button
              type="button"
              onClick={() => {
                if (!audio.current) return;
                audio.current.currentTime = start;
                void audio.current.play().catch(() => undefined);
              }}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
              aria-label={t('restart')}
              title={t('restart')}
            >
              <RotateCcw className="h-4 w-4" aria-hidden />
            </button>
            <div className="min-w-0 flex-1" dir="ltr">
              <input
                type="range"
                min={0}
                max={1000}
                value={Math.round((elapsed / span) * 1000)}
                onChange={(e) => {
                  if (audio.current) audio.current.currentTime = start + span * (Number(e.target.value) / 1000);
                }}
                className="h-1.5 w-full cursor-pointer accent-primary"
                aria-label={t('seek')}
              />
              <div className="flex justify-between text-[11px] tabular-nums text-white/60">
                <span>{formatClock(elapsed)}</span>
                <span>{formatClock(span)}</span>
              </div>
            </div>
            <SpeedPicker value={rate} onChange={setRate} label={t('speed')} speeds={RATES} />
          </div>
        )}
      </>
    );
  };

  return (
    <>
      {narration && (
        <audio
          ref={audio}
          src={narration}
          preload="metadata"
          className="hidden"
          onTimeUpdate={onTimeUpdate}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
        />
      )}
      <PartsPage
        kind="chapter"
        targetModel="NovelChapter"
        targetId={chapterId}
        data={data}
        header={header}
        headerLoading={loading}
        backHref={`/novels/${novelId}`}
        partHref={(id) => `/novels/${novelId}/chapters/${chapterId}/study/${id}`}
        unassignedHref={`/novels/${novelId}/chapters/${chapterId}/study/unassigned`}
        renderExtra={renderExtra}
      />
    </>
  );
};
