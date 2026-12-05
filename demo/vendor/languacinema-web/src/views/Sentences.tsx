'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFormatter, useTranslations } from 'next-intl';
import { BookmarkCheck, LayoutGrid, List as ListIcon, MessageSquareText, Plus, SearchX } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { api } from '@/lib/api';
import { pronunciationLoader } from '@/lib/pronunciation';
import { cn } from '@/lib/utils';
import { contentProps } from '@/lib/languages';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { useToast } from '@/contexts/ToastContext';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { Select } from '@/components/ui/Input';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { MissingTranslationNote, OtherTranslationsList, ShowOtherTranslationsToggle } from '@/components/common/OtherTranslations';
import { AddToReviewDialog } from '@/components/words/AddToReviewDialog';
import { PlayerButton } from '@/components/words/AudioButton';
import { Pagination } from '@/components/words/Pagination';
import { SearchField } from '@/components/words/SearchField';
import { SENTENCE_CARD_TYPES, addCards, type SentenceCardType } from '@/components/words/cardTypes';
import { useDebouncedValue } from '@/components/words/hooks';
import { useLearningAudio } from '@/components/words/useLearningAudio';
import type { Level, Sentence } from '@/types';

/** Server-side orderings (GET /sentences ?sort=&order=). */
const SORTS = {
  newest: { sort: 'created_at', order: 'desc' },
  oldest: { sort: 'created_at', order: 'asc' },
  az: { sort: 'target_text', order: 'asc' },
} as const;
type SortKey = keyof typeof SORTS;
const PER_PAGE = [10, 20, 50];

const translationText = (s: Sentence): string | null =>
  !s.translation ? null : typeof s.translation === 'string' ? s.translation : s.translation.text || null;

/**
 * The translation under a sentence in a list: the learner's native language, else (on request)
 * the other languages. Guests get none in lists (the server sends none).
 */
const SentenceTranslation: React.FC<{ sentence: Sentence; showOthers: boolean; className?: string }> = ({ sentence, showOthers, className }) => {
  const text = translationText(sentence);
  if (text)
    return (
      <p className={cn('text-start text-sm text-muted-foreground', className)}>
        <bdi dir="auto">{text}</bdi>
      </p>
    );
  if (!showOthers || !sentence.translationMissing || !sentence.translations?.length) return null;
  return <OtherTranslationsList translations={sentence.translations} className={className} />;
};

/** Every sentence in the language being learned: search, level, order, listen, add to review. */
export const Sentences: React.FC = () => {
  const t = useTranslations('vocabulary');
  const format = useFormatter();
  const { isAuthenticated } = useAuth();
  const { targetLanguageId, currentTarget } = useLanguagePrefs();
  const { success, error } = useToast();
  const code = currentTarget?.abbreviation?.toLowerCase();

  const [sentences, setSentences] = useState<Sentence[] | null>(null);
  const [levels, setLevels] = useState<Level[]>([]);
  const [isFetching, setIsFetching] = useState(true);
  const [failed, setFailed] = useState(false);
  const [reload, setReload] = useState(0);
  const [query, setQuery] = useState('');
  const search = useDebouncedValue(query.trim(), 300);
  const [level, setLevel] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('newest');
  const [view, setView] = useState<'list' | 'grid'>('list');
  const [limit, setLimit] = useState(10);
  // A new search, filter or order starts from the first page (without a second request).
  const filterKey = JSON.stringify([search, level, sortBy, limit, targetLanguageId]);
  const [paging, setPaging] = useState({ key: filterKey, page: 1 });
  const page = paging.key === filterKey ? paging.page : 1;
  const setPage = (p: number) => setPaging({ key: filterKey, page: p });
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [inReview, setInReview] = useState<Record<string, boolean>>({});
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [bulkAdding, setBulkAdding] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deckFor, setDeckFor] = useState<Sentence | null>(null);
  const [showOthers, setShowOthers] = useState(false);
  const listTop = useRef<HTMLDivElement>(null);

  const audio = useLearningAudio((reason) => error(reason === 'unavailable' ? t('toast.audioFailed') : t('toast.playFailed')));

  useEffect(() => {
    api
      .getLevels()
      .then((r) => r.success && r.data && setLevels(r.data))
      .catch(() => undefined);
  }, []);

  const levelAbbr = useMemo(() => {
    const byId = new Map(levels.map((l) => [l._id, l.abbreviation || l.name]));
    return (s: Sentence): string | null => {
      const lvl = s.level_id as unknown;
      if (!lvl) return null;
      if (typeof lvl === 'object') return (lvl as Level).abbreviation || (lvl as Level).name || null;
      return byId.get(String(lvl)) ?? null;
    };
  }, [levels]);

  const levelAbbreviation = levels.find((l) => l._id === level)?.abbreviation;

  useEffect(() => {
    if (!targetLanguageId) return;
    const ctrl = new AbortController();
    setIsFetching(true);
    setFailed(false);
    api
      .getSentences(
        {
          target_language_id: targetLanguageId,
          page,
          limit,
          ...SORTS[sortBy],
          ...(search ? { search } : {}),
          ...(levelAbbreviation ? { level_abbreviation: levelAbbreviation } : {}),
        },
        { signal: ctrl.signal }
      )
      .then((r) => {
        if (ctrl.signal.aborted || !r.success || !r.data) return;
        const meta = r.meta as { total?: number; totalPages?: number } | undefined;
        setSentences(r.data);
        setTotal(meta?.total ?? r.data.length);
        setTotalPages(meta?.totalPages || Math.ceil((meta?.total ?? 0) / limit) || 1);
        // Signed in, each row says whether it is already in one of the learner's decks.
        setInReview(Object.fromEntries(r.data.map((s) => [s._id, !!s.in_review])));
        setSelected(new Set());
      })
      .catch((e) => {
        if (!ctrl.signal.aborted && e?.code !== 'ERR_CANCELED') setFailed(true);
      })
      .finally(() => {
        if (!ctrl.signal.aborted) setIsFetching(false);
      });
    return () => ctrl.abort();
  }, [targetLanguageId, isAuthenticated, search, levelAbbreviation, sortBy, page, limit, reload]);

  const goToPage = (p: number) => {
    setPage(p);
    listTop.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };

  const addToReview = async (sentence: Sentence, { deckId, slugs }: { deckId: string | null; slugs: SentenceCardType[] }) => {
    const r = await addCards(slugs, (slug) => api.addSentenceToReview({ sentence_id: sentence._id, deck_id: deckId, card_type_slug: slug }));
    const names = (list: SentenceCardType[]) => format.list(list.map((s) => t(`cardTypes.${s}.name`)), { type: 'conjunction' });
    if (r.added.length) success(t('toast.sentenceAddedWithTypes', { types: names(r.added) }));
    else if (r.existing.length) success(t('toast.sentenceAlreadyInDeck'));
    if (r.failed.length) error(t('toast.cardsNotAdded', { types: names(r.failed) }));
    const saved = r.added.length + r.existing.length > 0;
    if (saved) setInReview((m) => ({ ...m, [sentence._id]: true }));
    return saved;
  };

  const removeFromReview = async (sentence: Sentence) => {
    setBusyId(sentence._id);
    try {
      const r = await api.removeSentenceFromReview(sentence._id, [...SENTENCE_CARD_TYPES]);
      if (!r.success) throw new Error();
      success(t('toast.sentenceRemoved'));
      setInReview((m) => ({ ...m, [sentence._id]: false }));
    } catch {
      error(t('toast.sentenceRemoveFailed'));
    } finally {
      setBusyId(null);
    }
  };

  const bulkAdd = async () => {
    const ids = [...selected].filter((id) => !inReview[id]);
    if (!ids.length) return setSelected(new Set());
    setBulkAdding(true);
    let added = 0;
    for (const id of ids) {
      try {
        const r = await api.addSentenceToReview({ sentence_id: id, card_type_slug: 'vocab_sentence_translate' });
        if (r.success) {
          added++;
          setInReview((m) => ({ ...m, [id]: true }));
        }
      } catch {
        /* already in review: skip */
      }
    }
    if (added) success(t('toast.sentencesBulkAdded', { count: added }));
    setSelected(new Set());
    setBulkAdding(false);
  };

  // The detail page's previous/next follow this list's order.
  const rememberOrder = () => {
    try {
      sessionStorage.setItem('sentenceNavList', JSON.stringify((sentences ?? []).map((s) => s._id)));
    } catch {
      /* storage unavailable */
    }
  };

  const toggle = (id: string) =>
    setSelected((prev) => {
      const s = new Set(prev);
      if (s.has(id)) s.delete(id);
      else s.add(id);
      return s;
    });

  const hasFilters = !!(query || level);
  const resetFilters = () => {
    setQuery('');
    setLevel('');
  };
  const list = sentences ?? [];
  const allSelected = list.length > 0 && list.every((s) => selected.has(s._id));
  const fromItem = total === 0 ? 0 : (page - 1) * limit + 1;
  const toItem = Math.min(page * limit, total);

  const actions = (s: Sentence) =>
    isAuthenticated && (
      <Button
        variant="ghost"
        size="icon-sm"
        disabled={busyId === s._id}
        onClick={() => (inReview[s._id] ? removeFromReview(s) : setDeckFor(s))}
        aria-label={inReview[s._id] ? t('list.removeFromReviews') : t('list.addToDeck')}
        title={inReview[s._id] ? t('list.removeFromReviews') : t('list.addToDeck')}
        className={cn('relative z-10', inReview[s._id] ? 'text-primary' : 'text-muted-foreground')}
      >
        {inReview[s._id] ? <BookmarkCheck className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
      </Button>
    );

  const audioButton = (s: Sentence) =>
    s.audio ? (
      <PlayerButton player={audio} playKey={s._id} size="sm" load={pronunciationLoader('sentence', s._id, s.audio)} />
    ) : (
      // Nothing to play: no button, the rows stay aligned.
      <span className="h-8 w-8 shrink-0" aria-hidden />
    );

  const titleLink = (s: Sentence, className?: string) => (
    <Link
      href={`/sentences/${s._id}`}
      onClick={rememberOrder}
      className={cn(
        'font-semibold after:absolute after:inset-0 after:content-[""] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring',
        className
      )}
    >
      <span {...contentProps(code)} className="block text-start">
        {s.target_text}
      </span>
    </Link>
  );

  const meta = (s: Sentence) => {
    const lv = levelAbbr(s);
    return (
      <>
        {lv && (
          <Badge variant="outline" dir="ltr">
            {lv}
          </Badge>
        )}
        {isAuthenticated && inReview[s._id] && <Badge variant="success">{t('sentences.inReview')}</Badge>}
      </>
    );
  };

  return (
    <div className="container py-8 sm:py-10">
      <PageHeader icon={<MessageSquareText />} title={t('sentences.title')} description={t('sentences.subtitle')} />

      <div ref={listTop} className="scroll-mt-24 space-y-3">
        <SearchField value={query} onChange={setQuery} label={t('sentences.searchPlaceholder')} busy={isFetching && !!sentences} />
        <div className="flex flex-wrap items-center gap-3">
          {levels.length > 0 && (
            <div role="group" aria-label={t('list.level')} className="scrollbar-none -mx-4 flex w-[calc(100%+2rem)] gap-2 overflow-x-auto px-4 sm:mx-0 sm:w-auto sm:flex-1 sm:px-0">
              <Chip selected={level === ''} onClick={() => setLevel('')}>
                {t('sentences.allLevelsPill')}
              </Chip>
              {levels.map((l) => (
                <Chip key={l._id} selected={level === l._id} onClick={() => setLevel(l._id)}>
                  <span dir="ltr">{l.abbreviation || l.name}</span>
                </Chip>
              ))}
            </div>
          )}
          <div className="flex items-center gap-2 ms-auto">
            <Select value={sortBy} onChange={(e) => setSortBy(e.target.value as SortKey)} aria-label={t('sentences.sortBy')} className="h-9 w-auto">
              {(Object.keys(SORTS) as SortKey[]).map((k) => (
                <option key={k} value={k}>
                  {t(`sentences.sort.${k}`)}
                </option>
              ))}
            </Select>
            <SegmentedControl
              size="sm"
              label={t('sentences.viewLabel')}
              value={view}
              onChange={setView}
              options={[
                { value: 'list', label: <span className="sr-only">{t('sentences.listView')}</span>, icon: <ListIcon className="h-4 w-4" aria-hidden /> },
                { value: 'grid', label: <span className="sr-only">{t('sentences.gridView')}</span>, icon: <LayoutGrid className="h-4 w-4" aria-hidden /> },
              ]}
            />
          </div>
        </div>
      </div>

      <div className="mb-3 mt-4 flex min-h-9 flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground" aria-live="polite">
        <span>{sentences ? t('sentences.showing', { from: fromItem, to: toItem, total }) : ''}</span>
        <div className="flex items-center gap-2">
          {hasFilters && list.length > 0 && (
            <Button variant="ghost" size="sm" onClick={resetFilters}>
              {t('list.clearFilters')}
            </Button>
          )}
          {isAuthenticated && view === 'list' && list.length > 0 && (
            <label className="inline-flex cursor-pointer items-center gap-2 px-2 text-sm">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={() => setSelected(allSelected ? new Set() : new Set(list.map((s) => s._id)))}
                className="h-4 w-4 cursor-pointer rounded border-input accent-primary"
              />
              {t('sentences.selectAll')}
            </label>
          )}
        </div>
      </div>

      {/* Some sentences have no translation in the learner's language: say so and offer the others. */}
      {isAuthenticated && list.some((s) => s.translationMissing) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-muted/40 px-4 py-3">
          <MissingTranslationNote />
          {list.some((s) => s.translationMissing && s.translations?.length) && <ShowOtherTranslationsToggle checked={showOthers} onChange={setShowOthers} />}
        </div>
      )}

      {isAuthenticated && selected.size > 0 && (
        <div className="sticky top-20 z-20 mb-4 flex items-center justify-between gap-4 rounded-2xl border border-primary/30 bg-card px-4 py-3 shadow-lift">
          <span className="text-sm font-medium">{t('sentences.selected', { count: selected.size })}</span>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setSelected(new Set())}>
              {t('sentences.clear')}
            </Button>
            <Button size="sm" onClick={bulkAdd} loading={bulkAdding}>
              {!bulkAdding && <Plus className="h-4 w-4" aria-hidden />}
              {t('addModal.add')}
            </Button>
          </div>
        </div>
      )}

      {sentences === null ? (
        failed ? (
          <EmptyState icon={<SearchX />} title={t('list.loadFailed')} action={<Button onClick={() => setReload((n) => n + 1)}>{t('list.retry')}</Button>} />
        ) : (
          <div className="space-y-3">
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="h-16 rounded-2xl" />
            ))}
          </div>
        )
      ) : list.length === 0 ? (
        hasFilters ? (
          <EmptyState
            icon={<SearchX />}
            title={search ? t('list.noMatch', { query: search }) : t('list.noMatchFilters')}
            description={t('sentences.noMatchHint')}
            action={
              <Button variant="outline" onClick={resetFilters}>
                {t('list.clearFilters')}
              </Button>
            }
          />
        ) : (
          <EmptyState icon={<MessageSquareText />} title={t('sentences.emptyTitle')} description={t('sentences.emptyHint')} />
        )
      ) : view === 'grid' ? (
        <div className={cn('grid grid-cols-1 gap-4 transition-opacity sm:grid-cols-2 xl:grid-cols-3', isFetching && 'opacity-60')}>
          {list.map((s) => (
            <Card key={s._id} interactive className="relative flex flex-col p-4">
              <div className="mb-2 flex items-center gap-2">
                {meta(s)}
                <span className="ms-auto">{audioButton(s)}</span>
              </div>
              {titleLink(s, 'flex-1')}
              <SentenceTranslation sentence={s} showOthers={showOthers} className="mt-1" />
              {isAuthenticated && <div className="mt-3 flex justify-end border-t pt-3">{actions(s)}</div>}
            </Card>
          ))}
        </div>
      ) : (
        <Card className={cn('divide-y overflow-hidden transition-opacity', isFetching && 'opacity-60')}>
          {list.map((s) => (
            <div key={s._id} className="relative flex items-start gap-3 px-4 py-3 transition-colors hover:bg-accent/60 sm:px-5">
              {isAuthenticated && (
                <input
                  type="checkbox"
                  checked={selected.has(s._id)}
                  onChange={() => toggle(s._id)}
                  aria-label={t('sentences.selectOne', { sentence: s.target_text })}
                  className="relative z-10 mt-2.5 h-4 w-4 shrink-0 cursor-pointer rounded border-input accent-primary"
                />
              )}
              {audioButton(s)}
              <div className="min-w-0 flex-1 pt-1">
                {titleLink(s)}
                <SentenceTranslation sentence={s} showOthers={showOthers} className="mt-0.5" />
              </div>
              <div className="flex shrink-0 items-center gap-1.5 pt-1">{meta(s)}</div>
              {actions(s)}
            </div>
          ))}
        </Card>
      )}

      {sentences && list.length > 0 && (
        <div className="mt-5 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <Pagination page={page} totalPages={totalPages} onChange={goToPage} />
          <Select value={limit} onChange={(e) => setLimit(Number(e.target.value))} aria-label={t('sentences.perPageLabel')} className="h-9 w-auto">
            {PER_PAGE.map((n) => (
              <option key={n} value={n}>
                {t('sentences.perPage', { count: n })}
              </option>
            ))}
          </Select>
        </div>
      )}

      {deckFor && (
        <AddToReviewDialog
          open
          onClose={() => setDeckFor(null)}
          title={t('addModal.titleSentence')}
          itemText={deckFor.target_text}
          itemLanguage={code}
          cardTypes={SENTENCE_CARD_TYPES}
          onSubmit={(choice) => addToReview(deckFor, choice)}
        />
      )}
    </div>
  );
};
