'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Check, Plus, Volume2 } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { api } from '@/lib/api';
import { pronunciationUrl } from '@/lib/pronunciation';
import { contentProps } from '@/lib/languages';
import { languageIdOf } from '@/lib/languageAvailability';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { useToast } from '@/contexts/ToastContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { Dialog } from '@/components/ui/Dialog';
import { Skeleton } from '@/components/ui/Skeleton';
import { FlagTranslationButton } from '@/components/common/FlagTranslationButton';
import { TranslationFallbackTag } from '@/components/common/TranslationFallbackTag';
import type { FlagTarget, Word } from '@/types';

type TranslationRow = { _id: string; text: string; target_language_id: unknown };

/**
 * A word's meaning, pronunciation and "save for review", opened from a caption, a
 * transcript or a book sentence. Shared by every watch and read screen.
 */
export function WordSheet({
  wordId,
  onClose,
  languageCode,
}: {
  /** The word to show; `null` closes the sheet. */
  wordId: string | null;
  onClose: () => void;
  /** Code of the language the word is in (for lang/dir). */
  languageCode?: string;
}) {
  const t = useTranslations('movies.word');
  const { isAuthenticated } = useAuth();
  const { sourceLanguageId } = useLanguagePrefs();
  const { success, error } = useToast();

  const [word, setWord] = useState<Word | null>(null);
  const [rows, setRows] = useState<TranslationRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [cardId, setCardId] = useState<string | null>(null);
  const [inReview, setInReview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!wordId) return;
    let cancelled = false;
    setWord(null);
    setRows([]);
    setFailed(false);
    setInReview(false);
    setCardId(null);
    setLoading(true);
    (async () => {
      try {
        const [w, tr, rev] = await Promise.all([
          api.getWordById(wordId, sourceLanguageId ? { source_language_id: sourceLanguageId } : undefined),
          api.getWordTranslations(wordId).catch(() => null),
          isAuthenticated ? api.checkWordInReview(wordId).catch(() => null) : Promise.resolve(null),
        ]);
        if (cancelled) return;
        if (w.success && w.data) setWord(w.data);
        else setFailed(true);
        if (tr?.success && tr.data) setRows(tr.data.filter((r) => r.text));
        if (rev?.success && rev.data) {
          setInReview(!!rev.data.inReview);
          setCardId(rev.data.card?._id || rev.data.cards?.[0]?._id || null);
        }
      } catch {
        if (!cancelled) setFailed(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [wordId, isAuthenticated]);

  // Stop the pronunciation when the sheet closes or moves to another word.
  useEffect(
    () => () => {
      audio.current?.pause();
      audio.current = null;
      setPlaying(false);
    },
    [wordId]
  );

  // The learner's own glosses (every sense); else the server's choice for them (translationChoice.ts
  // §8: an equivalent word, else the English gloss or equivalent, marked), as the rest of the app shows.
  const mine = rows.filter((r) => sourceLanguageId && languageIdOf(r.target_language_id) === sourceLanguageId);
  const chosen = word?.translation ?? null;
  const meanings: Array<{ key: string; text: string; fallback: boolean; target: FlagTarget | null }> = mine.length
    ? mine.map((r) => ({ key: r._id, text: r.text, fallback: false, target: wordId ? { kind: 'word_gloss', id: wordId, entry_id: r._id } : null }))
    : chosen?.display
      ? [
          {
            key: chosen.link_id ?? chosen.gloss_id ?? 'chosen',
            text: chosen.display,
            fallback: chosen.fallback,
            target:
              !wordId ? null
              : chosen.source === 'equivalent' && chosen.link_id ? { kind: 'word_link', id: chosen.link_id, entry_id: wordId }
              : chosen.gloss_id ? { kind: 'word_gloss', id: wordId, entry_id: chosen.gloss_id }
              : null,
          },
        ]
      : [];
  const wordType = word && typeof word.word_type_id === 'object' ? (word.word_type_id as { name?: string })?.name : null;
  const content = contentProps(languageCode);

  const playAudio = async () => {
    if (!word) return;
    if (playing) {
      audio.current?.pause();
      setPlaying(false);
      return;
    }
    // The viewer's default pronunciation (a voice not generated yet is generated now). No panel here:
    // the learner is watching or reading and goes back to it in one tap.
    try {
      const url = await pronunciationUrl('word', word._id, word.audio);
      if (!url) throw new Error('no audio');
      audio.current?.pause();
      const a = new Audio(url);
      a.onended = () => setPlaying(false);
      a.onerror = () => {
        setPlaying(false);
        error(t('audioFailed'));
      };
      audio.current = a;
      await a.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
      error(t('audioFailed'));
    }
  };

  const toggleSaved = async () => {
    if (!word) return;
    setBusy(true);
    try {
      if (inReview && cardId) {
        const r = await api.removeWordFromReview(cardId);
        if (r.success) {
          setInReview(false);
          setCardId(null);
          success(t('removed'));
        } else error(t('updateFailed'));
      } else {
        const r = await api.addWordToReview({ word_id: word._id });
        if (r.success) {
          setInReview(true);
          setCardId(r.data?._id || r.data?.card?._id || null);
          success(t('saved'));
        } else error(t('updateFailed'));
      }
    } catch (err: unknown) {
      const message = String((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? '');
      if (/already/i.test(message)) setInReview(true);
      else error(t('updateFailed'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog
      open={!!wordId}
      onClose={onClose}
      size="sm"
      title={
        word ? (
          <span {...content} className="text-2xl">
            {word.target_text}
          </span>
        ) : (
          t('title')
        )
      }
      footer={
        word ? (
          <>
            <Link href={`/vocabulary/${word._id}`} className={buttonVariants({ variant: 'outline' })}>
              {t('fullDetails')}
            </Link>
            {isAuthenticated ? (
              <Button onClick={toggleSaved} loading={busy} variant={inReview ? 'outline' : 'default'} className={inReview ? 'border-success/40 text-success' : undefined}>
                {inReview ? <Check className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
                {inReview ? t('inDeck') : t('save')}
              </Button>
            ) : (
              <Link href="/signup" className={buttonVariants()}>
                {t('signUpToSave')}
              </Link>
            )}
          </>
        ) : undefined
      }
    >
      {loading ? (
        <div className="space-y-3" aria-busy>
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-4 w-48" />
        </div>
      ) : failed || !word ? (
        <p className="text-sm text-muted-foreground">{t('loadFailed')}</p>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {word.audio && (
              <Button variant="soft" size="sm" onClick={playAudio} aria-pressed={playing}>
                <Volume2 className={playing ? 'h-4 w-4 animate-pulse' : 'h-4 w-4'} aria-hidden />
                {playing ? t('playing') : t('pronunciation')}
              </Button>
            )}
            {wordType && (
              <Badge variant="muted" dir="auto">
                {wordType}
              </Badge>
            )}
            {word.gender && (
              <Badge variant="outline" dir="auto">
                {word.gender}
              </Badge>
            )}
            {word.plural && (
              <Badge variant="outline">
                {t.rich('plural', { plural: word.plural, w: (c) => <bdi {...content}>{c}</bdi> })}
              </Badge>
            )}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t('meaning')}</p>
            {meanings.length > 0 ? (
              <ul className="mt-1.5 space-y-1">
                {meanings.map((m) => (
                  <li key={m.key} className="flex items-center justify-between gap-2">
                    <span dir="auto" className="text-start text-lg">
                      {m.text}
                      {m.fallback && <TranslationFallbackTag />}
                    </span>
                    {m.target && <FlagTranslationButton target={m.target} className="shrink-0" />}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1.5 text-sm text-muted-foreground">{t('noTranslation')}</p>
            )}
          </div>
        </div>
      )}
    </Dialog>
  );
}
