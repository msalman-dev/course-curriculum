'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { ArrowLeft, BookmarkCheck, ChevronLeft, ChevronRight, Film, Flag, Layers, Play, Plus, Share2, Trash2, UserPlus } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { useNavigate, useParams } from '@/lib/router';
import { api } from '@/lib/api';
import { cn } from '@/lib/utils';
import { contentProps } from '@/lib/languages';
import { languageLabel } from '@/lib/learnerLabels';
import { pickTranslation } from '@/lib/languageAvailability';
import { pronunciationLoader, speechUrl } from '@/lib/pronunciation';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { useToast } from '@/contexts/ToastContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Select } from '@/components/ui/Input';
import { Skeleton } from '@/components/ui/Skeleton';
import { RichText } from '@/components/common/RichText';
import { TranslationFallbackTag } from '@/components/common/TranslationFallbackTag';
import { MissingTranslationNote, OtherTranslationsList, ShowOtherTranslationsToggle } from '@/components/common/OtherTranslations';
import { TranslationReveal } from '@/components/common/TranslationReveal';
import { AddToReviewDialog } from '@/components/words/AddToReviewDialog';
import { PlayerButton } from '@/components/words/AudioButton';
import { SENTENCE_CARD_TYPES, addCards, type SentenceCardType } from '@/components/words/cardTypes';
import { useLanguageCode } from '@/components/words/hooks';
import { useLearningAudio } from '@/components/words/useLearningAudio';
import { MediaStrip } from '@/components/pronunciation/MediaStrip';
import { PronunciationControls } from '@/components/pronunciation/PronunciationControls';
import type { Sentence } from '@/types';

const VOCAB_PREVIEW_COUNT = 8;

/** One sentence: listen, translation (by the sentence-page rules), explanation, vocabulary, examples, review. */
export const SentenceDetail: React.FC = () => {
  const t = useTranslations('vocabulary');
  const format = useFormatter();
  const locale = useLocale();
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated } = useAuth();
  const { sourceLanguageId, targetLanguageId, languages, translationContext } = useLanguagePrefs();
  const navigate = useNavigate();
  const { success, error } = useToast();

  const [sentence, setSentence] = useState<Sentence | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showAllVocab, setShowAllVocab] = useState(false);
  // Which language's explanation to show (null = the default below).
  const [explanationLang, setExplanationLang] = useState<string | null>(null);
  const [inReview, setInReview] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [deckOpen, setDeckOpen] = useState(false);
  const [showOtherTranslations, setShowOtherTranslations] = useState(false);
  const [flagState, setFlagState] = useState<'idle' | 'sending' | 'flagged'>('idle');
  const code = useLanguageCode(sentence?.languageId ?? sentence?.target_language_id);

  const audio = useLearningAudio((reason) => error(reason === 'unavailable' ? t('toast.audioFailed') : t('toast.playFailed')));

  // Previous/next follow the order of the list the learner came from.
  const neighbors = useMemo(() => {
    try {
      const list: string[] = JSON.parse(sessionStorage.getItem('sentenceNavList') || '[]');
      const idx = id ? list.indexOf(id) : -1;
      return { idx, total: list.length, prev: idx > 0 ? list[idx - 1] : null, next: idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null };
    } catch {
      return { idx: -1, total: 0, prev: null, next: null };
    }
  }, [id]);

  useEffect(() => {
    if (!id) return;
    let live = true;
    setIsLoading(true);
    setShowAllVocab(false);
    setExplanationLang(null);
    setFlagState('idle');
    (async () => {
      try {
        const r = await api.getSentenceById(id, sourceLanguageId ? { source_language_id: sourceLanguageId } : undefined);
        if (!live) return;
        setSentence(r.success && r.data ? r.data : null);
        if (isAuthenticated) {
          const [review, flag] = await Promise.all([
            api.checkSentenceInReview(id).catch(() => null),
            r.data?.translationId ? api.checkTranslationFlagged({ kind: 'sentence_link', id: r.data.translationId, entry_id: id }).catch(() => null) : null,
          ]);
          if (!live) return;
          setInReview(!!review?.data?.inReview);
          if (flag?.data?.flagged) setFlagState('flagged');
        }
      } catch {
        if (live) setSentence(null);
      } finally {
        if (live) setIsLoading(false);
      }
    })();
    return () => {
      live = false;
    };
  }, [id, isAuthenticated, sourceLanguageId]);

  // A sentence is a shareable link, so it opens whatever language is being learned. But when
  // the learner switches their learning language here, the list for the new one is more useful.
  const prevTargetRef = useRef<string | undefined>(undefined);
  useEffect(() => {
    const prev = prevTargetRef.current;
    prevTargetRef.current = targetLanguageId;
    if (!prev || !targetLanguageId || prev === targetLanguageId || !sentence) return;
    const sentLang = sentence.target_language_id ? String(sentence.target_language_id) : null;
    if (sentLang && sentLang !== String(targetLanguageId)) navigate('/sentences');
  }, [targetLanguageId, sentence, navigate]);

  // A translation is free text: spoken by the language's default voice (POST /tts/speak).
  const translationAudio = (text: string, langId?: string) => async () => {
    const lang = languages.find((l) => l._id === (langId || sourceLanguageId));
    return speechUrl(text, lang?.abbreviation?.toLowerCase());
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: sentence?.target_text || t('meta.sentenceTitle'), url });
      else {
        await navigator.clipboard.writeText(url);
        success(t('toast.linkCopied'));
      }
    } catch {
      /* dismissed */
    }
  };

  const addToReview = async ({ deckId, slugs }: { deckId: string | null; slugs: SentenceCardType[] }) => {
    if (!sentence) return false;
    const r = await addCards(slugs, (slug) => api.addSentenceToReview({ sentence_id: sentence._id, deck_id: deckId, card_type_slug: slug }));
    if (r.added.length) success(t('toast.sentenceAdded'));
    else if (r.existing.length) success(t('toast.sentenceAlreadyInDeck'));
    if (r.failed.length) error(t('toast.cardsNotAdded', { types: format.list(r.failed.map((s) => t(`cardTypes.${s}.name`)), { type: 'conjunction' }) }));
    const saved = r.added.length + r.existing.length > 0;
    if (saved) setInReview(true);
    return saved;
  };

  const removeFromReview = async () => {
    if (!sentence) return;
    setIsRemoving(true);
    try {
      const r = await api.removeSentenceFromReview(sentence._id, [...SENTENCE_CARD_TYPES]);
      if (!r.success) throw new Error();
      success(t('toast.sentenceRemoved'));
      setInReview(false);
    } catch {
      error(t('toast.sentenceRemoveFailed'));
    } finally {
      setIsRemoving(false);
    }
  };

  const reportTranslation = async () => {
    if (!sentence?.translationId || flagState !== 'idle') return;
    setFlagState('sending');
    try {
      // The translation shown is the link between this sentence and its translation.
      await api.flagTranslation({ kind: 'sentence_link', id: sentence.translationId, entry_id: sentence._id });
      setFlagState('flagged');
      success(t('word.toast.flagged'));
    } catch (err: any) {
      if (err?.response?.status === 409) setFlagState('flagged');
      else {
        setFlagState('idle');
        error(t('word.toast.flagFailed'));
      }
    }
  };

  const openDeck = () => (isAuthenticated ? setDeckOpen(true) : navigate('/signup'));

  if (isLoading) return <DetailSkeleton />;

  if (!sentence) {
    return (
      <div className="container py-8 sm:py-10">
        <EmptyState
          title={t('sentenceDetail.notFound')}
          action={
            <Link href="/sentences" className={buttonVariants({ variant: 'outline' })}>
              <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
              {t('sentenceDetail.backToSentences')}
            </Link>
          }
        />
      </div>
    );
  }

  const levelAbbr = sentence.level || null;
  const deck = sentence.deck || null;
  const translationText = typeof sentence.translation === 'string' ? sentence.translation : null;
  // The explanation can be shown in any language it was written in, from a labelled switcher.
  // Default: the learner's native language, else English, else none.
  const availableExplanations = sentence.availableExplanations || [];
  const explanationDefaultLang = pickTranslation(availableExplanations, (e) => e.languageId, translationContext)?.row.languageId || '';
  const selectedExplanationLang =
    explanationLang && availableExplanations.some((e) => e.languageId === explanationLang) ? explanationLang : explanationDefaultLang;
  const explanationHtml =
    availableExplanations.find((e) => e.languageId === selectedExplanationLang)?.html ||
    (availableExplanations.length === 0 ? sentence.explanationRichText : null) ||
    null;
  const explanationLangLabel = (langId: string) => languageLabel(locale, languages.find((x) => x._id === langId)) || t('translation.fallbackName');
  const vocabulary = sentence.vocabulary || [];
  const examples = sentence.examples || [];
  // Learners see their native language only; guests and learners without one get every language.
  const nativeTranslation = translationText ? [{ text: translationText, languageId: sourceLanguageId || '' }] : [];
  const allTranslations = sentence.translations || [];
  const visibleVocab = showAllVocab ? vocabulary : vocabulary.slice(0, VOCAB_PREVIEW_COUNT);
  const createdAt = sentence.createdAt ? new Date(sentence.createdAt) : null;

  return (
    <div className="container py-6 sm:py-8">
      {/* Breadcrumb + share + previous/next */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <nav aria-label={t('sentenceDetail.breadcrumb')} className="flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground">
          <Link href="/sentences" className="shrink-0 hover:text-primary">
            {t('sentences.title')}
          </Link>
          <ChevronRight className="h-4 w-4 shrink-0 rtl:-scale-x-100" aria-hidden />
          <span {...contentProps(code)} className="truncate font-medium text-foreground" aria-current="page">
            {sentence.target_text}
          </span>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleShare} aria-label={t('sentenceDetail.share')}>
            <Share2 className="h-4 w-4" aria-hidden />
            <span className="hidden sm:inline">{t('sentenceDetail.share')}</span>
          </Button>
          {neighbors.idx >= 0 && neighbors.total > 1 && (
            <div className="flex items-center overflow-hidden rounded-lg border">
              <Button
                variant="ghost"
                size="icon-sm"
                className="rounded-none"
                disabled={!neighbors.prev}
                onClick={() => neighbors.prev && navigate(`/sentences/${neighbors.prev}`)}
                aria-label={t('sentenceDetail.previous')}
              >
                <ChevronLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                className="rounded-none border-s"
                disabled={!neighbors.next}
                onClick={() => neighbors.next && navigate(`/sentences/${neighbors.next}`)}
                aria-label={t('sentenceDetail.next')}
              >
                <ChevronRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* One grid so that, on phones, practice and details come right after the sentence. */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
          {/* Hero */}
          <Card className="min-w-0 p-6 md:p-8 lg:col-span-2">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {levelAbbr && (
                  <Badge variant="outline" dir="ltr">
                    {levelAbbr}
                  </Badge>
                )}
                {deck && <Badge dir="auto">{deck.name}</Badge>}
                {isAuthenticated && inReview && (
                  <Badge variant="success">
                    <BookmarkCheck aria-hidden />
                    {t('sentences.inReview')}
                  </Badge>
                )}
              </div>
              {neighbors.idx >= 0 && neighbors.total > 1 && (
                <span className="text-sm text-muted-foreground tabular-nums">
                  {t('sentenceDetail.position', { current: neighbors.idx + 1, total: neighbors.total })}
                </span>
              )}
            </div>

            <div className="space-y-4 py-2 text-center">
              <h1 {...contentProps(code)} className="text-2xl font-bold leading-snug md:text-4xl">
                {sentence.target_text}
              </h1>
              <PronunciationControls kind="sentence" id={sentence._id} text={sentence.target_text} languageCode={code} audio={sentence.audio} player={audio} />
              {nativeTranslation.length > 0 && (
                <TranslationReveal
                  translations={nativeTranslation}
                  align="center"
                  defaultOpen
                  renderItemActions={(tr) => <PlayerButton player={audio} playKey="translation" size="sm" load={translationAudio(tr.text, tr.languageId)} />}
                />
              )}
              {sentence.translationMissing && (
                <div className="flex flex-col items-center gap-3 pt-2">
                  <MissingTranslationNote />
                  {allTranslations.length > 0 && <ShowOtherTranslationsToggle checked={showOtherTranslations} onChange={setShowOtherTranslations} />}
                </div>
              )}
              {allTranslations.length > 0 && (!isAuthenticated || showOtherTranslations) && (
                <OtherTranslationsList
                  translations={allTranslations}
                  variant="hero"
                  className="pt-4"
                  renderAction={(tr) => (
                    <PlayerButton player={audio} playKey={`translation-${tr.languageId}`} size="sm" load={translationAudio(tr.text, tr.languageId)} />
                  )}
                />
              )}
            </div>

            {sentence.pronunciation && (
              <div className="mt-6 flex items-center gap-3 rounded-xl bg-muted px-4 py-3">
                <span className="text-sm font-medium">{t('sentenceDetail.pronunciationSlow')}</span>
                <span {...contentProps(code)} className="ms-auto truncate font-mono text-sm text-muted-foreground">
                  {sentence.pronunciation}
                </span>
              </div>
            )}

            <MediaStrip media={sentence.media ?? []} title={sentence.target_text} languageCode={code} className="mx-auto mt-6 w-fit max-w-full" />
          </Card>

        <aside className="space-y-6 lg:col-start-3 lg:row-span-4 lg:row-start-1">
          {isAuthenticated ? (
            <Card className="p-6">
              <h2 className="text-lg font-semibold">{t('sentenceDetail.practiceTitle')}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{inReview ? t('sentenceDetail.inReviewBody') : t('sentenceDetail.practiceBody')}</p>
              <div className="mt-4 space-y-2">
                {inReview ? (
                  <>
                    <Link href="/decks" className={buttonVariants({ className: 'w-full' })}>
                      <Layers className="h-4 w-4" aria-hidden />
                      {t('sentenceDetail.openDecks')}
                    </Link>
                    <Button variant="ghost" className="w-full text-destructive hover:text-destructive" onClick={removeFromReview} loading={isRemoving}>
                      {!isRemoving && <Trash2 className="h-4 w-4" aria-hidden />}
                      {t('list.removeFromReviews')}
                    </Button>
                  </>
                ) : (
                  <Button className="w-full" onClick={openDeck}>
                    <Plus className="h-4 w-4" aria-hidden />
                    {t('addModal.add')}
                  </Button>
                )}
              </div>
            </Card>
          ) : (
            <Card className="p-6 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                <UserPlus className="h-6 w-6" aria-hidden />
              </span>
              <h2 className="mt-3 text-lg font-semibold">{t('sentenceDetail.guestTitle')}</h2>
              <p className="mb-4 mt-1 text-sm text-muted-foreground">{t('sentenceDetail.guestBody')}</p>
              <Link href="/signup" className={buttonVariants({ className: 'w-full' })}>
                {t('sentenceDetail.signUp')}
              </Link>
            </Card>
          )}

          <Card className="p-6">
            <h2 className="mb-4 text-lg font-semibold">{t('sentenceDetail.about')}</h2>
            <dl className="space-y-3 text-sm">
              <Row label={t('list.colLevel')}>{levelAbbr ? <span dir="ltr">{levelAbbr}</span> : t('sentenceDetail.none')}</Row>
              {deck && (
                <Row label={t('sentenceDetail.deck')}>
                  <span dir="auto">{deck.name}</span>
                </Row>
              )}
              {createdAt && !Number.isNaN(createdAt.getTime()) && <Row label={t('sentences.colAdded')}>{format.dateTime(createdAt, { dateStyle: 'medium' })}</Row>}
              <Row label={t('sentenceDetail.vocabulary')}>{format.number(vocabulary.length)}</Row>
            </dl>
            {isAuthenticated && sentence.translationId && (
              <Button
                variant="ghost"
                size="sm"
                className={cn('mt-4 w-full justify-start text-muted-foreground', flagState === 'flagged' && 'text-foreground')}
                onClick={reportTranslation}
                disabled={flagState !== 'idle'}
                loading={flagState === 'sending'}
              >
                {flagState !== 'sending' && <Flag className={cn('h-4 w-4', flagState === 'flagged' && 'fill-current text-destructive')} aria-hidden />}
                {flagState === 'flagged' ? t('word.flagged') : t('sentenceDetail.reportTranslation')}
              </Button>
            )}
          </Card>
        </aside>

          {/* Explanation */}
          <Card className="min-w-0 p-6 lg:col-span-2">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">{t('sentenceDetail.explanation')}</h2>
              {explanationHtml && availableExplanations.length > 1 && (
                <Select
                  value={selectedExplanationLang}
                  onChange={(e) => setExplanationLang(e.target.value)}
                  aria-label={t('sentenceDetail.explanationLanguage')}
                  className="h-9 w-auto text-xs"
                >
                  {availableExplanations.map((e) => (
                    <option key={e.languageId} value={e.languageId}>
                      {explanationLangLabel(e.languageId)}
                    </option>
                  ))}
                </Select>
              )}
            </div>
            {explanationHtml ? <RichText html={explanationHtml} /> : <p className="text-muted-foreground">{t('sentenceDetail.noExplanation')}</p>}
          </Card>

          {/* Vocabulary */}
          {vocabulary.length > 0 && (
            <Card className="min-w-0 p-6 lg:col-span-2">
              <h2 className="mb-4 text-lg font-semibold">{t('sentenceDetail.vocabulary')}</h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {visibleVocab.map((w) => (
                  <div key={w.id} className="relative flex items-center justify-between gap-3 rounded-xl border bg-background px-4 py-3 transition-colors hover:border-primary/40">
                    <div className="min-w-0">
                      <Link
                        href={`/vocabulary/${w.id}`}
                        className="block truncate font-medium after:absolute after:inset-0 after:rounded-xl after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring"
                      >
                        <span {...contentProps(code)}>{w.text}</span>
                      </Link>
                      {w.translation && (
                        <p className="truncate text-start text-sm text-muted-foreground">
                          <bdi dir="auto">{w.translation}</bdi>
                          <TranslationFallbackTag show={!!w.translationFallback} />
                        </p>
                      )}
                    </div>
                    {w.audio && (
                      <PlayerButton
                        player={audio}
                        playKey={`word-${w.id}`}
                        size="sm"
                        label={t('list.listenTo', { word: w.text })}
                        load={pronunciationLoader('word', w.id, w.audio)}
                      />
                    )}
                  </div>
                ))}
              </div>
              {vocabulary.length > VOCAB_PREVIEW_COUNT && (
                <Button variant="link" className="mt-3 px-0" onClick={() => setShowAllVocab((s) => !s)} aria-expanded={showAllVocab}>
                  {showAllVocab ? t('sentenceDetail.showLess') : t('sentenceDetail.viewAllVocab', { count: vocabulary.length })}
                </Button>
              )}
            </Card>
          )}

          {/* Examples from films and series */}
          {examples.length > 0 && (
            <Card className="min-w-0 p-6 lg:col-span-2">
              <h2 className="mb-4 text-lg font-semibold">{t('sentenceDetail.examples')}</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {examples.map((ex) => {
                  const card = (
                    <div className="h-full overflow-hidden rounded-xl border bg-background transition-colors hover:border-primary/40">
                      <div className="relative flex aspect-video items-center justify-center bg-cinema">
                        {ex.thumbnailUrl ? (
                          <img src={ex.thumbnailUrl} alt="" className="h-full w-full object-cover" />
                        ) : (
                          <Film className="h-8 w-8 text-white/40" aria-hidden />
                        )}
                        {ex.videoUrl && (
                          <span className="absolute inset-0 grid place-items-center" aria-hidden>
                            <span className="grid h-10 w-10 place-items-center rounded-full bg-cinema/70">
                              <Play className="h-5 w-5 fill-white text-white" />
                            </span>
                          </span>
                        )}
                        {ex.duration && (
                          <span dir="ltr" className="absolute bottom-2 end-2 rounded bg-cinema/80 px-1.5 py-0.5 text-xs text-white">
                            {ex.duration}
                          </span>
                        )}
                      </div>
                      <div className="p-3">
                        <p {...contentProps(code)} className="line-clamp-2 text-start text-sm font-medium">
                          {ex.subtitleLine}
                        </p>
                        <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                          <span dir="auto" className="truncate">
                            {ex.sourceTitle}
                          </span>
                          {ex.timestamp && (
                            <span dir="ltr" className="ms-2 shrink-0 tabular-nums">
                              {ex.timestamp}
                            </span>
                          )}
                        </div>
                        {ex.sourceType && (
                          <Badge variant="muted" dir="auto" className="mt-2">
                            {ex.sourceType}
                          </Badge>
                        )}
                      </div>
                    </div>
                  );
                  return ex.videoUrl ? (
                    <a key={ex.id} href={ex.videoUrl} target="_blank" rel="noopener noreferrer" className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      {card}
                    </a>
                  ) : (
                    <div key={ex.id}>{card}</div>
                  );
                })}
              </div>
            </Card>
          )}

      </div>

      {isAuthenticated && (
        <AddToReviewDialog
          open={deckOpen}
          onClose={() => setDeckOpen(false)}
          title={t('addModal.titleSentence')}
          itemText={sentence.target_text}
          itemLanguage={code}
          cardTypes={SENTENCE_CARD_TYPES}
          onSubmit={addToReview}
        />
      )}
    </div>
  );
};

function Row({ label, children }: { label: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium">{children}</dd>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="container py-6 sm:py-8" aria-busy>
      <Skeleton className="mb-6 h-5 w-48" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Skeleton className="h-64 rounded-2xl" />
          <Skeleton className="h-40 rounded-2xl" />
        </div>
        <div className="space-y-6">
          <Skeleton className="h-40 rounded-2xl" />
          <Skeleton className="h-48 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
