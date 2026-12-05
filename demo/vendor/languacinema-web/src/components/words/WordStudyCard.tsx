'use client';

import React, { useEffect, useState } from 'react';
import { useFormatter, useTranslations } from 'next-intl';
import { BookmarkCheck, CheckCircle2, ChevronDown, Layers, Pencil, Plus, Trash2 } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { api } from '@/lib/api';
import { cn } from '@/lib/utils';
import { useToast } from '@/contexts/ToastContext';
import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { Card } from '@/components/ui/Card';
import { Menu, MenuItem, MenuSeparator } from '@/components/ui/Menu';
import { Skeleton } from '@/components/ui/Skeleton';
import type { Word } from '@/types';
import { AddToReviewDialog } from './AddToReviewDialog';
import { WORD_CARD_TYPES, addCards, slugsOfCards, type WordCardType } from './cardTypes';

type ReviewCard = { _id: string; deck_id?: string; deck_card_type_id?: { slug?: string } | string | null };
interface Progress {
  is_learned: boolean;
  review_count: number;
  last_reviewed_at?: string;
}

/**
 * The signed-in learner's own state for a word, from the server: learned or not, how often
 * it was reviewed, whether it's in a deck. And the two things to do with it: review it, mark it learned.
 */
export function WordStudyCard({ word, languageCode }: { word: Word; languageCode?: string }) {
  const t = useTranslations('vocabulary');
  const format = useFormatter();
  const { success, error } = useToast();
  const [progress, setProgress] = useState<Progress | null>(null);
  const [cards, setCards] = useState<ReviewCard[] | null>(null);
  const [dialog, setDialog] = useState<'add' | 'manage' | null>(null);
  const [busy, setBusy] = useState(false);

  const loadCards = async () => {
    try {
      const r = await api.checkWordInReview(word._id);
      setCards(r.data?.inReview ? ((r.data.cards as ReviewCard[]) ?? (r.data.card ? [r.data.card] : [])) : []);
    } catch {
      setCards([]);
    }
  };

  useEffect(() => {
    setProgress(null);
    setCards(null);
    api
      .getWordProgress(word._id)
      .then((r) => r.success && r.data && setProgress(r.data))
      .catch(() => setProgress({ is_learned: false, review_count: 0 }));
    void loadCards();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word._id]);

  const toggleLearned = async () => {
    if (!progress) return;
    const next = !progress.is_learned;
    setProgress({ ...progress, is_learned: next });
    try {
      const r = await api.markWordAsLearned(word._id, next);
      if (!r.success) throw new Error(r.message);
      success(next ? t('word.toast.markedLearned') : t('word.toast.markedNotLearned'));
    } catch {
      setProgress((p) => (p ? { ...p, is_learned: !next } : p));
      error(t('toast.statusFailed'));
    }
  };

  const remove = async () => {
    setBusy(true);
    try {
      // The word endpoint removes one card at a time.
      for (const c of cards ?? []) await api.removeWordFromReview(c._id);
      success(t('word.toast.wordRemoved'));
      setCards([]);
    } catch (e: any) {
      error(e?.response?.data?.message || t('toast.removeFailed'));
      void loadCards();
    } finally {
      setBusy(false);
    }
  };

  const add = async ({ deckId, slugs }: { deckId: string | null; slugs: WordCardType[] }) => {
    const r = await addCards(slugs, (slug) => api.addWordToReview({ word_id: word._id, deck_id: deckId, card_type_slug: slug }));
    const names = (list: WordCardType[]) => format.list(list.map((s) => t(`cardTypes.${s}.name`)), { type: 'conjunction' });
    if (r.added.length) success(t('word.toast.wordAddedTypes', { types: names(r.added) }));
    else if (r.existing.length) success(t('word.toast.wordAlreadyInDeck'));
    if (r.failed.length) error(t('toast.cardsNotAdded', { types: names(r.failed) }));
    await loadCards();
    return r.added.length + r.existing.length > 0;
  };

  const manage = async ({ deckId, slugs }: { deckId: string | null; slugs: WordCardType[] }) => {
    if (!deckId) return false;
    try {
      const r = await api.moveWordToDeck({ word_id: word._id, new_deck_id: deckId, card_type_slugs: slugs });
      if (!r.success) throw new Error(r.message);
      success(t('word.toast.reviewsUpdated'));
      await loadCards();
      return true;
    } catch (e: any) {
      error(e?.response?.data?.message || t('word.toast.reviewsUpdateFailed'));
      return false;
    }
  };

  const inReview = (cards?.length ?? 0) > 0;
  const lastReviewed = progress?.last_reviewed_at ? new Date(progress.last_reviewed_at) : null;

  return (
    <Card className="p-6">
      <h2 className="text-lg font-semibold">{t('word.progress.title')}</h2>
      {progress === null || cards === null ? (
        <div className="mt-4 space-y-3">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="mt-2 h-10" />
        </div>
      ) : (
        <>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">{t('word.progress.status')}</dt>
              <dd className={cn('font-medium', progress.is_learned && 'text-success')}>
                {progress.is_learned ? t('word.learned') : inReview ? t('word.progress.learning') : t('word.progress.new')}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">{t('word.progress.reviews')}</dt>
              <dd className="font-medium tabular-nums">{format.number(progress.review_count)}</dd>
            </div>
            {lastReviewed && !Number.isNaN(lastReviewed.getTime()) && (
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">{t('word.progress.lastReviewed')}</dt>
                <dd className="font-medium">{format.dateTime(lastReviewed, { dateStyle: 'medium' })}</dd>
              </div>
            )}
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">{t('sentences.inReview')}</dt>
              <dd className="font-medium">{inReview ? t('word.progress.cards', { count: cards.length }) : t('sentenceDetail.no')}</dd>
            </div>
          </dl>

          <div className="mt-5 space-y-2">
            {inReview ? (
              <div className="flex gap-2">
                <Link href="/decks" className={buttonVariants({ className: 'flex-1' })}>
                  <Layers className="h-4 w-4" aria-hidden />
                  {t('sentenceDetail.openDecks')}
                </Link>
                <Menu
                  label={t('word.reviewOptions')}
                  className="w-56"
                  triggerClassName={buttonVariants({ variant: 'outline', size: 'icon' })}
                  trigger={<ChevronDown className="h-4 w-4" aria-hidden />}
                >
                  <MenuItem onClick={() => setDialog('manage')}>
                    <Pencil aria-hidden />
                    {t('word.manageReviews')}
                  </MenuItem>
                  <MenuSeparator />
                  <MenuItem destructive disabled={busy} onClick={remove}>
                    <Trash2 aria-hidden />
                    {t('list.removeFromReviews')}
                  </MenuItem>
                </Menu>
              </div>
            ) : (
              <Button className="w-full" onClick={() => setDialog('add')}>
                <Plus className="h-4 w-4" aria-hidden />
                {t('addModal.add')}
              </Button>
            )}
            <Button
              variant={progress.is_learned ? 'soft' : 'outline'}
              className={cn('w-full', progress.is_learned && 'bg-success/10 text-success hover:bg-success/15')}
              onClick={toggleLearned}
              aria-pressed={progress.is_learned}
            >
              {progress.is_learned ? <BookmarkCheck className="h-4 w-4" aria-hidden /> : <CheckCircle2 className="h-4 w-4" aria-hidden />}
              {progress.is_learned ? t('word.learned') : t('list.markLearned')}
            </Button>
          </div>
        </>
      )}

      <AddToReviewDialog
        open={dialog !== null}
        onClose={() => setDialog(null)}
        title={dialog === 'manage' ? t('word.manageModal.titlePlain') : t('addModal.titlePlain')}
        itemText={word.target_text}
        itemLanguage={languageCode}
        cardTypes={WORD_CARD_TYPES}
        initialSlugs={dialog === 'manage' ? slugsOfCards(cards ?? [], WORD_CARD_TYPES) : undefined}
        initialDeckId={dialog === 'manage' && cards?.[0]?.deck_id ? String(cards[0].deck_id) : null}
        requireDeck={dialog === 'manage'}
        submitLabel={dialog === 'manage' ? t('word.manageModal.update') : undefined}
        onSubmit={dialog === 'manage' ? manage : add}
      />
    </Card>
  );
}
