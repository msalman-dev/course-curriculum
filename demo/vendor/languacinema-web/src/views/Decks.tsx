'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Archive, ArchiveRestore, CheckCircle2, Download, Layers, Pencil, Play, Plus, Share2, SquarePlus, Upload } from 'lucide-react';
import { useNavigate } from '@/lib/router';
import { api } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { useLearnerStats } from '@/contexts/RewardsContext';
import { useToast } from '@/contexts/ToastContext';
import { displayLanguageName } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Field, Select, Textarea } from '@/components/ui/Input';
import { PageHeader } from '@/components/ui/PageHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { Tabs } from '@/components/ui/Tabs';
import { DeckDetailDialog, DeckFormDialog, type DeckFormValues } from '@/components/decks/DeckDialogs';
import { deckSwatch } from '@/components/decks/deckColors';
import { ACTIVITY_DAYS, ActivityCard, LeaderboardCard, LevelCard, type ActivityDay } from '@/components/decks/ReviewSidebar';
import type { DeckProgress, StudyFilter } from '@/components/decks/types';
import type { Deck, Level } from '@/types';

type Tab = 'review' | 'manage' | 'create' | 'archive';

const dueOf = (p?: DeckProgress) => (p ? p.pastDue + p.newCards : 0);

/** Keeps the letters of every script; only characters file systems dislike become "_". */
const exportFileName = (name: string) => `${name.normalize('NFC').replace(/[^\p{L}\p{M}\p{N}]+/gu, '_').replace(/^_+|_+$/g, '') || 'deck'}_export.json`;

const errorMessage = (err: unknown) => (err as { response?: { data?: { message?: string } } })?.response?.data?.message;

/** Practice → Review: the learner's decks, what is due, and their own flashcards. */
export const Decks: React.FC = () => {
  const t = useTranslations('decks');
  const locale = useLocale();
  const { user } = useAuth();
  const { currentTarget } = useLanguagePrefs();
  const stats = useLearnerStats();
  const { success, error } = useToast();
  const navigate = useNavigate();
  const targetId = user?.target_language_id;

  const [tab, setTab] = useState<Tab>('review');
  const [decks, setDecks] = useState<Deck[] | null>(null);
  const [progress, setProgress] = useState<Record<string, DeckProgress>>({});
  const [archived, setArchived] = useState<Deck[] | null>(null);
  const [level, setLevel] = useState<Level | null>(null);
  const [history, setHistory] = useState<ActivityDay[] | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  const [form, setForm] = useState<{ open: boolean; deck: Deck | null }>({ open: false, deck: null });
  const [saving, setSaving] = useState(false);
  const [detail, setDetail] = useState<Deck | null>(null);
  const [busy, setBusy] = useState<{ id: string; action: 'share' | 'export' | 'archive' } | null>(null);
  const [importing, setImporting] = useState(false);
  const importRef = useRef<HTMLInputElement>(null);

  const loadDecks = useCallback(async () => {
    if (!targetId) return;
    const [list, prog] = await Promise.all([api.getDecks({ target_language_id: targetId, limit: 200 }), api.getDeckProgress()]);
    setDecks(list.data ?? []);
    setProgress((prog.data as Record<string, DeckProgress> | undefined) ?? {});
  }, [targetId]);

  useEffect(() => {
    if (!targetId) return;
    setLoadFailed(false);
    loadDecks().catch(() => setLoadFailed(true));
    api
      .getActivityHistory(ACTIVITY_DAYS)
      .then((res) => setHistory((res.data as ActivityDay[] | undefined) ?? []))
      .catch(() => setHistory([]));
  }, [targetId, loadDecks]);

  useEffect(() => {
    if (!user?.level_id) return setLevel(null);
    api
      .getLevelById(user.level_id)
      .then((res) => setLevel(res.data ?? null))
      .catch(() => setLevel(null));
  }, [user?.level_id]);

  useEffect(() => {
    if (tab !== 'archive' || !targetId) return;
    api
      .getUserDecks({ target_language_id: targetId, archived: true })
      .then((res) => setArchived(res.data ?? []))
      .catch(() => setArchived([]));
  }, [tab, targetId]);

  // The deck with the most cards due now is where "Review now" goes.
  const totalDue = useMemo(() => (decks ?? []).reduce((n, d) => n + dueOf(progress[d._id]), 0), [decks, progress]);
  const mostDue = useMemo(
    () => [...(decks ?? [])].filter((d) => dueOf(progress[d._id]) > 0).sort((a, b) => dueOf(progress[b._id]) - dueOf(progress[a._id]))[0] ?? null,
    [decks, progress]
  );

  const study = (deckId: string, filter: StudyFilter = 'due') => navigate(`/decks/${deckId}/study${filter === 'due' ? '' : `?filter=${filter}`}`);

  // ── Deck actions ──
  const saveDeck = async (values: DeckFormValues) => {
    if (!targetId) return;
    setSaving(true);
    try {
      if (form.deck) {
        const id = form.deck._id;
        await api.updateDeck(id, values);
        setDecks((list) => (list ?? []).map((d) => (d._id === id ? { ...d, ...values } : values.default_review_deck ? { ...d, default_review_deck: false } : d)));
        setDetail((d) => (d?._id === id ? { ...d, ...values } : d));
        success(t('toast.updated', { name: values.name }));
      } else {
        await api.createDeck({ ...values, target_language_id: targetId });
        await loadDecks();
        success(t('toast.created', { name: values.name }));
      }
      setForm({ open: false, deck: null });
    } catch (err) {
      error(errorMessage(err) || (form.deck ? t('toast.updateFailed') : t('toast.createFailed')));
    } finally {
      setSaving(false);
    }
  };

  const toggleShare = async (deck: Deck) => {
    setBusy({ id: deck._id, action: 'share' });
    try {
      const res = await api.shareDeck(deck._id);
      const shared = !!res.data?.shared;
      setDecks((list) => (list ?? []).map((d) => (d._id === deck._id ? { ...d, shared } : d)));
      setDetail((d) => (d?._id === deck._id ? { ...d, shared } : d));
      success(shared ? t('toast.sharedOn') : t('toast.sharedOff'));
    } catch (err) {
      error(errorMessage(err) || t('toast.shareFailed'));
    } finally {
      setBusy(null);
    }
  };

  const exportDeck = async (deck: Deck) => {
    setBusy({ id: deck._id, action: 'export' });
    try {
      const data = await api.exportDeck(deck._id);
      const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = exportFileName(deck.name);
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      success(t('toast.exported'));
    } catch (err) {
      error(errorMessage(err) || t('toast.exportFailed'));
    } finally {
      setBusy(null);
    }
  };

  const setArchivedFlag = async (deck: Deck, archive: boolean) => {
    setBusy({ id: deck._id, action: 'archive' });
    try {
      await api.updateDeck(deck._id, { archived: archive });
      if (archive) {
        setDecks((list) => (list ?? []).filter((d) => d._id !== deck._id));
        setArchived((list) => (list ? [...list, { ...deck, archived: true }] : list));
        success(t('toast.archived'));
      } else {
        setArchived((list) => (list ?? []).filter((d) => d._id !== deck._id));
        await loadDecks();
        success(t('toast.unarchived'));
      }
    } catch (err) {
      error(errorMessage(err) || t('toast.archiveFailed'));
    } finally {
      setBusy(null);
    }
  };

  const importDeck = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setImporting(true);
    try {
      const data = JSON.parse(await file.text());
      const res = await api.importDeck(data);
      success(t('toast.imported', { name: res.data?.name ?? '', count: res.data?.card_count ?? 0 }));
      await loadDecks();
    } catch (err) {
      error(err instanceof SyntaxError ? t('toast.invalidJson') : errorMessage(err) || t('toast.importFailed'));
    } finally {
      setImporting(false);
    }
  };

  const languageName = currentTarget ? displayLanguageName(locale, currentTarget.abbreviation, currentTarget.name) : '';
  const s = stats.data;

  return (
    <div className="container py-8 sm:py-10">
      <PageHeader
        icon={<Layers />}
        title={languageName ? t('header.title', { language: languageName }) : t('header.titleFallback')}
        description={t('header.subtitle')}
        actions={
          <Button onClick={() => setForm({ open: true, deck: null })}>
            <Plus className="h-4 w-4" aria-hidden />
            {t('newDeck')}
          </Button>
        }
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0 space-y-6">
          <DueCard loading={!decks} totalDue={totalDue} deck={mostDue} due={dueOf(mostDue ? progress[mostDue._id] : undefined)} onReview={() => mostDue && study(mostDue._id)} hasDecks={!!decks?.length} />

          <Tabs<Tab>
            label={t('tabs.label')}
            value={tab}
            onChange={setTab}
            items={[
              { value: 'review', label: t('tabs.review'), icon: <Play className="h-4 w-4 rtl:-scale-x-100" aria-hidden />, count: decks?.length },
              { value: 'manage', label: t('tabs.manage'), icon: <Pencil className="h-4 w-4" aria-hidden /> },
              { value: 'create', label: t('tabs.create'), icon: <SquarePlus className="h-4 w-4" aria-hidden /> },
              { value: 'archive', label: t('tabs.archive'), icon: <Archive className="h-4 w-4" aria-hidden /> },
            ]}
          />

          {loadFailed ? (
            <EmptyState
              icon={<Layers />}
              title={t('loadFailed')}
              action={
                <Button variant="outline" onClick={() => loadDecks().then(() => setLoadFailed(false)).catch(() => undefined)}>
                  {t('retry')}
                </Button>
              }
            />
          ) : !decks ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} className="h-40 rounded-2xl" />
              ))}
            </div>
          ) : tab === 'review' ? (
            decks.length === 0 ? (
              <NoDecks onCreate={() => setForm({ open: true, deck: null })} />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {decks.map((deck) => (
                  <DeckCard key={deck._id} deck={deck} progress={progress[deck._id]} onOpen={() => setDetail(deck)} onStudy={() => study(deck._id)} />
                ))}
              </div>
            )
          ) : tab === 'manage' ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-muted-foreground">{t('manage.hint')}</p>
                <input ref={importRef} type="file" accept=".json,application/json" onChange={importDeck} className="hidden" />
                <Button variant="outline" size="sm" onClick={() => importRef.current?.click()} loading={importing}>
                  {!importing && <Upload className="h-4 w-4" aria-hidden />}
                  {t('manage.import')}
                </Button>
              </div>
              {decks.length === 0 ? (
                <NoDecks onCreate={() => setForm({ open: true, deck: null })} />
              ) : (
                <Card className="divide-y p-0">
                  {decks.map((deck) => (
                    <ManageRow
                      key={deck._id}
                      deck={deck}
                      progress={progress[deck._id]}
                      busy={busy?.id === deck._id ? busy.action : null}
                      onStudy={() => study(deck._id)}
                      onEdit={() => setForm({ open: true, deck })}
                      onShare={() => toggleShare(deck)}
                      onExport={() => exportDeck(deck)}
                      onArchive={() => setArchivedFlag(deck, true)}
                    />
                  ))}
                </Card>
              )}
            </div>
          ) : tab === 'create' ? (
            <CreateCardForm
              decks={decks}
              onCreateDeck={() => setForm({ open: true, deck: null })}
              onCreated={(deckId) => {
                setDecks((list) => (list ?? []).map((d) => (d._id === deckId ? { ...d, card_count: (d.card_count ?? 0) + 1 } : d)));
                setProgress((p) => {
                  const cur = p[deckId];
                  return cur ? { ...p, [deckId]: { ...cur, totalCards: cur.totalCards + 1, newCards: cur.newCards + 1 } } : p;
                });
              }}
            />
          ) : !archived ? (
            <Skeleton className="h-32 rounded-2xl" />
          ) : archived.length === 0 ? (
            <EmptyState icon={<Archive />} title={t('archive.emptyTitle')} description={t('archive.emptyBody')} />
          ) : (
            <Card className="divide-y p-0">
              {archived.map((deck) => (
                <div key={deck._id} className="flex items-center gap-3 p-4">
                  <span className={cn('h-10 w-1.5 shrink-0 rounded-full opacity-50', deckSwatch(deck.color))} aria-hidden />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">
                      <bdi>{deck.name}</bdi>
                    </p>
                    <p className="text-sm text-muted-foreground">{t('cardCount', { count: deck.card_count ?? 0 })}</p>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setArchivedFlag(deck, false)} loading={busy?.id === deck._id}>
                    {busy?.id !== deck._id && <ArchiveRestore className="h-4 w-4" aria-hidden />}
                    {t('archive.restore')}
                  </Button>
                </div>
              ))}
            </Card>
          )}
        </div>

        <aside className="space-y-6">
          <ActivityCard history={history} streak={s?.streak ?? 0} goal={s?.daily_goal ?? 0} done={s?.daily_goal_progress ?? 0} />
          <LevelCard level={level} />
          <LeaderboardCard />
        </aside>
      </div>

      <DeckFormDialog open={form.open} deck={form.deck} saving={saving} onClose={() => setForm({ open: false, deck: null })} onSave={saveDeck} />
      <DeckDetailDialog
        deck={detail}
        progress={detail ? progress[detail._id] : undefined}
        busy={busy && detail && busy.id === detail._id && busy.action !== 'archive' ? busy.action : null}
        onClose={() => setDetail(null)}
        onStudy={(filter) => detail && study(detail._id, filter)}
        onEdit={() => {
          const deck = detail;
          setDetail(null);
          if (deck) setForm({ open: true, deck });
        }}
        onShare={() => detail && toggleShare(detail)}
        onExport={() => detail && exportDeck(detail)}
      />
    </div>
  );
};

/** The one call to action of the page: review what is due. */
function DueCard({
  loading,
  totalDue,
  deck,
  due,
  hasDecks,
  onReview,
}: {
  loading: boolean;
  totalDue: number;
  deck: Deck | null;
  due: number;
  hasDecks: boolean;
  onReview: () => void;
}) {
  const t = useTranslations('decks.due');
  if (loading) return <Skeleton className="h-28 rounded-3xl" />;
  if (!hasDecks) return null;
  if (totalDue === 0 || !deck) {
    return (
      <Card className="flex items-center gap-4 rounded-3xl p-5">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-success/10 text-success">
          <CheckCircle2 className="h-6 w-6" aria-hidden />
        </span>
        <div>
          <p className="font-semibold">{t('caughtUpTitle')}</p>
          <p className="text-sm text-muted-foreground">{t('caughtUpBody')}</p>
        </div>
      </Card>
    );
  }
  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-cinema p-6 text-cinema-foreground shadow-lift sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-reward">{t('eyebrow')}</p>
        <p className="mt-1 text-2xl font-bold tracking-tight">{t('title', { count: totalDue })}</p>
        <p className="mt-1 truncate text-sm text-white/70">{t.rich('next', { name: deck.name, count: due, n: (c) => <bdi>{c}</bdi> })}</p>
      </div>
      <Button size="lg" onClick={onReview} className="shrink-0 shadow-glow">
        <Play className="h-4 w-4 fill-current rtl:-scale-x-100" aria-hidden />
        {t('cta')}
      </Button>
    </div>
  );
}

function NoDecks({ onCreate }: { onCreate: () => void }) {
  const t = useTranslations('decks.empty');
  return (
    <EmptyState
      icon={<Layers />}
      title={t('title')}
      description={t('body')}
      action={
        <Button onClick={onCreate}>
          <Plus className="h-4 w-4" aria-hidden />
          {t('cta')}
        </Button>
      }
    />
  );
}

/** Segments: learned, caught up, due. What's left is new. */
function DeckBar({ progress }: { progress: DeckProgress | undefined }) {
  const total = progress?.totalCards ?? 0;
  const pct = (n: number) => `${total ? (n / total) * 100 : 0}%`;
  return (
    <div className="flex h-2 overflow-hidden rounded-full bg-muted" aria-hidden>
      {progress && total > 0 && (
        <>
          <span className="h-full bg-success" style={{ width: pct(progress.learned) }} />
          <span className="h-full bg-info/70" style={{ width: pct(progress.caughtUp) }} />
          <span className="h-full bg-warning" style={{ width: pct(progress.pastDue) }} />
        </>
      )}
    </div>
  );
}

function DeckCard({ deck, progress, onOpen, onStudy }: { deck: Deck; progress: DeckProgress | undefined; onOpen: () => void; onStudy: () => void }) {
  const t = useTranslations('decks');
  const total = progress?.totalCards ?? deck.card_count ?? 0;
  const due = dueOf(progress);
  return (
    <Card interactive className="relative flex flex-col overflow-hidden p-5">
      <span className={cn('absolute inset-y-0 start-0 w-1.5', deckSwatch(deck.color))} aria-hidden />
      <button type="button" onClick={onOpen} className="text-start after:absolute after:inset-0 after:content-[''] focus-visible:outline-none [&:focus-visible]:after:rounded-2xl [&:focus-visible]:after:ring-2 [&:focus-visible]:after:ring-ring">
        <span className="flex items-start justify-between gap-2">
          <span className="min-w-0 truncate text-base font-semibold">
            <bdi>{deck.name}</bdi>
          </span>
          {deck.default_review_deck && <Badge variant="muted">{t('badgeDefault')}</Badge>}
        </span>
        <span className="mt-0.5 block text-sm text-muted-foreground">{t('cardCount', { count: total })}</span>
      </button>
      <div className="mt-4 space-y-2">
        <DeckBar progress={progress} />
        <p className="flex flex-wrap gap-x-3 text-xs text-muted-foreground">
          <span className="text-success">{t('learnedCount', { count: progress?.learned ?? 0 })}</span>
          {progress && progress.pastDue > 0 && <span className="text-warning-ink">{t('pastDueCount', { count: progress.pastDue })}</span>}
          {progress && progress.newCards > 0 && <span>{t('newCount', { count: progress.newCards })}</span>}
        </p>
      </div>
      <Button size="sm" variant={due > 0 ? 'default' : 'outline'} className="relative z-10 mt-4" onClick={onStudy} disabled={total === 0}>
        {due > 0 ? t('reviewCount', { count: due }) : total === 0 ? t('noCards') : t('upToDate')}
      </Button>
    </Card>
  );
}

function ManageRow({
  deck,
  progress,
  busy,
  onStudy,
  onEdit,
  onShare,
  onExport,
  onArchive,
}: {
  deck: Deck;
  progress: DeckProgress | undefined;
  busy: 'share' | 'export' | 'archive' | null;
  onStudy: () => void;
  onEdit: () => void;
  onShare: () => void;
  onExport: () => void;
  onArchive: () => void;
}) {
  const t = useTranslations('decks');
  const icon = (action: typeof busy, node: React.ReactNode) => (busy === action ? null : node);
  return (
    <div className="flex flex-wrap items-center gap-3 p-4 sm:flex-nowrap">
      <span className={cn('h-10 w-1.5 shrink-0 rounded-full', deckSwatch(deck.color))} aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-center gap-2 font-medium">
          <bdi className="truncate">{deck.name}</bdi>
          {deck.default_review_deck && <Badge variant="muted">{t('badgeDefault')}</Badge>}
          {deck.shared && <Badge variant="info">{t('badgeShared')}</Badge>}
        </p>
        <p className="text-sm text-muted-foreground">
          {t('cardCount', { count: progress?.totalCards ?? deck.card_count ?? 0 })}
          {progress && dueOf(progress) > 0 && <> · {t('dueCount', { count: dueOf(progress) })}</>}
        </p>
      </div>
      <div className="flex w-full items-center justify-end gap-1 sm:w-auto">
        <Button variant="ghost" size="icon-sm" onClick={onStudy} aria-label={t('manage.study')} title={t('manage.study')}>
          <Play className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
        </Button>
        <Button variant="ghost" size="icon-sm" onClick={onEdit} aria-label={t('manage.edit')} title={t('manage.edit')}>
          <Pencil className="h-4 w-4" aria-hidden />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onShare}
          loading={busy === 'share'}
          aria-pressed={!!deck.shared}
          aria-label={deck.shared ? t('manage.unshare') : t('manage.share')}
          title={deck.shared ? t('manage.unshare') : t('manage.share')}
          className={deck.shared ? 'text-primary' : undefined}
        >
          {icon('share', <Share2 className="h-4 w-4" aria-hidden />)}
        </Button>
        <Button variant="ghost" size="icon-sm" onClick={onExport} loading={busy === 'export'} aria-label={t('manage.export')} title={t('manage.export')}>
          {icon('export', <Download className="h-4 w-4" aria-hidden />)}
        </Button>
        <Button variant="ghost" size="icon-sm" onClick={onArchive} loading={busy === 'archive'} aria-label={t('manage.archive')} title={t('manage.archive')}>
          {icon('archive', <Archive className="h-4 w-4" aria-hidden />)}
        </Button>
      </div>
    </div>
  );
}

/** The learner's own flashcard: a question and its answer, in one of their decks. */
function CreateCardForm({ decks, onCreated, onCreateDeck }: { decks: Deck[]; onCreated: (deckId: string) => void; onCreateDeck: () => void }) {
  const t = useTranslations('decks.create');
  const { success, error } = useToast();
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [deckId, setDeckId] = useState('');
  const [saving, setSaving] = useState(false);
  const target = deckId || decks.find((d) => d.default_review_deck)?._id || decks[0]?._id || '';

  if (decks.length === 0) {
    return (
      <EmptyState
        icon={<SquarePlus />}
        title={t('needDeckTitle')}
        description={t('needDeckBody')}
        action={
          <Button onClick={onCreateDeck}>
            <Plus className="h-4 w-4" aria-hidden />
            {t('createDeck')}
          </Button>
        }
      />
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!front.trim() || !back.trim() || !target) return;
    setSaving(true);
    try {
      await api.addCustomCard(target, { front_text: front.trim(), back_text: back.trim() });
      setFront('');
      setBack('');
      onCreated(target);
      success(t('created'));
    } catch (err) {
      error(errorMessage(err) || t('failed'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="p-5 sm:p-6">
      <form onSubmit={submit} className="mx-auto max-w-xl space-y-5">
        <div>
          <h2 className="text-lg font-semibold">{t('title')}</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">{t('subtitle')}</p>
        </div>
        <Field label={t('front')} hint={t('frontHint')}>
          {(props) => <Textarea {...props} rows={2} maxLength={500} dir={front ? 'auto' : undefined} value={front} onChange={(e) => setFront(e.target.value)} />}
        </Field>
        <Field label={t('back')} hint={t('backHint')}>
          {(props) => <Textarea {...props} rows={2} maxLength={500} dir={back ? 'auto' : undefined} value={back} onChange={(e) => setBack(e.target.value)} />}
        </Field>
        <Field label={t('deck')}>
          {(props) => (
            <Select {...props} value={target} onChange={(e) => setDeckId(e.target.value)}>
              {decks.map((d) => (
                <option key={d._id} value={d._id}>
                  {d.name}
                </option>
              ))}
            </Select>
          )}
        </Field>
        <Button type="submit" size="lg" className="w-full" disabled={!front.trim() || !back.trim()} loading={saving}>
          {t('submit')}
        </Button>
      </form>
    </Card>
  );
}
