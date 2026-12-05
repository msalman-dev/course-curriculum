'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Clapperboard, Film } from 'lucide-react';
import { api } from '@/lib/api';
import { contentProps } from '@/lib/languages';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/EmptyState';
import { Select } from '@/components/ui/Input';
import { PageHeader } from '@/components/ui/PageHeader';
import { MediaCard, MediaGrid, MediaGridSkeleton } from '@/components/media/MediaCard';
import { PronounceForm, PronounceResults } from '@/components/media/PronounceSearch';
import { SearchField } from '@/components/media/SearchField';
import type { Movie } from '@/types';

type Sort = 'newest' | 'oldest' | 'title';

/** "Comedy, Drama" / "Comedy/Drama" → ["Comedy", "Drama"]. Genres are content: shown as written. */
const genresOf = (m: Movie) =>
  (m.genre || '')
    .split(/[,/|]/)
    .map((g) => g.trim())
    .filter(Boolean);

/** Films in the language being learned. */
export const Movies: React.FC = () => {
  const t = useTranslations('movies.list');
  const { targetLanguageId, currentTarget } = useLanguagePrefs();
  const titleProps = contentProps(currentTarget?.abbreviation);

  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [word, setWord] = useState('');
  const [genre, setGenre] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>('newest');

  useEffect(() => {
    if (!targetLanguageId) return;
    let cancelled = false;
    setLoading(true);
    setFailed(false);
    setGenre(null);
    api
      .getMovies({ target_language_id: targetLanguageId })
      .then((res) => {
        if (!cancelled) setMovies(res.success && res.data ? res.data : []);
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
  }, [targetLanguageId, attempt]);

  // Genre chips come from the films themselves, most common first.
  const genres = useMemo(() => {
    const counts = new Map<string, { label: string; n: number }>();
    for (const m of movies)
      for (const g of genresOf(m)) {
        const key = g.toLocaleLowerCase();
        const row = counts.get(key);
        if (row) row.n++;
        else counts.set(key, { label: g, n: 1 });
      }
    return [...counts.entries()].sort((a, b) => b[1].n - a[1].n).map(([key, v]) => ({ key, label: v.label }));
  }, [movies]);

  const shown = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    return movies
      .filter((m) => !genre || genresOf(m).some((g) => g.toLocaleLowerCase() === genre))
      .filter((m) => !q || m.title.toLocaleLowerCase().includes(q) || (m.genre || '').toLocaleLowerCase().includes(q))
      .sort((a, b) => {
        if (sort === 'title') return a.title.localeCompare(b.title);
        const d = new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime();
        return sort === 'oldest' ? d : -d;
      });
  }, [movies, genre, query, sort]);

  const filtered = !!genre || !!query.trim();
  const clear = () => {
    setGenre(null);
    setQuery('');
  };

  return (
    <div className="container py-8 sm:py-10">
      <PageHeader icon={<Clapperboard />} title={t('title')} description={t('subtitle')}>
        <PronounceForm target="Movie" onSubmit={setWord} />
      </PageHeader>

      {word ? (
        <PronounceResults key={word} target="Movie" word={word} onClear={() => setWord('')} />
      ) : loading ? (
        <MediaGridSkeleton label={t('loading')} />
      ) : failed ? (
        <EmptyState
          icon={<Film />}
          title={t('loadFailed')}
          action={
            <Button variant="outline" onClick={() => setAttempt((n) => n + 1)}>
              {t('retry')}
            </Button>
          }
        />
      ) : movies.length === 0 ? (
        <EmptyState icon={<Film />} title={t('emptyTitle')} description={t('emptySoon')} />
      ) : (
        <>
          <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center">
            {genres.length > 1 && (
              <div role="group" aria-label={t('genresLabel')} className="scrollbar-none -mx-4 flex min-w-0 flex-1 gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-wrap lg:px-0">
                <Chip selected={!genre} onClick={() => setGenre(null)}>
                  {t('allGenres')}
                </Chip>
                {genres.map((g) => (
                  <Chip key={g.key} selected={genre === g.key} onClick={() => setGenre(genre === g.key ? null : g.key)}>
                    <bdi dir="auto">{g.label}</bdi>
                  </Chip>
                ))}
              </div>
            )}
            <div className="flex gap-2 lg:ms-auto">
              <SearchField value={query} onChange={setQuery} label={t('filterLabel')} placeholder={t('filterPlaceholder')} className="min-w-0 flex-1 lg:w-64" inputClassName="h-10" />
              <Select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label={t('sortLabel')} className="w-auto">
                <option value="newest">{t('sortNewest')}</option>
                <option value="oldest">{t('sortOldest')}</option>
                <option value="title">{t('sortTitle')}</option>
              </Select>
            </div>
          </div>

          <p className="mb-4 text-sm text-muted-foreground" aria-live="polite">
            {filtered ? t('countFiltered', { shown: shown.length, total: movies.length }) : t('count', { count: movies.length })}
          </p>

          {shown.length === 0 ? (
            <EmptyState
              compact
              icon={<Film />}
              title={t('emptyFiltered')}
              action={
                <Button variant="outline" onClick={clear}>
                  {t('clearFilters')}
                </Button>
              }
            />
          ) : (
            <MediaGrid>
              {shown.map((m) => (
                <MediaCard
                  key={m._id}
                  href={`/movies/${m._id}/watch`}
                  title={m.title}
                  titleProps={titleProps}
                  image={m.thumbnail_url}
                  placeholderIcon={<Film />}
                  meta={
                    <>
                      {m.year ? <span className="tabular-nums">{m.year}</span> : null}
                      {genresOf(m).length > 0 && <bdi dir="auto">{genresOf(m).join(' · ')}</bdi>}
                    </>
                  }
                />
              ))}
            </MediaGrid>
          )}
        </>
      )}
    </div>
  );
};
