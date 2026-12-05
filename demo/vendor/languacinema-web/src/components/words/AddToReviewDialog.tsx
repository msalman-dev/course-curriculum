'use client';

import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Check } from 'lucide-react';
import { api } from '@/lib/api';
import { cn } from '@/lib/utils';
import { contentProps } from '@/lib/languages';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { Dialog } from '@/components/ui/Dialog';
import { Button } from '@/components/ui/Button';
import { Field, Select } from '@/components/ui/Input';
import { Skeleton } from '@/components/ui/Skeleton';
import type { Deck } from '@/types';
import type { CardType } from './cardTypes';

export interface ReviewChoice<T extends CardType> {
  deckId: string | null;
  slugs: T[];
}

/**
 * Choose the deck and the card types to review a word or a sentence with. Used to add an item
 * and, with `initialSlugs`/`initialDeckId`, to change how it is reviewed.
 */
export function AddToReviewDialog<T extends CardType>({
  open,
  onClose,
  title,
  itemText,
  itemLanguage,
  cardTypes,
  initialSlugs,
  initialDeckId = null,
  requireDeck = false,
  submitLabel,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  /** The word or sentence, shown in its own language. */
  itemText: string;
  itemLanguage?: string | null;
  cardTypes: readonly T[];
  initialSlugs?: readonly T[];
  initialDeckId?: string | null;
  /** Moving cards needs a real deck: no "default deck" choice. */
  requireDeck?: boolean;
  submitLabel?: string;
  /** Resolves true when done (the dialog closes). */
  onSubmit: (choice: ReviewChoice<T>) => Promise<boolean>;
}) {
  const t = useTranslations('vocabulary.addModal');
  const tt = useTranslations('vocabulary.cardTypes');
  const tc = useTranslations('common');
  const { targetLanguageId } = useLanguagePrefs();
  const [decks, setDecks] = useState<Deck[] | null>(null);
  const [deckId, setDeckId] = useState<string | null>(initialDeckId);
  const [slugs, setSlugs] = useState<T[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) return;
    setSlugs(initialSlugs?.length ? [...initialSlugs] : cardTypes.slice(0, 1));
    setDeckId(initialDeckId);
    setDecks(null);
    let live = true;
    api
      .getUserDecks({ target_language_id: targetLanguageId, archived: false })
      .then((r) => {
        if (!live) return;
        const list = r.success && r.data ? r.data : [];
        setDecks(list);
        if (requireDeck && !initialDeckId && list[0]) setDeckId(list[0]._id);
      })
      .catch(() => live && setDecks([]));
    return () => {
      live = false;
    };
    // Reset only when the dialog opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const toggle = (slug: T) => setSlugs((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));

  const submit = async () => {
    if (slugs.length === 0) return;
    setBusy(true);
    try {
      if (await onSubmit({ deckId, slugs: cardTypes.filter((s) => slugs.includes(s)) })) onClose();
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={busy ? () => undefined : onClose}
      title={title}
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={busy}>
            {tc('cancel')}
          </Button>
          <Button onClick={submit} loading={busy} disabled={slugs.length === 0 || decks === null || (requireDeck && !deckId)}>
            {busy ? t('adding') : submitLabel || t('add')}
          </Button>
        </>
      }
    >
      <div className="space-y-5 pb-2">
        <p {...contentProps(itemLanguage)} className="line-clamp-3 rounded-xl bg-muted px-4 py-3 text-start font-medium">
          {itemText}
        </p>

        {decks === null ? (
          <Skeleton className="h-16" />
        ) : (
          <Field
            label={t('deck')}
            hint={requireDeck ? undefined : deckId ? t('toSelected') : t('toDefault')}
          >
            {(props) => (
              <Select {...props} value={deckId ?? ''} onChange={(e) => setDeckId(e.target.value || null)}>
                {!requireDeck && <option value="">{t('defaultDeck')}</option>}
                {decks.map((deck) => (
                  <option key={deck._id} value={deck._id}>
                    {deck.default_review_deck ? t('defaultSuffix', { name: deck.name }) : deck.name}
                  </option>
                ))}
              </Select>
            )}
          </Field>
        )}

        <fieldset>
          <legend className="mb-2 text-sm font-medium">{t('cardTypes')}</legend>
          <div className="space-y-2">
            {cardTypes.map((slug) => {
              const checked = slugs.includes(slug);
              const type: CardType = slug;
              return (
                <label
                  key={slug}
                  className={cn(
                    'flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                    checked ? 'border-primary bg-primary/5' : 'hover:border-primary/40 hover:bg-accent'
                  )}
                >
                  <input type="checkbox" className="peer sr-only" checked={checked} onChange={() => toggle(slug)} />
                  <span
                    aria-hidden
                    className={cn(
                      'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors',
                      checked ? 'border-primary bg-primary text-primary-foreground' : 'border-input bg-card'
                    )}
                  >
                    {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">{tt(`${type}.name`)}</span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">{tt(`${type}.description`)}</span>
                  </span>
                </label>
              );
            })}
          </div>
          {slugs.length === 0 && <p className="mt-2 text-sm text-warning-ink">{t('pickOne')}</p>}
        </fieldset>
      </div>
    </Dialog>
  );
}
