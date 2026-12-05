'use client';

import React, { useEffect, useId, useState } from 'react';
import { useFormatter, useTranslations } from 'next-intl';
import { Check, Download, Pencil, Play, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { Field, Input } from '@/components/ui/Input';
import { Switch } from '@/components/ui/Switch';
import { cn } from '@/lib/utils';
import type { Deck } from '@/types';
import { DECK_COLORS, deckSwatch, isDeckColor, type DeckColor } from './deckColors';
import type { DeckProgress, StudyFilter } from './types';

export interface DeckFormValues {
  name: string;
  color: DeckColor;
  default_review_deck: boolean;
}

/** Create a deck, or edit one (`deck` set). */
export function DeckFormDialog({
  open,
  deck,
  saving,
  onClose,
  onSave,
}: {
  open: boolean;
  deck: Deck | null;
  saving: boolean;
  onClose: () => void;
  onSave: (values: DeckFormValues) => void;
}) {
  const t = useTranslations('decks.form');
  const tc = useTranslations('decks.colors');
  const defaultId = useId();
  const [name, setName] = useState('');
  const [color, setColor] = useState<DeckColor>('purple');
  const [isDefault, setIsDefault] = useState(false);

  useEffect(() => {
    if (!open) return;
    setName(deck?.name ?? '');
    setColor(isDeckColor(deck?.color) ? deck.color : 'purple');
    setIsDefault(!!deck?.default_review_deck);
  }, [open, deck]);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!name.trim() || saving) return;
    onSave({ name: name.trim(), color, default_review_deck: isDefault });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={deck ? t('editTitle') : t('createTitle')}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            {t('cancel')}
          </Button>
          <Button onClick={() => submit()} disabled={!name.trim()} loading={saving}>
            {deck ? t('save') : t('create')}
          </Button>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-5">
        <Field label={t('name')}>
          {(props) => (
            <Input {...props} data-autofocus value={name} dir={name ? 'auto' : undefined} maxLength={200} onChange={(e) => setName(e.target.value)} placeholder={t('namePlaceholder')} />
          )}
        </Field>
        <fieldset>
          <legend className="mb-2 text-sm font-medium">{t('color')}</legend>
          <div className="flex flex-wrap gap-2.5">
            {DECK_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                aria-pressed={color === c}
                aria-label={tc(c)}
                title={tc(c)}
                className={cn(
                  'grid h-9 w-9 place-items-center rounded-full text-white ring-offset-2 ring-offset-popover transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  deckSwatch(c),
                  color === c && 'ring-2 ring-foreground'
                )}
              >
                {color === c && <Check className="h-4 w-4 drop-shadow" aria-hidden />}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="flex items-start justify-between gap-4 rounded-xl border p-4">
          <div>
            <p id={`${defaultId}-label`} className="text-sm font-medium">
              {t('default')}
            </p>
            <p id={`${defaultId}-hint`} className="mt-0.5 text-sm text-muted-foreground">
              {t('defaultHint')}
            </p>
          </div>
          <Switch checked={isDefault} onCheckedChange={setIsDefault} aria-labelledby={`${defaultId}-label`} aria-describedby={`${defaultId}-hint`} />
        </div>
        <button type="submit" className="hidden" aria-hidden tabIndex={-1} />
      </form>
    </Dialog>
  );
}

const BUCKETS = [
  { key: 'pastDue', text: 'text-warning-ink', active: 'border-warning bg-warning/10' },
  { key: 'new', text: 'text-primary', active: 'border-primary bg-primary/10' },
  { key: 'caughtUp', text: 'text-info', active: 'border-info bg-info/10' },
  { key: 'learned', text: 'text-success', active: 'border-success bg-success/10' },
] as const;

type Bucket = (typeof BUCKETS)[number]['key'];

const countOf = (p: DeckProgress | undefined, bucket: Bucket) =>
  !p ? 0 : bucket === 'new' ? p.newCards : bucket === 'pastDue' ? p.pastDue : bucket === 'caughtUp' ? p.caughtUp : p.learned;

/** One deck: its card buckets (each opens a session of just those cards) and its actions. */
export function DeckDetailDialog({
  deck,
  progress,
  busy,
  onClose,
  onStudy,
  onEdit,
  onShare,
  onExport,
}: {
  deck: Deck | null;
  progress: DeckProgress | undefined;
  busy: 'share' | 'export' | null;
  onClose: () => void;
  onStudy: (filter: StudyFilter) => void;
  onEdit: () => void;
  onShare: () => void;
  onExport: () => void;
}) {
  const t = useTranslations('decks.detail');
  const format = useFormatter();
  const [bucket, setBucket] = useState<Bucket | null>(null);
  useEffect(() => setBucket(null), [deck?._id]);

  const total = progress?.totalCards ?? deck?.card_count ?? 0;
  const due = progress ? progress.pastDue + progress.newCards : 0;
  const selectedCount = bucket ? countOf(progress, bucket) : due;

  return (
    <Dialog
      open={!!deck}
      onClose={onClose}
      title={deck ? <bdi>{deck.name}</bdi> : ''}
      description={t('cards', { count: total })}
      footer={
        <Button size="lg" className="w-full" disabled={selectedCount === 0} onClick={() => onStudy(bucket ?? 'due')}>
          <Play className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
          {bucket ? t('studyBucket', { count: selectedCount }) : due > 0 ? t('reviewDue', { count: due }) : t('nothingDue')}
        </Button>
      }
    >
      <div className="space-y-5">
        <div role="group" aria-label={t('bucketsLabel')} className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {BUCKETS.map((b) => {
            const selected = bucket === b.key;
            return (
              <button
                key={b.key}
                type="button"
                aria-pressed={selected}
                onClick={() => setBucket(selected ? null : b.key)}
                className={cn(
                  'flex flex-col items-center rounded-xl border-2 px-2 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  selected ? b.active : 'border-border hover:bg-accent'
                )}
              >
                <span className="text-2xl font-bold tabular-nums text-foreground">{format.number(countOf(progress, b.key))}</span>
                <span className={cn('text-xs font-semibold', b.text)}>{t(`bucket.${b.key}`)}</span>
              </button>
            );
          })}
        </div>
        <p className="text-sm text-muted-foreground">{bucket ? t(`bucketHint.${bucket}`) : t('dueHint')}</p>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={onEdit}>
            <Pencil className="h-4 w-4" aria-hidden />
            {t('edit')}
          </Button>
          <Button variant={deck?.shared ? 'soft' : 'outline'} size="sm" onClick={onShare} loading={busy === 'share'} aria-pressed={!!deck?.shared}>
            {busy !== 'share' && <Share2 className="h-4 w-4" aria-hidden />}
            {deck?.shared ? t('shared') : t('share')}
          </Button>
          <Button variant="outline" size="sm" onClick={onExport} loading={busy === 'export'}>
            {busy !== 'export' && <Download className="h-4 w-4" aria-hidden />}
            {t('export')}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
