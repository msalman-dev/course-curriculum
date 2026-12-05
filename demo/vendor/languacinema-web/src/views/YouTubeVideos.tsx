'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useFormatter, useTranslations } from 'next-intl';
import { PlayCircle } from 'lucide-react';
import { api } from '@/lib/api';
import { contentProps } from '@/lib/languages';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/EmptyState';
import { Select } from '@/components/ui/Input';
import { PageHeader } from '@/components/ui/PageHeader';
import { Spinner } from '@/components/ui/Spinner';
import { MediaCard, MediaGrid, MediaGridSkeleton } from '@/components/media/MediaCard';
import { PronounceForm, PronounceResults } from '@/components/media/PronounceSearch';
import { SearchField } from '@/components/media/SearchField';
import { extractYouTubeId, youtubeThumb } from '@/components/media/mediaUtils';
import { isKnownCategory } from '@/components/youtube/categories';
import type { YouTubeVideo } from '@/types';

const PAGE_SIZE = 24;
type Sort = 'newest' | 'oldest';

/** YouTube videos in the language being learned, loaded page by page as the learner scrolls. */
export const YouTubeVideos: React.FC = () => {
  const t = useTranslations('youtube.list');
  const tCat = useTranslations('youtube.categories');
  const format = useFormatter();
  const { targetLanguageId, currentTarget } = useLanguagePrefs();
  const titleProps = contentProps(currentTarget?.abbreviation);
  const categoryLabel = (c: string) => (isKnownCategory(c) ? tCat(c) : c);

  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [word, setWord] = useState('');
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [debounced, setDebounced] = useState('');
  const [sort, setSort] = useState<Sort>('newest');
  const [levels, setLevels] = useState<Record<string, string>>({});
  // Categories seen in the unfiltered list, so the chips only offer ones that have videos.
  const [categories, setCategories] = useState<string[]>([]);

  const busy = useRef(false);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    api
      .getLevels()
      .then((r) => {
        if (r.success && r.data) setLevels(Object.fromEntries(r.data.map((l: { _id: string; abbreviation?: string; name: string }) => [l._id, l.abbreviation || l.name])));
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(search.trim()), 300);
    return () => clearTimeout(id);
  }, [search]);

  // A new language starts from the full list.
  useEffect(() => {
    setCategory('all');
    setCategories([]);
  }, [targetLanguageId]);

  const params = useCallback(
    (skip: number) => ({
      target_language_id: targetLanguageId,
      is_active: true,
      category: category === 'all' ? undefined : category,
      search: debounced || undefined,
      limit: PAGE_SIZE,
      skip,
    }),
    [targetLanguageId, category, debounced]
  );

  const remember = useCallback(
    (list: YouTubeVideo[]) => {
      if (category !== 'all' || debounced) return;
      setCategories((prev) => {
        const next = new Set(prev);
        list.forEach((v) => v.category && next.add(v.category));
        return next.size === prev.length ? prev : [...next];
      });
    },
    [category, debounced]
  );

  useEffect(() => {
    if (!targetLanguageId) return;
    let cancelled = false;
    busy.current = true;
    setLoading(true);
    setFailed(false);
    api
      .getYouTubeVideos(params(0))
      .then((res) => {
        if (cancelled) return;
        const list = res.success && res.data ? res.data : [];
        setVideos(list);
        setTotal(res.meta?.total ?? list.length);
        remember(list);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      })
      .finally(() => {
        busy.current = false;
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, attempt]);

  const hasMore = videos.length < total;

  const loadMore = useCallback(async () => {
    if (busy.current || !hasMore) return;
    busy.current = true;
    setLoadingMore(true);
    try {
      const res = await api.getYouTubeVideos(params(videos.length));
      if (res.success && res.data) {
        setVideos((prev) => [...prev, ...res.data!]);
        remember(res.data);
        if (res.meta) setTotal(res.meta.total);
      }
    } catch {
      /* the sentinel tries again on the next scroll */
    } finally {
      busy.current = false;
      setLoadingMore(false);
    }
  }, [hasMore, params, videos.length, remember]);

  useEffect(() => {
    const el = sentinel.current;
    if (!el || word || !hasMore) return;
    const io = new IntersectionObserver((entries) => entries[0]?.isIntersecting && void loadMore(), { rootMargin: '300px' });
    io.observe(el);
    return () => io.disconnect();
  }, [loadMore, word, hasMore]);

  const levelOf = (v: YouTubeVideo): string | null => {
    const lid = v.level_id as unknown;
    if (!lid) return null;
    if (typeof lid === 'object') return (lid as { abbreviation?: string; name?: string }).abbreviation || (lid as { name?: string }).name || null;
    return levels[String(lid)] || null;
  };

  const shown = useMemo(
    () =>
      [...videos].sort((a, b) => {
        const d = new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime();
        return sort === 'oldest' ? d : -d;
      }),
    [videos, sort]
  );

  const filtered = category !== 'all' || !!debounced;
  const chipList = category !== 'all' && !categories.includes(category) ? [...categories, category] : categories;

  return (
    <div className="container py-8 sm:py-10">
      <PageHeader icon={<PlayCircle />} title={t('title')} description={t('subtitle')}>
        <PronounceForm target="YouTubeVideo" onSubmit={setWord} />
      </PageHeader>

      {word ? (
        <PronounceResults key={word} target="YouTubeVideo" word={word} onClear={() => setWord('')} />
      ) : (
        <>
          <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center">
            {chipList.length > 1 && (
              <div role="group" aria-label={t('categoriesLabel')} className="scrollbar-none -mx-4 flex min-w-0 flex-1 gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-wrap lg:px-0">
                <Chip selected={category === 'all'} onClick={() => setCategory('all')}>
                  {tCat('all')}
                </Chip>
                {chipList.map((c) => (
                  <Chip key={c} selected={category === c} onClick={() => setCategory(category === c ? 'all' : c)}>
                    <bdi dir="auto">{categoryLabel(c)}</bdi>
                  </Chip>
                ))}
              </div>
            )}
            <div className="flex gap-2 lg:ms-auto">
              <SearchField value={search} onChange={setSearch} label={t('filterLabel')} placeholder={t('filterPlaceholder')} className="min-w-0 flex-1 lg:w-64" inputClassName="h-10" />
              <Select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label={t('sortLabel')} className="w-auto">
                <option value="newest">{t('sortNewest')}</option>
                <option value="oldest">{t('sortOldest')}</option>
              </Select>
            </div>
          </div>

          {loading ? (
            <MediaGridSkeleton label={t('loading')} count={6} />
          ) : failed ? (
            <EmptyState
              icon={<PlayCircle />}
              title={t('loadFailed')}
              action={
                <Button variant="outline" onClick={() => setAttempt((n) => n + 1)}>
                  {t('retry')}
                </Button>
              }
            />
          ) : shown.length === 0 ? (
            <EmptyState
              icon={<PlayCircle />}
              title={filtered ? t('emptyFiltered') : t('emptyTitle')}
              description={filtered ? undefined : t('emptyBody')}
              action={
                filtered ? (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearch('');
                      setCategory('all');
                    }}
                  >
                    {t('clearFilters')}
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <>
              <p className="mb-4 text-sm text-muted-foreground" aria-live="polite">
                {hasMore ? t('showing', { shown: format.number(shown.length), total: format.number(total) }) : t('count', { count: total })}
              </p>
              <MediaGrid>
                {shown.map((v) => {
                  const yid = v.youtube_id || extractYouTubeId(v.youtube_url);
                  const level = levelOf(v);
                  return (
                    <MediaCard
                      key={v._id}
                      href={`/youtube/${v._id}/watch`}
                      title={v.title}
                      titleProps={titleProps}
                      image={v.thumbnail_url || (yid ? youtubeThumb(yid, 'max') : null)}
                      fallbackImage={yid ? youtubeThumb(yid) : null}
                      placeholderIcon={<PlayCircle />}
                      overlay={v.duration || undefined}
                      meta={
                        <>
                          {v.channel_name && <bdi dir="auto">{v.channel_name}</bdi>}
                          {!!v.words_count && <span>{t('words', { count: v.words_count })}</span>}
                        </>
                      }
                      footer={
                        level || v.category ? (
                          <>
                            {level && (
                              <Badge variant="default" dir="ltr">
                                {level}
                              </Badge>
                            )}
                            {v.category && <Badge variant="muted">{categoryLabel(v.category)}</Badge>}
                          </>
                        ) : undefined
                      }
                    />
                  );
                })}
              </MediaGrid>
              {hasMore && (
                <div ref={sentinel} className="flex justify-center py-10">
                  {loadingMore && <Spinner label={t('loadingMore')} />}
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
};
