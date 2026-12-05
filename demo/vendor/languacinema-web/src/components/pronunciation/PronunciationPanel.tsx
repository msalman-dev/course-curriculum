'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Check, ChevronDown, Loader2, Mic, Search, Volume2 } from 'lucide-react';
import { api } from '@/lib/api';
import { cn } from '@/lib/utils';
import { contentProps } from '@/lib/languages';
import { PLAYBACK_RATES, accentName, groupByLocale, pronunciationLoader } from '@/lib/pronunciation';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { Input } from '@/components/ui/Input';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import type { LearningAudio } from '@/components/words/useLearningAudio';
import type { PronunciationDto, PronunciationKind, TtsVoice } from '@/types';
import type { Pronunciations } from './usePronunciations';

const voiceAsItem = (v: TtsVoice): PronunciationDto => ({
  id: `tts:${v.id}`,
  source: 'tts',
  kind: 'audio',
  locale: v.locale,
  label: v.name,
  voice: v.id,
  url: null,
  mimeType: 'audio/mpeg',
  is_primary: false,
});

/** Arrow keys move between the rows of the panel. */
function moveFocus(e: React.KeyboardEvent<HTMLElement>) {
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  const rows = Array.from(e.currentTarget.closest('[role="dialog"]')?.querySelectorAll<HTMLElement>('[data-pron-row]') ?? []);
  const i = rows.indexOf(e.target as HTMLElement);
  if (i < 0) return;
  e.preventDefault();
  rows[(i + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length]?.focus();
}

/**
 * Every pronunciation of a word or sentence, by accent (recordings first). Tapping a row plays it
 * and makes it the default for this visit; "Use … by default" saves the accent (and the voice, when
 * a voice was chosen) and the speed. "All voices" explores every voice of the language.
 */
export function PronunciationPanel({
  open,
  onClose,
  kind,
  id,
  text,
  languageCode,
  pron,
  player,
  onContribute,
}: {
  open: boolean;
  onClose: () => void;
  kind: PronunciationKind;
  id: string;
  text: string;
  languageCode?: string;
  pron: Pronunciations;
  player: LearningAudio;
  /** Shown only when contributions are open to this learner. */
  onContribute?: () => void;
}) {
  const t = useTranslations('vocabulary.pronunciation');
  const locale = useLocale();
  const { isAuthenticated } = useAuth();
  const { success, error } = useToast();
  const [selected, setSelected] = useState<PronunciationDto | null>(null);
  const [rate, setRate] = useState<number>(pron.rate);
  const [saving, setSaving] = useState(false);
  const [exploring, setExploring] = useState(false);

  // Each opening starts from what plays now.
  useEffect(() => {
    if (!open) return;
    setSelected(pron.current);
    setRate(pron.rate);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when the panel opens
  }, [open]);

  const list = pron.list;
  const groups = useMemo(() => groupByLocale(list?.items ?? [], list?.locales), [list]);

  const play = (item: PronunciationDto) => {
    setSelected(item);
    pron.choose(item);
    void player.play(`row:${item.id}`, pronunciationLoader(kind, id, item), { rate });
  };

  const changeRate = (value: string) => {
    const r = Number(value);
    setRate(r);
    pron.chooseRate(r);
  };

  const save = async () => {
    if (!selected) return;
    setSaving(true);
    const ok = await pron.save({ locale: selected.locale, voice: selected.source === 'tts' ? selected.voice : null, voiceLabel: selected.label, rate });
    setSaving(false);
    if (!ok) return error(t('saveFailed'));
    success(isAuthenticated ? t('saved', { accent: accentName(locale, selected.locale) }) : t('savedOnDevice', { accent: accentName(locale, selected.locale) }));
    onClose();
  };

  const rowProps = { player, currentId: pron.current?.id ?? null, selectedId: selected?.id ?? null, onPlay: play };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('title')}
      description={<span {...contentProps(languageCode)}>{text}</span>}
      footer={
        selected ? (
          <Button className="h-auto min-h-10 w-full whitespace-normal py-2 text-center sm:w-auto" onClick={save} loading={saving}>
            {!saving && <Check className="h-4 w-4" aria-hidden />}
            {t('useByDefault', { accent: accentName(locale, selected.locale) })}
          </Button>
        ) : undefined
      }
    >
      <div className="space-y-5 pb-2" onKeyDown={moveFocus}>
        {!list ? (
          <div className="flex justify-center py-6" role="status" aria-label={t('loading')}>
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" aria-hidden />
          </div>
        ) : (
          groups.map((g) => (
            <section key={g.locale} aria-labelledby={`pron-${g.locale}`}>
              <h3 id={`pron-${g.locale}`} className="mb-1.5 text-sm font-semibold text-muted-foreground">
                {accentName(locale, g.locale)}
              </h3>
              <ul className="space-y-1">
                {g.items.map((item) => (
                  <PronunciationRow key={item.id} item={item} {...rowProps} />
                ))}
              </ul>
            </section>
          ))
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
          <span className="text-sm font-medium">{t('speed')}</span>
          <SegmentedControl
            size="sm"
            label={t('speed')}
            value={String(rate)}
            onChange={changeRate}
            options={PLAYBACK_RATES.map((r) => ({ value: String(r), label: <span dir="ltr">{t('rate', { rate: r })}</span> }))}
          />
        </div>

        <div className="border-t pt-4">
          <Button variant="ghost" size="sm" className="-ms-3" aria-expanded={exploring} onClick={() => setExploring((x) => !x)}>
            <ChevronDown className={cn('h-4 w-4 transition-transform', exploring && 'rotate-180')} aria-hidden />
            {t('allVoices')}
          </Button>
          {exploring && languageCode && <VoiceExplorer languageCode={languageCode} order={list?.locales ?? []} {...rowProps} />}
        </div>

        {onContribute && (
          <div className="border-t pt-4">
            <Button variant="link" size="sm" className="px-0" onClick={onContribute}>
              <Mic className="h-4 w-4" aria-hidden />
              {t('contribute')}
            </Button>
          </div>
        )}
      </div>
    </Dialog>
  );
}

function PronunciationRow({
  item,
  player,
  currentId,
  selectedId,
  onPlay,
}: {
  item: PronunciationDto;
  player: LearningAudio;
  currentId: string | null;
  selectedId: string | null;
  onPlay: (item: PronunciationDto) => void;
}) {
  const t = useTranslations('vocabulary.pronunciation');
  const locale = useLocale();
  const key = `row:${item.id}`;
  const playing = player.playingKey === key;
  const loading = player.loadingKey === key;
  const selected = selectedId === item.id;
  const name = item.source === 'recording' ? t('recorded', { label: item.label }) : t('voice', { label: item.label });
  return (
    <li>
      <button
        type="button"
        data-pron-row
        onClick={() => onPlay(item)}
        aria-pressed={selected}
        aria-busy={loading || undefined}
        aria-label={t('rowLabel', { name, accent: accentName(locale, item.locale) })}
        className={cn(
          'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          selected ? 'bg-primary/10' : 'hover:bg-accent'
        )}
      >
        <span
          className={cn(
            'grid h-8 w-8 shrink-0 place-items-center rounded-full',
            playing ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary'
          )}
          aria-hidden
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Volume2 className="h-4 w-4" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium">
            {item.source === 'recording' ? t('recordedPrefix') : t('voicePrefix')}
            <span aria-hidden> · </span>
            <bdi>{item.label}</bdi>
            {item.kind === 'video' && <span className="text-muted-foreground"> ({t('video')})</span>}
          </span>
        </span>
        {currentId === item.id && (
          <Badge variant="muted" className="shrink-0">
            {t('current')}
          </Badge>
        )}
        {selected && <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden />}
      </button>
    </li>
  );
}

/** Every voice of the language (the full catalog), by accent, with a search. Plays the word or sentence in the voice. */
function VoiceExplorer({
  languageCode,
  order,
  ...rowProps
}: {
  languageCode: string;
  order: string[];
  player: LearningAudio;
  currentId: string | null;
  selectedId: string | null;
  onPlay: (item: PronunciationDto) => void;
}) {
  const t = useTranslations('vocabulary.pronunciation');
  const locale = useLocale();
  const [voices, setVoices] = useState<TtsVoice[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let live = true;
    api
      .getVoices(languageCode, true)
      .then((r) => live && setVoices(r.success && r.data ? r.data.voices : []))
      .catch(() => {
        if (!live) return;
        setVoices([]);
        setFailed(true);
      });
    return () => {
      live = false;
    };
  }, [languageCode]);

  const groups = useMemo(() => {
    const q = query.trim().toLocaleLowerCase(locale);
    const matching = (voices ?? []).filter(
      (v) => !q || [v.name, v.locale, accentName(locale, v.locale), v.gender].some((s) => s.toLocaleLowerCase(locale).includes(q))
    );
    return groupByLocale(matching.map(voiceAsItem), order);
  }, [voices, query, locale, order]);

  if (voices === null) {
    return (
      <div className="flex justify-center py-4" role="status" aria-label={t('loadingVoices')}>
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" aria-hidden />
      </div>
    );
  }
  if (failed) return <p className="py-2 text-sm text-muted-foreground">{t('voicesFailed')}</p>;

  return (
    <div className="mt-3 space-y-4">
      <div className="relative">
        <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <Input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('searchVoices')} aria-label={t('searchVoices')} className="ps-9" />
      </div>
      <p className="text-xs text-muted-foreground" aria-live="polite">
        {t('voiceCount', { count: groups.reduce((n, g) => n + g.items.length, 0) })}
      </p>
      {groups.map((g) => (
        <section key={g.locale}>
          <h4 className="mb-1.5 text-sm font-semibold text-muted-foreground">{accentName(locale, g.locale)}</h4>
          <ul className="space-y-1">
            {g.items.map((item) => (
              <PronunciationRow key={item.id} item={item} {...rowProps} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
