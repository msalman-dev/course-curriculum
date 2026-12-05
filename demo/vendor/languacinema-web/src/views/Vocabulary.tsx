'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { BookA, CheckCircle2, Plus, BookmarkCheck, SearchX, Map as MapIcon } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { api } from '@/lib/api';
import { pronunciationLoader } from '@/lib/pronunciation';
import { cn } from '@/lib/utils';
import { contentProps, displayLanguageName } from '@/lib/languages';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { useToast } from '@/contexts/ToastContext';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatTile } from '@/components/ui/StatTile';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { Select } from '@/components/ui/Input';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { AddToReviewDialog } from '@/components/words/AddToReviewDialog';
import { PlayerButton } from '@/components/words/AudioButton';
import { Pagination } from '@/components/words/Pagination';
import { SearchField } from '@/components/words/SearchField';
import { WORD_CARD_TYPES, addCards, type WordCardType } from '@/components/words/cardTypes';
import { useDebouncedValue } from '@/components/words/hooks';
import { useLearningAudio } from '@/components/words/useLearningAudio';
import type { Level, Word, WordType } from '@/types';

const LIMIT = 20;

type Populated = { _id?: string; name?: string; abbreviation?: string };
const nameOf = (v: unknown): string | null => (v && typeof v === 'object' ? (v as Populated).abbreviation || (v as Populated).name || null : null);

/** The learner's word list for the language they're learning: search, filter, listen, review, mark learned. */
export const Vocabulary: React.FC = () => {
  const t = useTranslations('vocabulary');
  const format = useFormatter();
  const locale = useLocale();
  const { isAuthenticated } = useAuth();
  const { targetLanguageId, currentTarget } = useLanguagePrefs();
  const { success, error } = useToast();
  const code = currentTarget?.abbreviation?.toLowerCase();

  const [words, setWords] = useState<Word[] | null>(null);
  const [wordTypes, setWordTypes] = useState<WordType[]>([]);
  const [levels, setLevels] = useState<Level[]>([]);
  const [isFetching, setIsFetching] = useState(true);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState('');
  const search = useDebouncedValue(query.trim(), 300);
  const [wordType, setWordType] = useState('');
  const [level, setLevel] = useState('');
  // A new search or filter starts from the first page (without a second request).
  const filterKey = JSON.stringify([search, wordType, level, targetLanguageId]);
  const [paging, setPaging] = useState({ key: filterKey, page: 1 });
  const page = paging.key === filterKey ? paging.page : 1;
  const setPage = (p: number) => setPaging({ key: filterKey, page: p });
  const [totalPages, setTotalPages] = useState(1);
  const [results, setResults] = useState(0);
  const [languageTotal, setLanguageTotal] = useState<number | null>(null);
  const [learnedCount, setLearnedCount] = useState<number | null>(null);
  const [reload, setReload] = useState(0);

  // word id → a card id, for the words already in one of the learner's decks
  const [reviewMap, setReviewMap] = useState<Record<string, string>>({});
  const [learned, setLearned] = useState<Set<string>>(new Set());
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deckFor, setDeckFor] = useState<Word | null>(null);
  const listTop = useRef<HTMLDivElement>(null);

  const audio = useLearningAudio((reason) => error(reason === 'unavailable' ? t('toast.audioFailed') : t('toast.playFailed')));

  useEffect(() => {
    Promise.all([api.getWordTypes(), api.getLevels()])
      .then(([types, lv]) => {
        if (types.success && types.data) setWordTypes(types.data);
        if (lv.success && lv.data) setLevels(lv.data);
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return setLearnedCount(null);
    api
      .getLearnedWordsCount()
      .then((r) => r.success && r.data && setLearnedCount(r.data.count))
      .catch(() => undefined);
  }, [isAuthenticated]);

  useEffect(() => setLanguageTotal(null), [targetLanguageId]);

  useEffect(() => {
    if (!targetLanguageId) return;
    const ctrl = new AbortController();
    setIsFetching(true);
    setFailed(false);
    const filtered = !!(search || wordType || level);
    api
      .getWords(
        {
          target_language_id: targetLanguageId,
          page,
          limit: LIMIT,
          ...(search ? { search } : {}),
          ...(wordType ? { word_type_id: wordType } : {}),
          ...(level ? { level_id: level } : {}),
        },
        { signal: ctrl.signal }
      )
      .then(async (r) => {
        if (ctrl.signal.aborted || !r.success || !r.data) return;
        const meta = r.meta as { total?: number; totalPages?: number } | undefined;
        setWords(r.data);
        setResults(meta?.total ?? r.data.length);
        setTotalPages(meta?.totalPages || 1);
        if (!filtered) setLanguageTotal(meta?.total ?? null);
        const ids = r.data.map((w) => w._id);
        if (isAuthenticated && ids.length) {
          const [inReview, learnedResp] = await Promise.all([
            api.checkWordsInReview(ids).catch(() => null),
            api.checkWordsLearnedStatus(ids).catch(() => null),
          ]);
          if (ctrl.signal.aborted) return;
          if (inReview?.success) setReviewMap(inReview.data?.reviewMap ?? {});
          if (learnedResp?.success) setLearned(new Set(learnedResp.data?.learnedWordIds ?? []));
        }
      })
      .catch((e) => {
        if (!ctrl.signal.aborted && e?.code !== 'ERR_CANCELED') setFailed(true);
      })
      .finally(() => {
        if (!ctrl.signal.aborted) setIsFetching(false);
      });
    return () => ctrl.abort();
  }, [isAuthenticated, targetLanguageId, search, wordType, level, page, reload]);

  const goToPage = (p: number) => {
    setPage(p);
    listTop.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };

  const addToReview = async (word: Word, { deckId, slugs }: { deckId: string | null; slugs: WordCardType[] }) => {
    const r = await addCards(slugs, (slug) => api.addWordToReview({ word_id: word._id, deck_id: deckId, card_type_slug: slug }));
    const names = (list: WordCardType[]) => format.list(list.map((s) => t(`cardTypes.${s}.name`)), { type: 'conjunction' });
    if (r.added.length) success(t('toast.addedWithTypes', { word: word.target_text, types: names(r.added) }));
    else if (r.existing.length) success(t('toast.alreadyInDeck', { word: word.target_text }));
    if (r.failed.length) error(t('toast.cardsNotAdded', { types: names(r.failed) }));
    const saved = r.added.length + r.existing.length > 0;
    if (saved) setReviewMap((m) => ({ ...m, [word._id]: r.firstCardId || 'existing' }));
    return saved;
  };

  const removeFromReview = async (word: Word) => {
    setBusyId(word._id);
    try {
      // A word can have several cards (one per card type): remove them all.
      const check = await api.checkWordInReview(word._id);
      const ids: string[] = (check.data?.cards ?? (check.data?.card ? [check.data.card] : [])).map((c: { _id: string }) => c._id);
      if (!ids.length) return error(t('toast.cardNotFound'));
      for (const id of ids) {
        const r = await api.removeWordFromReview(id);
        if (!r.success) return error(t('toast.removeFailed'));
      }
      success(t('toast.removed', { word: word.target_text }));
      setReviewMap((m) => {
        const next = { ...m };
        delete next[word._id];
        return next;
      });
    } catch {
      error(t('toast.removeFailed'));
    } finally {
      setBusyId(null);
    }
  };

  const toggleLearned = async (word: Word) => {
    const next = !learned.has(word._id);
    const apply = (on: boolean) =>
      setLearned((prev) => {
        const s = new Set(prev);
        if (on) s.add(word._id);
        else s.delete(word._id);
        return s;
      });
    apply(next);
    setBusyId(word._id);
    try {
      const r = await api.markWordAsLearned(word._id, next);
      if (!r.success) throw new Error();
      success(next ? t('toast.markedLearned', { word: word.target_text }) : t('toast.markedNotLearned', { word: word.target_text }));
      setLearnedCount((c) => (c == null ? c : Math.max(0, c + (next ? 1 : -1))));
    } catch {
      apply(!next);
      error(t('toast.statusFailed'));
    } finally {
      setBusyId(null);
    }
  };

  const hasFilters = !!(query || wordType || level);
  const resetFilters = () => {
    setQuery('');
    setWordType('');
    setLevel('');
  };
  const languageName = currentTarget ? displayLanguageName(locale, currentTarget.abbreviation, currentTarget.name) : '';
  const levelOptions = useMemo(() => levels.map((l) => ({ id: l._id, label: l.abbreviation || l.name })), [levels]);

  return (
    <div className="container py-8 sm:py-10">
      <PageHeader
        icon={<BookA />}
        title={languageName ? t('list.titleIn', { language: languageName }) : t('list.title')}
        description={t('list.subtitle')}
      />

      {isAuthenticated && (
        <div className="mb-6 grid grid-cols-2 gap-3 lg:max-w-2xl">
          <StatTile icon={<BookA />} label={t('list.totalWords')} value={languageTotal == null ? <NumberPlaceholder /> : format.number(languageTotal)} />
          <StatTile
            icon={<CheckCircle2 />}
            tone="success"
            label={t('list.wordsLearned')}
            value={learnedCount == null ? <NumberPlaceholder /> : format.number(learnedCount)}
          />
        </div>
      )}

      <div ref={listTop} className="mb-4 flex scroll-mt-24 flex-col gap-3 md:flex-row md:items-center">
        <SearchField value={query} onChange={setQuery} label={t('list.searchPlaceholder')} busy={isFetching && !!words} className="md:flex-1" />
        <div className="grid grid-cols-2 gap-3 md:flex">
          <Select value={wordType} onChange={(e) => setWordType(e.target.value)} aria-label={t('list.wordType')} className="h-11 md:w-44">
            <option value="">{t('list.allTypes')}</option>
            {wordTypes.map((type) => (
              <option key={type._id} value={type._id}>
                {type.name}
              </option>
            ))}
          </Select>
          <Select value={level} onChange={(e) => setLevel(e.target.value)} aria-label={t('list.level')} className="h-11 md:w-36">
            <option value="">{t('list.allLevels')}</option>
            {levelOptions.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="mb-3 flex min-h-9 items-center justify-between gap-3 text-sm text-muted-foreground" aria-live="polite">
        <span>{words ? t('list.results', { count: results }) : ''}</span>
        {hasFilters && !!words?.length && (
          <Button variant="ghost" size="sm" onClick={resetFilters}>
            {t('list.clearFilters')}
          </Button>
        )}
      </div>

      {words === null ? (
        failed ? (
          <EmptyState icon={<SearchX />} title={t('list.loadFailed')} action={<Button onClick={() => setReload((n) => n + 1)}>{t('list.retry')}</Button>} />
        ) : (
          <ListSkeleton />
        )
      ) : words.length === 0 ? (
        hasFilters ? (
          <EmptyState
            icon={<SearchX />}
            title={search ? t('list.noMatch', { query: search }) : t('list.noMatchFilters')}
            description={t('list.noMatchHint')}
            action={
              <Button variant="outline" onClick={resetFilters}>
                {t('list.clearFilters')}
              </Button>
            }
          />
        ) : (
          <EmptyState
            icon={<BookA />}
            title={t('list.emptyTitle')}
            description={t('list.emptyHint')}
            action={
              <Link href="/stories" className={buttonVariants()}>
                <MapIcon className="h-4 w-4" aria-hidden />
                {t('list.openCourse')}
              </Link>
            }
          />
        )
      ) : (
        <Card className={cn('divide-y overflow-hidden transition-opacity', isFetching && 'opacity-60')}>
          {words.map((word) => {
            const inReview = word._id in reviewMap;
            const isLearned = learned.has(word._id);
            const typeName = nameOf(word.word_type_id);
            const levelName = nameOf(word.level_id);
            return (
              <div key={word._id} className="relative flex items-center gap-3 px-4 py-3 transition-colors hover:bg-accent/60 sm:px-5">
                {word.audio ? (
                  <PlayerButton
                    player={audio}
                    playKey={word._id}
                    size="sm"
                    label={t('list.listenTo', { word: word.target_text })}
                    load={pronunciationLoader('word', word._id, word.audio)}
                  />
                ) : (
                  // Nothing to play: no button, the rows stay aligned.
                  <span className="h-8 w-8 shrink-0" aria-hidden />
                )}
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/vocabulary/${word._id}`}
                    className="font-semibold after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring"
                  >
                    <span {...contentProps(code)}>{word.target_text}</span>
                  </Link>
                  {(word.gender || word.plural) && (
                    <p className="truncate text-sm text-muted-foreground">
                      {word.gender && <span {...contentProps(code)}>{word.gender}</span>}
                      {word.gender && word.plural && <span aria-hidden> · </span>}
                      {word.plural && (
                        <>
                          {t('list.pluralLabel')} <span {...contentProps(code)}>{word.plural}</span>
                        </>
                      )}
                    </p>
                  )}
                </div>
                <div className="hidden shrink-0 items-center gap-1.5 sm:flex">
                  {typeName && <Badge variant="muted">{typeName}</Badge>}
                  {levelName && (
                    <Badge variant="outline" dir="ltr">
                      {levelName}
                    </Badge>
                  )}
                </div>
                {isAuthenticated && (
                  <div className="relative z-10 flex shrink-0 items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      disabled={busyId === word._id}
                      onClick={() => (inReview ? removeFromReview(word) : setDeckFor(word))}
                      aria-label={inReview ? t('list.removeFromReviewsWord', { word: word.target_text }) : t('list.addToDeckWord', { word: word.target_text })}
                      title={inReview ? t('list.removeFromReviews') : t('list.addToDeck')}
                      className={inReview ? 'text-primary' : 'text-muted-foreground'}
                    >
                      {inReview ? <BookmarkCheck className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      disabled={busyId === word._id}
                      onClick={() => toggleLearned(word)}
                      aria-pressed={isLearned}
                      aria-label={t('list.learnedWord', { word: word.target_text })}
                      title={isLearned ? t('list.unmarkLearned') : t('list.markLearned')}
                      className={isLearned ? 'bg-success/10 text-success hover:bg-success/15 hover:text-success' : 'text-muted-foreground'}
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden />
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </Card>
      )}

      {words && words.length > 0 && (
        <div className="mt-5 flex justify-center">
          <Pagination page={page} totalPages={totalPages} onChange={goToPage} />
        </div>
      )}

      {deckFor && (
        <AddToReviewDialog
          open
          onClose={() => setDeckFor(null)}
          title={t('addModal.titlePlain')}
          itemText={deckFor.target_text}
          itemLanguage={code}
          cardTypes={WORD_CARD_TYPES}
          onSubmit={(choice) => addToReview(deckFor, choice)}
        />
      )}
    </div>
  );
};

/** A loading number inside StatTile's <p> (so a span, not Skeleton's div). */
const NumberPlaceholder = () => <span className="inline-block h-6 w-12 animate-pulse rounded-md bg-muted align-middle" aria-hidden />;

function ListSkeleton() {
  return (
    <Card className="divide-y overflow-hidden">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="flex items-center gap-3 px-5 py-4">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-4 w-32" />
          <Skeleton className="ms-auto h-5 w-16 rounded-full" />
        </div>
      ))}
    </Card>
  );
}
