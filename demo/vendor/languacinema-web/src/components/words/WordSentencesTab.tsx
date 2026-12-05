'use client';

import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { BookmarkCheck, ChevronDown, ExternalLink, MessageSquareText, Pencil, Plus, Trash2 } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { api } from '@/lib/api';
import { cn } from '@/lib/utils';
import { contentProps } from '@/lib/languages';
import { pickForLearner } from '@/lib/translationFallback';
import { pronunciationLoader } from '@/lib/pronunciation';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { useToast } from '@/contexts/ToastContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { Dialog } from '@/components/ui/Dialog';
import { EmptyState } from '@/components/ui/EmptyState';
import { LanguageMark } from '@/components/ui/LanguageMark';
import { Menu, MenuItem, MenuSeparator } from '@/components/ui/Menu';
import { Skeleton } from '@/components/ui/Skeleton';
import { TranslationFallbackTag } from '@/components/common/TranslationFallbackTag';
import { AddToReviewDialog } from './AddToReviewDialog';
import { PlayerButton } from './AudioButton';
import { InsightList, populatedInsights } from './InsightList';
import { SENTENCE_CARD_TYPES, isAlreadyInReview, slugsOfCards, type SentenceCardType } from './cardTypes';
import { useLearningAudio } from './useLearningAudio';
import type { Sentence } from '@/types';

type ReviewCard = { _id: string; deck_id?: string; deck_card_type_id?: { slug?: string } | string | null };
type DeckDialog = { sentence: Sentence; cards: ReviewCard[] } | null;

const levelOf = (s: Sentence): string | null => {
  const l = s.level_id as unknown;
  return l && typeof l === 'object' ? (l as { abbreviation?: string; name?: string }).abbreviation || (l as { name?: string }).name || null : null;
};

/** The example sentences attached to a word. Each opens a preview: its audio, translation, notes and review. */
export function WordSentencesTab({ sentences, languageCode }: { sentences: Sentence[]; languageCode?: string }) {
  const t = useTranslations('vocabulary');
  const { isAuthenticated } = useAuth();
  const { success, error } = useToast();
  const [preview, setPreview] = useState<Sentence | null>(null);
  const [cardsById, setCardsById] = useState<Record<string, ReviewCard[]>>({});
  const [deck, setDeck] = useState<DeckDialog>(null);

  const refreshCards = async (id: string) => {
    try {
      const r = await api.checkSentenceInReview(id);
      setCardsById((m) => ({ ...m, [id]: (r.data?.cards as ReviewCard[]) ?? [] }));
    } catch {
      /* status unknown: shown as not in review */
    }
  };

  const open = (s: Sentence) => {
    setPreview(s);
    if (isAuthenticated && !(s._id in cardsById)) void refreshCards(s._id);
  };

  const remove = async (s: Sentence) => {
    const slugs = slugsOfCards(cardsById[s._id], SENTENCE_CARD_TYPES);
    if (!slugs.length) return error(t('word.toast.noCardsToRemove'));
    try {
      const r = await api.removeSentenceFromReview(s._id, slugs);
      if (!r.success) throw new Error();
      success(t('toast.sentenceRemoved'));
      await refreshCards(s._id);
    } catch {
      error(t('toast.sentenceRemoveFailed'));
    }
  };

  // Add the chosen card types; when managing, also remove the ones unticked.
  const save = async (target: NonNullable<DeckDialog>, { deckId, slugs }: { deckId: string | null; slugs: SentenceCardType[] }) => {
    const existing = slugsOfCards(target.cards, SENTENCE_CARD_TYPES);
    const toAdd = slugs.filter((s) => !existing.includes(s));
    const toRemove = existing.filter((s) => !slugs.includes(s));
    let ok = 0;
    let failed = 0;
    for (const slug of toAdd) {
      try {
        const r = await api.addSentenceToReview({ sentence_id: target.sentence._id, deck_id: deckId, card_type_slug: slug });
        if (r.success) ok++;
        else failed++;
      } catch (e) {
        if (isAlreadyInReview(e)) ok++;
        else failed++;
      }
    }
    if (toRemove.length) {
      try {
        const r = await api.removeSentenceFromReview(target.sentence._id, toRemove);
        if (r.success) ok++;
        else failed++;
      } catch {
        failed++;
      }
    }
    await refreshCards(target.sentence._id);
    if (failed && !ok) {
      error(t('word.toast.sentenceCardsFailed'));
      return false;
    }
    success(failed ? t('word.toast.partialOps', { done: ok, total: ok + failed }) : existing.length ? t('word.toast.sentenceCardsUpdated') : t('toast.sentenceAdded'));
    return true;
  };

  if (sentences.length === 0) {
    return <EmptyState compact icon={<MessageSquareText />} title={t('word.noSentences')} description={t('word.noSentencesHint')} />;
  }

  const cards = preview ? cardsById[preview._id] : undefined;

  return (
    <>
      <ul className="divide-y">
        {sentences.map((s) => {
          const level = levelOf(s);
          const inReview = (cardsById[s._id]?.length ?? 0) > 0;
          return (
            <li key={s._id}>
              <button
                type="button"
                onClick={() => open(s)}
                className="group flex w-full items-center gap-3 rounded-xl px-3 py-4 text-start transition-colors hover:bg-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span {...contentProps(languageCode)} className="min-w-0 flex-1 text-start font-medium group-hover:text-primary">
                  {s.target_text}
                </span>
                {inReview && <BookmarkCheck className="h-4 w-4 shrink-0 text-primary" aria-label={t('sentences.inReview')} />}
                {level && (
                  <Badge variant="outline" dir="ltr" className="shrink-0">
                    {level}
                  </Badge>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <SentencePreviewDialog
        sentence={preview}
        onClose={() => setPreview(null)}
        languageCode={languageCode}
        cards={cards}
        onAdd={(s) => {
          setPreview(null);
          setDeck({ sentence: s, cards: [] });
        }}
        onManage={(s) => {
          setPreview(null);
          setDeck({ sentence: s, cards: cardsById[s._id] ?? [] });
        }}
        onRemove={remove}
      />

      {deck && (
        <AddToReviewDialog
          open
          onClose={() => setDeck(null)}
          title={deck.cards.length ? t('word.manageSentenceModal.title') : t('addModal.titleSentence')}
          itemText={deck.sentence.target_text}
          itemLanguage={languageCode}
          cardTypes={SENTENCE_CARD_TYPES}
          initialSlugs={slugsOfCards(deck.cards, SENTENCE_CARD_TYPES)}
          initialDeckId={deck.cards[0]?.deck_id ? String(deck.cards[0].deck_id) : null}
          submitLabel={deck.cards.length ? t('word.manageModal.update') : undefined}
          onSubmit={(choice) => save(deck, choice)}
        />
      )}
    </>
  );
}

function SentencePreviewDialog({
  sentence,
  onClose,
  languageCode,
  cards,
  onAdd,
  onManage,
  onRemove,
}: {
  sentence: Sentence | null;
  onClose: () => void;
  languageCode?: string;
  /** undefined while unknown */
  cards: ReviewCard[] | undefined;
  onAdd: (s: Sentence) => void;
  onManage: (s: Sentence) => void;
  onRemove: (s: Sentence) => Promise<void>;
}) {
  const t = useTranslations('vocabulary');
  const { isAuthenticated } = useAuth();
  const { sourceLanguageId, languages } = useLanguagePrefs();
  const { error } = useToast();
  const audio = useLearningAudio((reason) => error(reason === 'unavailable' ? t('word.toast.sentenceAudioFailed') : t('word.toast.sentencePlayFailed')));
  const [translation, setTranslation] = useState<{ text: string; fallback: boolean; code?: string } | null | undefined>(undefined);
  const [removing, setRemoving] = useState(false);

  useEffect(() => {
    setTranslation(undefined);
    if (!sentence) return audio.stop();
    let live = true;
    api
      .getSentenceTranslations(sentence._id)
      .then((r) => {
        if (!live) return;
        // The learner's language, else English, else none (practice-card rule).
        const rows = ((r.data ?? []) as { text?: string; target_language_id?: unknown }[]).filter((tr): tr is { text: string; target_language_id?: unknown } => !!tr.text);
        const picked = pickForLearner(
          rows,
          (tr) => tr.target_language_id,
          sourceLanguageId,
          sentence.target_language_id
        );
        if (!picked) return setTranslation(null);
        const langId = picked.row.target_language_id;
        const id = langId && typeof langId === 'object' ? String((langId as { _id?: unknown })._id) : String(langId ?? '');
        setTranslation({ text: picked.row.text, fallback: picked.fallback, code: languages.find((l) => l._id === id)?.abbreviation });
      })
      .catch(() => live && setTranslation(null));
    return () => {
      live = false;
    };
    // Reload only for a different sentence.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sentence?._id]);

  const insights = populatedInsights(sentence?.insights);
  const inReview = (cards?.length ?? 0) > 0;

  return (
    <Dialog open={!!sentence} onClose={onClose} title={t('word.videoModal.title')} size="lg">
      {sentence && (
        <div className="space-y-5 pb-3">
          <div className="space-y-4 rounded-2xl bg-muted p-5">
            <div className="flex items-start gap-3">
              <p {...contentProps(languageCode)} className="flex-1 text-start text-xl font-semibold leading-relaxed">
                {sentence.target_text}
              </p>
              {sentence.audio && <PlayerButton player={audio} playKey="sentence" load={pronunciationLoader('sentence', sentence._id, sentence.audio)} />}
            </div>
            <div className="flex items-start gap-3 border-t pt-4">
              {translation === undefined ? (
                <Skeleton className="h-5 w-2/3" />
              ) : translation ? (
                <>
                  {translation.code && <LanguageMark code={translation.code} className="mt-1" />}
                  <p dir="auto" className="flex-1 text-start text-lg text-foreground/80">
                    {translation.text}
                    <TranslationFallbackTag show={translation.fallback} />
                  </p>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">{t('word.videoModal.noTranslation')}</p>
              )}
            </div>
          </div>

          {insights.length > 0 && <InsightList insights={insights} headingLevel="h3" />}

          <div className="flex flex-col gap-2 sm:flex-row">
            {isAuthenticated &&
              (cards === undefined ? (
                <Skeleton className="h-10 flex-1" />
              ) : inReview ? (
                // Escape closes the menu, not the whole dialog.
                <div
                  onKeyDown={(e) => {
                    if (e.key === 'Escape' && e.currentTarget.querySelector('[aria-expanded="true"]')) e.stopPropagation();
                  }}
                >
                <Menu
                  className="w-64"
                  align="start"
                  triggerClassName={cn(buttonVariants({ variant: 'soft' }), 'w-full sm:w-auto')}
                  trigger={
                    <>
                      <BookmarkCheck className="h-4 w-4" aria-hidden />
                      {t('word.inReviewsCards', { count: cards.length })}
                      <ChevronDown className="h-4 w-4" aria-hidden />
                    </>
                  }
                >
                  <MenuItem onClick={() => onManage(sentence)}>
                    <Pencil aria-hidden />
                    {t('word.manageCards')}
                  </MenuItem>
                  <MenuSeparator />
                  <MenuItem
                    destructive
                    disabled={removing}
                    onClick={async () => {
                      setRemoving(true);
                      await onRemove(sentence);
                      setRemoving(false);
                    }}
                  >
                    <Trash2 aria-hidden />
                    {t('list.removeFromReviews')}
                  </MenuItem>
                </Menu>
                </div>
              ) : (
                <Button className="sm:flex-1" onClick={() => onAdd(sentence)}>
                  <Plus className="h-4 w-4" aria-hidden />
                  {t('addModal.add')}
                </Button>
              ))}
            <Link href={`/sentences/${sentence._id}`} className={buttonVariants({ variant: 'outline' })}>
              <ExternalLink className="h-4 w-4" aria-hidden />
              {t('word.openSentence')}
            </Link>
          </div>
        </div>
      )}
    </Dialog>
  );
}
