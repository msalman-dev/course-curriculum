'use client';

// Decks on the engine (/learn/decks): the learner's decks with item counts, a new deck, review per deck, and the
// items suggested from lessons (promotion candidates) to accept or dismiss.
import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useQueryClient } from '@tanstack/react-query';
import { Layers, Plus } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Badge } from '@/components/ui/Badge';
import { Button, buttonVariants } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Input } from '@/components/ui/Input';
import { PageHeader, Section } from '@/components/ui/PageHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorPanel } from '@/components/learning/States';
import { asLearningError, learningApi, type LearningApiError } from '@/lib/learning/api';
import { useCandidates, useDeckItems, useDecks, useTargetLanguage } from './useLearnData';

/** A fresh operation id for an idempotent lifecycle change (pause, resume). */
const op = () => (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : String(Date.now()));

const ACTIVITIES = ['recall', 'pronounce', 'guided_response', 'recognize', 'custom_qa'] as const;
const activityOf = (a: string): (typeof ACTIVITIES)[number] | 'other' => ((ACTIVITIES as readonly string[]).includes(a) ? (a as (typeof ACTIVITIES)[number]) : 'other');

export function DecksView() {
  const t = useTranslations('learn.decks');
  const queryClient = useQueryClient();
  const decks = useDecks();
  const candidates = useCandidates();
  const { id: languageId } = useTargetLanguage();
  const [name, setName] = useState('');
  const [error, setError] = useState<LearningApiError | null>(null);
  const [busy, setBusy] = useState(false);

  const run = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    setError(null);
    try {
      await fn();
      await queryClient.invalidateQueries({ queryKey: ['learn'] });
    } catch (err) {
      setError(asLearningError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container py-8 sm:py-10">
      <PageHeader icon={<Layers />} title={t('title')} description={t('subtitle')} actions={<Link href="/learn/review" className={buttonVariants({ size: 'lg' })}>{t('reviewAll')}</Link>} />
      {error && <div className="mb-4"><ErrorPanel error={error} /></div>}

      <Section title={t('yourDecks')}>
        {decks.isLoading && <Skeleton className="h-24 rounded-2xl" />}
        {decks.data?.length === 0 && <EmptyState icon={<Layers />} title={t('empty')} description={t('emptyHint')} />}
        <ul className="grid gap-3 sm:grid-cols-2">
          {decks.data?.map((d) => (
            <li key={d._id}>
              <Card className="flex items-center justify-between gap-3 p-4" data-deck={d._id}>
                <Link href={`/learn/decks/${d._id}`} className="min-w-0 flex-1">
                  <span dir="auto" className="block font-semibold text-foreground">{d.name}</span>
                  <span className="text-sm text-muted-foreground">{t('items', { count: d.item_count })}</span>
                </Link>
                {d.is_default && <Badge variant="muted">{t('default')}</Badge>}
                {d.item_count > 0 && <Link href={`/learn/review?deck=${d._id}`} className={buttonVariants({ variant: 'soft', size: 'sm' })}>{t('review')}</Link>}
              </Card>
            </li>
          ))}
        </ul>
        {languageId && (
          <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (name.trim()) void run(async () => { await learningApi.createDeck(name.trim(), languageId); setName(''); }); }}>
            <Input aria-label={t('newDeckName')} placeholder={t('newDeckName')} value={name} onChange={(e) => setName(e.target.value)} maxLength={80} />
            <Button type="submit" disabled={busy || !name.trim()}><Plus className="h-4 w-4" aria-hidden />{t('create')}</Button>
          </form>
        )}
      </Section>

      <Section title={t('suggested')} description={t('suggestedHint')} className="mt-8">
        {candidates.data?.length === 0 && <p className="text-sm text-muted-foreground">{t('noSuggestions')}</p>}
        <ul className="space-y-2">
          {candidates.data?.map((c) => (
            <li key={c._id} className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3" data-candidate={c._id}>
              <span className="min-w-0">
                <span dir="auto" className="block font-medium text-foreground">{c.label ?? t('item')}</span>
                <span className="text-sm text-muted-foreground">{t(`activity.${activityOf(c.activity)}`)}</span>
              </span>
              <span className="flex gap-2">
                <Button size="sm" disabled={busy} onClick={() => void run(() => learningApi.acceptCandidates([c._id]))}>{t('accept')}</Button>
                <Button size="sm" variant="ghost" disabled={busy} onClick={() => void run(() => learningApi.dismissCandidates([c._id]))}>{t('dismiss')}</Button>
              </span>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

/** One deck: its items with their schedule, adding own question-and-answer items, suspending, known, removing. */
export function DeckDetailView({ deckId }: { deckId: string }) {
  const t = useTranslations('learn.decks');
  const queryClient = useQueryClient();
  const q = useDeckItems(deckId);
  const { id: languageId } = useTargetLanguage();
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState<LearningApiError | null>(null);
  const [busy, setBusy] = useState(false);
  const run = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    setError(null);
    try {
      await fn();
      await queryClient.invalidateQueries({ queryKey: ['learn'] });
    } catch (err) {
      setError(asLearningError(err));
    } finally {
      setBusy(false);
    }
  };
  if (q.isLoading) return <div className="container py-8"><Skeleton className="h-64 rounded-2xl" /></div>;
  if (q.error || !q.data) return <div className="container py-8"><ErrorPanel error={asLearningError(q.error)} onRetry={() => void q.refetch()} /></div>;
  const { deck, items } = q.data;
  return (
    <div className="container py-8 sm:py-10">
      <PageHeader title={<span dir="auto">{deck.name}</span>} description={t('items', { count: deck.item_count })} actions={items.length > 0 && <Link href={`/learn/review?deck=${deck._id}`} className={buttonVariants({ size: 'lg' })}>{t('review')}</Link>} />
      {error && <div className="mb-4"><ErrorPanel error={error} /></div>}
      {items.length === 0 && <EmptyState icon={<Layers />} title={t('deckEmpty')} description={t('deckEmptyHint')} />}
      <ul className="space-y-2">
        {items.map((i) => (
          <li key={i.task._id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3" data-task={i.task._id}>
            <span className="min-w-0 flex-1">
              <span dir="auto" className="block font-medium text-foreground">{i.label ?? t('item')}</span>
              <span className="text-sm text-muted-foreground">
                {t(`activity.${activityOf(i.task.activity)}`)} · {t(`status.${i.task.status}`)}
                {i.task.status === 'active' && ` · ${i.task.due_now ? t('dueNow') : t(`state.${i.task.state}`)}`}
              </span>
            </span>
            {i.task.status === 'active' && <Button size="sm" variant="ghost" disabled={busy} onClick={() => void run(() => learningApi.setTaskStatus(i.task._id, 'suspended', op()))}>{t('suspend')}</Button>}
            {i.task.status === 'suspended' && <Button size="sm" variant="ghost" disabled={busy} onClick={() => void run(() => learningApi.setTaskStatus(i.task._id, 'active', op()))}>{t('resume')}</Button>}
            {i.task.status !== 'known' && i.task.content.kind !== 'custom_item' && <Button size="sm" variant="ghost" disabled={busy} onClick={() => void run(() => learningApi.markKnown(i.task.content))}>{t('markKnown')}</Button>}
            {i.task.status === 'known' && <Button size="sm" variant="ghost" disabled={busy} onClick={() => void run(() => learningApi.unmarkKnown(i.task.content))}>{t('unmarkKnown')}</Button>}
            <Button size="sm" variant="ghost" disabled={busy} onClick={() => void run(() => learningApi.removeFromDeck(deck._id, [i.task._id]))}>{t('remove')}</Button>
          </li>
        ))}
      </ul>
      {languageId && (
        <Section title={t('addOwn')} className="mt-8">
          <form className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]" onSubmit={(e) => { e.preventDefault(); if (question.trim() && answer.trim()) void run(async () => { await learningApi.createCustomItem({ language_id: languageId, question: question.trim(), answer: answer.trim(), deck_id: deck._id }); setQuestion(''); setAnswer(''); }); }}>
            <Input aria-label={t('question')} placeholder={t('question')} value={question} onChange={(e) => setQuestion(e.target.value)} maxLength={300} dir="auto" />
            <Input aria-label={t('answer')} placeholder={t('answer')} value={answer} onChange={(e) => setAnswer(e.target.value)} maxLength={300} dir="auto" />
            <Button type="submit" disabled={busy || !question.trim() || !answer.trim()}>{t('add')}</Button>
          </form>
        </Section>
      )}
    </div>
  );
}
