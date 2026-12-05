'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Check, ChevronLeft, ChevronRight, Copy, Eye, Globe, Search, Users } from 'lucide-react';
import { useNavigate } from '@/lib/router';
import { api } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { useToast } from '@/contexts/ToastContext';
import { canLearn, isAdminRole } from '@/lib/languageAvailability';
import { contentProps, displayLanguageName } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Dialog } from '@/components/ui/Dialog';
import { EmptyState } from '@/components/ui/EmptyState';
import { Input, Select } from '@/components/ui/Input';
import { LanguageMark } from '@/components/ui/LanguageMark';
import { PageHeader } from '@/components/ui/PageHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { deckSwatch } from '@/components/decks/deckColors';
import type { DeckPreview } from '@/components/decks/types';
import type { Deck } from '@/types';

const PAGE_SIZE = 12;
const SEARCH_DEBOUNCE_MS = 300;

/** Practice → Shared decks: decks other learners share, previewed and copied into your own. */
export const SharedDecks: React.FC = () => {
  const t = useTranslations('decks.shared');
  const td = useTranslations('decks');
  const locale = useLocale();
  const { user } = useAuth();
  const { languages, currentTarget, currentSource } = useLanguagePrefs();
  const { success, error } = useToast();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const [languageId, setLanguageId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [decks, setDecks] = useState<Deck[] | null>(null);
  const [totalPages, setTotalPages] = useState(1);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [previewing, setPreviewing] = useState<Deck | null>(null);
  const [cloning, setCloning] = useState<string | null>(null);
  const [cloned, setCloned] = useState<Set<string>>(new Set());

  // Start on the language being learned, once it is known.
  const language = languageId ?? currentTarget?._id ?? '';
  const isAdmin = isAdminRole(user?.role);
  const learnable = useMemo(
    () => languages.filter((l) => canLearn(l, isAdmin) || l._id === currentTarget?._id),
    [languages, isAdmin, currentTarget?._id]
  );
  const nameOf = (id: string) => {
    const l = languages.find((x) => x._id === id);
    return l ? displayLanguageName(locale, l.abbreviation, l.name) : '';
  };

  // Typing waits for a pause before searching.
  useEffect(() => {
    const id = setTimeout(() => {
      setSearch(query.trim());
      setPage(1);
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(id);
  }, [query]);

  // Only the latest request's answer is shown; older ones are cancelled.
  useEffect(() => {
    const controller = new AbortController();
    setFailed(false);
    setDecks(null);
    api
      .getSharedDecks({ page, limit: PAGE_SIZE, ...(search && { search }), ...(language && { target_language_id: language }) }, controller.signal)
      .then((res) => {
        setDecks(res.data ?? []);
        setTotalPages(Math.max(1, (res.meta as { totalPages?: number } | undefined)?.totalPages ?? 1));
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [page, search, language, attempt]);

  const clone = async (deck: Deck) => {
    setCloning(deck._id);
    try {
      await api.cloneDeck(deck._id);
      setCloned((s) => new Set(s).add(deck._id));
      success(td('toast.cloned', { name: deck.name }));
    } catch (err) {
      error((err as { response?: { data?: { message?: string } } })?.response?.data?.message || td('toast.cloneFailed'));
    } finally {
      setCloning(null);
    }
  };

  const filtered = !!search || (!!language && language !== currentTarget?._id);
  const clearFilters = () => {
    setQuery('');
    setSearch('');
    setLanguageId(currentTarget?._id ?? '');
    setPage(1);
  };

  return (
    <div className="container py-8 sm:py-10">
      <PageHeader icon={<Globe />} title={t('title')} description={t('subtitle')}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              aria-label={t('searchPlaceholder')}
              dir={query ? 'auto' : undefined}
              className="h-11 ps-9"
            />
          </div>
          <div className="sm:w-56">
            <Select
              value={language}
              onChange={(e) => {
                setLanguageId(e.target.value);
                setPage(1);
              }}
              aria-label={t('languageFilter')}
              className="h-11"
            >
              <option value="">{t('allLanguages')}</option>
              {learnable.map((l) => (
                <option key={l._id} value={l._id}>
                  {displayLanguageName(locale, l.abbreviation, l.name)}
                </option>
              ))}
            </Select>
          </div>
        </div>
      </PageHeader>

      {failed ? (
        <EmptyState icon={<Globe />} title={t('failed')} action={<Button variant="outline" onClick={() => setAttempt((n) => n + 1)}>{t('retry')}</Button>} />
      ) : !decks ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-40 rounded-2xl" />
          ))}
        </div>
      ) : decks.length === 0 ? (
        <EmptyState
          icon={<Users />}
          title={filtered ? t('emptyFilteredTitle') : t('emptyTitle')}
          description={filtered ? t('emptyFiltered') : t('emptyBody')}
          action={
            filtered ? (
              <Button variant="outline" onClick={clearFilters}>
                {t('clearFilters')}
              </Button>
            ) : (
              <Button variant="outline" onClick={() => navigate('/decks')}>
                {t('goToMyDecks')}
              </Button>
            )
          }
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {decks.map((deck) => {
              const mine = !!user?._id && deck.user_id === user._id;
              const lang = languages.find((l) => l._id === deck.target_language_id);
              return (
                <Card key={deck._id} className="relative flex flex-col overflow-hidden p-5">
                  <span className={cn('absolute inset-x-0 top-0 h-1.5', deckSwatch(deck.color))} aria-hidden />
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="min-w-0 truncate font-semibold">
                      <bdi>{deck.name}</bdi>
                    </h2>
                    {lang && <LanguageMark code={lang.abbreviation} size="sm" />}
                  </div>
                  <p className="mt-1 truncate text-sm text-muted-foreground">
                    {t.rich('by', { name: deck.shared_by_name || t('unknownUser'), n: (c) => <bdi>{c}</bdi> })}
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {td('cardCount', { count: deck.card_count ?? 0 })}
                    {lang && <> · {nameOf(lang._id)}</>}
                  </p>
                  <div className="mt-auto flex gap-2 pt-4">
                    <Button variant="outline" size="sm" className="flex-1" onClick={() => setPreviewing(deck)}>
                      <Eye className="h-4 w-4" aria-hidden />
                      {t('preview')}
                    </Button>
                    {mine ? (
                      <Badge variant="muted" className="self-center">
                        {t('yours')}
                      </Badge>
                    ) : (
                      <CloneButton done={cloned.has(deck._id)} loading={cloning === deck._id} onClick={() => clone(deck)} />
                    )}
                  </div>
                </Card>
              );
            })}
          </div>

          {totalPages > 1 && (
            <nav className="mt-8 flex items-center justify-center gap-4" aria-label={t('pagination')}>
              <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                <ChevronLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
                {t('previous')}
              </Button>
              <span className="text-sm text-muted-foreground">{t('pageOf', { current: page, total: totalPages })}</span>
              <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
                {t('next')}
                <ChevronRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
              </Button>
            </nav>
          )}
        </>
      )}

      <PreviewDialog
        deck={previewing}
        nativeCode={currentSource?.abbreviation ?? null}
        mine={!!previewing && !!user?._id && previewing.user_id === user._id}
        cloned={!!previewing && cloned.has(previewing._id)}
        cloning={!!previewing && cloning === previewing._id}
        onClose={() => setPreviewing(null)}
        onClone={() => previewing && clone(previewing)}
      />
    </div>
  );
};

function CloneButton({ done, loading, onClick, size = 'sm' }: { done: boolean; loading: boolean; onClick: () => void; size?: 'sm' | 'lg' }) {
  const t = useTranslations('decks.shared');
  return (
    <Button size={size} variant={done ? 'soft' : 'default'} className="flex-1" onClick={onClick} loading={loading} disabled={done}>
      {!loading && (done ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />)}
      {done ? t('cloned') : loading ? t('cloning') : t('clone')}
    </Button>
  );
}

/** A sample of the deck's cards, so the learner knows what they're copying. */
function PreviewDialog({
  deck,
  nativeCode,
  mine,
  cloned,
  cloning,
  onClose,
  onClone,
}: {
  deck: Deck | null;
  nativeCode: string | null;
  mine: boolean;
  cloned: boolean;
  cloning: boolean;
  onClose: () => void;
  onClone: () => void;
}) {
  const t = useTranslations('decks.shared');
  const td = useTranslations('decks');
  const [preview, setPreview] = useState<DeckPreview | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!deck) return;
    const controller = new AbortController();
    setPreview(null);
    setFailed(false);
    api
      .getDeckPreview(deck._id, controller.signal)
      .then((res) => setPreview(res.data ?? null))
      .catch(() => !controller.signal.aborted && setFailed(true));
    return () => controller.abort();
  }, [deck]);

  const deckLang = preview?.deck.language?.abbreviation ?? null;
  const promptCode = (l: 'native' | 'english' | 'unknown') => (l === 'native' ? nativeCode : l === 'english' ? 'en' : null);

  return (
    <Dialog
      open={!!deck}
      onClose={onClose}
      size="lg"
      title={deck ? <bdi>{deck.name}</bdi> : ''}
      description={deck ? td('cardCount', { count: preview?.total ?? deck.card_count ?? 0 }) : undefined}
      footer={
        mine ? (
          <Button variant="outline" onClick={onClose}>
            {t('close')}
          </Button>
        ) : (
          <CloneButton size="lg" done={cloned} loading={cloning} onClick={onClone} />
        )
      }
    >
      {failed ? (
        <p className="py-6 text-center text-sm text-muted-foreground">{t('previewFailed')}</p>
      ) : !preview ? (
        <div className="space-y-2">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-14 rounded-xl" />
          ))}
        </div>
      ) : preview.cards.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">{t('previewEmpty')}</p>
      ) : (
        <>
          <ul className="divide-y rounded-xl border">
            {preview.cards.map((card) => (
              <li key={card._id} className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <span {...contentProps(deckLang)} className="font-medium">
                  {card.target}
                </span>
                {card.prompt && (
                  <span {...contentProps(promptCode(card.prompt_language))} className="text-sm text-muted-foreground">
                    {card.prompt}
                  </span>
                )}
              </li>
            ))}
          </ul>
          {preview.total > preview.cards.length && (
            <p className="mt-3 text-center text-xs text-muted-foreground">{t('previewMore', { count: preview.total - preview.cards.length })}</p>
          )}
        </>
      )}
    </Dialog>
  );
}
