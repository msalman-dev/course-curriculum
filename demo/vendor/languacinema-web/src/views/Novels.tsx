'use client';

import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { BookOpen } from 'lucide-react';
import { api } from '@/lib/api';
import { mediaUrl } from '@/lib/config';
import { contentProps } from '@/lib/languages';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageHeader } from '@/components/ui/PageHeader';
import { MediaCard, MediaGrid, MediaGridSkeleton } from '@/components/media/MediaCard';
import { SearchField } from '@/components/media/SearchField';
import type { Level, Novel } from '@/types';

/** Books in the language being learned. */
export const Novels: React.FC = () => {
  const t = useTranslations('novels.list');
  const { targetLanguageId, currentTarget } = useLanguagePrefs();
  const titleProps = contentProps(currentTarget?.abbreviation);

  const [novels, setNovels] = useState<Novel[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [search, setSearch] = useState('');
  const [debounced, setDebounced] = useState('');
  const [category, setCategory] = useState('');
  // From the unfiltered list, so picking one category doesn't hide the others.
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(search.trim()), 350);
    return () => clearTimeout(id);
  }, [search]);

  useEffect(() => {
    setCategory('');
    setCategories([]);
  }, [targetLanguageId]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setFailed(false);
    api
      .getNovels({
        published: true,
        ...(targetLanguageId && { target_language_id: targetLanguageId }),
        ...(debounced && { search: debounced }),
        ...(category && { category }),
        limit: 100,
      })
      .then((res) => {
        if (cancelled) return;
        const list = res.success && res.data ? res.data : [];
        setNovels(list);
        if (!debounced && !category) setCategories([...new Set(list.map((n) => n.category).filter((c): c is string => !!c))]);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [targetLanguageId, debounced, category, attempt]);

  const filtered = !!debounced || !!category;

  return (
    <div className="container py-8 sm:py-10">
      <PageHeader icon={<BookOpen />} title={t('title')} description={t('subtitle')}>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          {categories.length > 1 && (
            <div role="group" aria-label={t('categoryLabel')} className="scrollbar-none -mx-4 flex min-w-0 flex-1 gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-wrap lg:px-0">
              <Chip selected={!category} onClick={() => setCategory('')}>
                {t('allCategories')}
              </Chip>
              {categories.map((c) => (
                <Chip key={c} selected={category === c} onClick={() => setCategory(category === c ? '' : c)}>
                  <bdi dir="auto">{c}</bdi>
                </Chip>
              ))}
            </div>
          )}
          <SearchField value={search} onChange={setSearch} label={t('searchPlaceholder')} className="lg:ms-auto lg:w-72" inputClassName="h-10" />
        </div>
      </PageHeader>

      {loading && novels.length === 0 ? (
        <MediaGridSkeleton shape="book" count={10} label={t('loading')} />
      ) : failed ? (
        <EmptyState
          icon={<BookOpen />}
          title={t('loadFailed')}
          action={
            <Button variant="outline" onClick={() => setAttempt((n) => n + 1)}>
              {t('retry')}
            </Button>
          }
        />
      ) : novels.length === 0 ? (
        <EmptyState
          icon={<BookOpen />}
          title={filtered ? t('emptyFiltered') : t('empty')}
          action={
            filtered ? (
              <Button
                variant="outline"
                onClick={() => {
                  setSearch('');
                  setCategory('');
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
            {t('count', { count: novels.length })}
          </p>
          <MediaGrid shape="book">
            {novels.map((n) => {
              const level = typeof n.level_id === 'object' && n.level_id ? (n.level_id as Level).abbreviation : null;
              return (
                <MediaCard
                  key={n._id}
                  shape="book"
                  href={`/novels/${n._id}`}
                  title={n.title}
                  titleProps={titleProps}
                  image={typeof n.cover_media_id === 'object' && n.cover_media_id?.url ? mediaUrl(n.cover_media_id.url) : null}
                  placeholderIcon={<BookOpen />}
                  actionIcon={<BookOpen />}
                  corner={
                    level ? (
                      <Badge variant="dark" dir="ltr" className="bg-black/60">
                        {level}
                      </Badge>
                    ) : undefined
                  }
                  meta={
                    <>
                      {n.author && <bdi dir="auto">{n.author}</bdi>}
                      <span>{t('chapters', { count: n.published_chapter_count ?? 0 })}</span>
                    </>
                  }
                />
              );
            })}
          </MediaGrid>
        </>
      )}
    </div>
  );
};
