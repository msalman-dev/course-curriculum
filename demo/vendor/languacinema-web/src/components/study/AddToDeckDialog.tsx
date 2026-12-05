'use client';

import React, { useEffect, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { Field, Select } from '@/components/ui/Input';
import { Spinner } from '@/components/ui/Spinner';
import { api } from '@/lib/api';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { useToast } from '@/contexts/ToastContext';
import { contentProps } from '@/lib/languages';
import type { Deck } from '@/types';

export interface DeckLine {
  _id: string;
  text: string;
  translation?: string | null;
}

/**
 * A secondary action at the end of a part: put its lines into one of the learner's review
 * decks (one at a time, or all), or take them out again.
 */
export const AddToDeckDialog: React.FC<{
  open: boolean;
  onClose: () => void;
  lines: DeckLine[];
  languageCode?: string;
}> = ({ open, onClose, lines, languageCode }) => {
  const t = useTranslations('study');
  const { targetLanguageId } = useLanguagePrefs();
  const { success, error } = useToast();
  const [decks, setDecks] = useState<Deck[] | null>(null);
  const [deckId, setDeckId] = useState('');
  const [inReview, setInReview] = useState<Record<string, boolean> | null>(null);
  const [busy, setBusy] = useState<Record<string, boolean>>({});
  const [addingAll, setAddingAll] = useState(false);

  useEffect(() => {
    if (!open || decks) return;
    api
      .getUserDecks({ target_language_id: targetLanguageId, archived: false })
      .then((r) => {
        const list = r.success && r.data ? r.data : [];
        setDecks(list);
        setDeckId((list.find((d) => d.default_review_deck) ?? list[0])?._id ?? '');
      })
      .catch(() => setDecks([]));
  }, [open, decks, targetLanguageId]);

  useEffect(() => {
    if (!open || inReview) return;
    Promise.all(
      lines.map((l) =>
        api
          .checkCueInReview(l._id)
          .then((r) => [l._id, !!r.data?.inReview] as const)
          .catch(() => [l._id, false] as const)
      )
    ).then((pairs) => setInReview(Object.fromEntries(pairs)));
  }, [open, inReview, lines]);

  const toggle = async (id: string) => {
    if (!deckId || !inReview) return;
    setBusy((b) => ({ ...b, [id]: true }));
    try {
      if (inReview[id]) {
        await api.removeCueFromReview(id);
        setInReview((s) => ({ ...s, [id]: false }));
        success(t('completion.removed'));
      } else {
        await api.addCueToReview({ cue_id: id, deck_id: deckId, card_type_slug: 'vocab_sentence_translate' });
        setInReview((s) => ({ ...s, [id]: true }));
        success(t('completion.added'));
      }
    } catch {
      error(inReview[id] ? t('completion.removeFailed') : t('completion.addFailed'));
    } finally {
      setBusy((b) => ({ ...b, [id]: false }));
    }
  };

  const addAll = async () => {
    if (!deckId || !inReview) return;
    const missing = lines.filter((l) => !inReview[l._id]);
    if (missing.length === 0) return;
    setAddingAll(true);
    const results = await Promise.allSettled(
      missing.map((l) => api.addCueToReview({ cue_id: l._id, deck_id: deckId, card_type_slug: 'vocab_sentence_translate' }).then(() => l._id))
    );
    const added = results.filter((r): r is PromiseFulfilledResult<string> => r.status === 'fulfilled').map((r) => r.value);
    setInReview((s) => ({ ...s, ...Object.fromEntries(added.map((id) => [id, true])) }));
    setAddingAll(false);
    if (added.length === missing.length) success(t('completion.addedCount', { count: added.length }));
    else error(t('completion.someFailed'));
  };

  const allIn = !!inReview && lines.every((l) => inReview[l._id]);
  const lang = contentProps(languageCode);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('completion.title')}
      description={t('completion.intro')}
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>{t('completion.done')}</Button>
          <Button onClick={addAll} loading={addingAll} disabled={!deckId || !inReview || allIn}>
            <Plus className="h-4 w-4" aria-hidden /> {t('completion.addAll')}
          </Button>
        </>
      }
    >
      {decks === null ? (
        <Spinner label={t('completion.loadingDecks')} />
      ) : decks.length === 0 ? (
        <p className="text-sm text-muted-foreground">{t('completion.noDecks')}</p>
      ) : (
        <Field label={t('completion.addToDeck')}>
          {(p) => (
            <Select {...p} value={deckId} onChange={(e) => setDeckId(e.target.value)}>
              {decks.map((d) => (
                <option key={d._id} value={d._id}>
                  {d.default_review_deck ? t('completion.deckDefault', { name: d.name }) : d.name}
                </option>
              ))}
            </Select>
          )}
        </Field>
      )}

      <ul className="mt-4 divide-y rounded-2xl border">
        {lines.map((l) => {
          const added = !!inReview?.[l._id];
          return (
            <li key={l._id} className="flex items-center gap-3 px-4 py-3">
              <div className="min-w-0 flex-1">
                <p {...lang} className="truncate font-medium text-start">{l.text}</p>
                {l.translation && <p dir="auto" className="truncate text-sm text-muted-foreground text-start">{l.translation}</p>}
              </div>
              <Button
                size="sm"
                variant={added ? 'soft' : 'outline'}
                loading={!!busy[l._id]}
                disabled={!deckId || !inReview}
                onClick={() => void toggle(l._id)}
                aria-pressed={added}
              >
                {added ? <><Check className="h-4 w-4" aria-hidden /> {t('completion.inDeck')}</> : <><Plus className="h-4 w-4" aria-hidden /> {t('completion.add')}</>}
              </Button>
            </li>
          );
        })}
      </ul>
    </Dialog>
  );
};
