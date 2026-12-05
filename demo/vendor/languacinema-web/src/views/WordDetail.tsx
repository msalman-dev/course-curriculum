'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useFormatter, useTranslations } from 'next-intl';
import { ChevronRight, Film, Languages, Loader2, MessageSquareText, Send, UserPlus } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { useParams } from '@/lib/router';
import { api } from '@/lib/api';
import { contentProps } from '@/lib/languages';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { useToast } from '@/contexts/ToastContext';
import { Badge } from '@/components/ui/Badge';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { Tabs, type TabItem } from '@/components/ui/Tabs';
import { FlagTranslationButton } from '@/components/common/FlagTranslationButton';
import { TranslationReveal } from '@/components/common/TranslationReveal';
import { ConjugationTables, getDisplayableConjugations } from '@/components/words/ConjugationTables';
import { InsightList, populatedInsights } from '@/components/words/InsightList';
import { SubmitSentenceTab } from '@/components/words/SubmitSentenceTab';
import { WordCuesTab } from '@/components/words/WordCuesTab';
import { WordSentencesTab } from '@/components/words/WordSentencesTab';
import { WordStudyCard } from '@/components/words/WordStudyCard';
import { useLanguageCode } from '@/components/words/hooks';
import { useLearningAudio } from '@/components/words/useLearningAudio';
import { MediaStrip } from '@/components/pronunciation/MediaStrip';
import { PronunciationControls } from '@/components/pronunciation/PronunciationControls';
import type { Cue, Sentence, Word } from '@/types';

type Tab = 'sentences' | 'submit' | 'cues' | 'conjugations';
type WordTranslation = {
  _id: string;
  text: string;
  target_language_id: string | { _id: string; name: string; abbreviation: string };
  /** An equivalent word chosen for the learner's language (no gloss there): reported as that link. */
  link?: boolean;
};

/**
 * Every language's gloss, plus the server's choice where it's an equivalent word (translationChoice.ts
 * §8: a language without a gloss shows its equivalent), so the page shows what the rest of the app shows.
 */
function withChosenEquivalent(rows: WordTranslation[], chosen: Word['translation']): WordTranslation[] {
  if (chosen?.source !== 'equivalent' || !chosen.link_id) return rows;
  const languageOf = (r: WordTranslation) => (typeof r.target_language_id === 'string' ? r.target_language_id : r.target_language_id._id);
  if (rows.some((r) => languageOf(r) === chosen.target_language_id)) return rows;
  return [...rows, { _id: chosen.link_id, text: chosen.display, target_language_id: chosen.target_language_id, link: true }];
}

type Populated = { name?: string; abbreviation?: string };
const nameOf = (v: unknown): string | null => (v && typeof v === 'object' ? (v as Populated).abbreviation || (v as Populated).name || null : null);

/** One word: listen (default, slow, every pronunciation), pictures, translations, notes, example sentences and clips, conjugations, review. */
export const WordDetail: React.FC = () => {
  const t = useTranslations('vocabulary');
  const format = useFormatter();
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated } = useAuth();
  const { languages, sourceLanguageId } = useLanguagePrefs();
  const { error } = useToast();

  const [word, setWord] = useState<Word | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [translations, setTranslations] = useState<WordTranslation[] | null>(null);
  const [tab, setTab] = useState<Tab>('sentences');
  const code = useLanguageCode(word?.target_language_id);
  const audio = useLearningAudio((reason) => error(reason === 'unavailable' ? t('toast.audioFailed') : t('toast.playFailed')));

  useEffect(() => {
    if (!id) return;
    let live = true;
    setIsLoading(true);
    setTranslations(null);
    setTab('sentences');
    (async () => {
      let chosen: Word['translation'] = null;
      try {
        const r = await api.getWordById(id, sourceLanguageId ? { source_language_id: sourceLanguageId } : undefined);
        if (!live) return;
        setWord(r.success && r.data ? r.data : null);
        chosen = r.success && r.data ? (r.data.translation ?? null) : null;
      } catch {
        if (live) setWord(null);
      } finally {
        if (live) setIsLoading(false);
      }
      // Every language's translation: TranslationReveal picks the default and lets the visitor switch.
      try {
        const tr = await api.getWordTranslations(id);
        if (!live) return;
        setTranslations(withChosenEquivalent(tr.success && tr.data ? tr.data : [], chosen));
      } catch {
        if (live) setTranslations([]);
      }
    })();
    return () => {
      live = false;
    };
  }, [id, isAuthenticated, sourceLanguageId]);

  const sentences = useMemo(() => (word?.sentences ?? []).filter((s): s is Sentence => typeof s === 'object' && s !== null), [word]);
  const cues = useMemo(() => (word?.cues ?? []).filter((c): c is Cue => typeof c === 'object' && c !== null), [word]);
  const hasConjugations = !!word && getDisplayableConjugations(word).length > 0;
  const insights = populatedInsights(word?.insights);
  const targetLanguage = word ? languages.find((l) => l._id === String(word.target_language_id)) ?? null : null;
  const sourceLanguage = languages.find((l) => l._id === sourceLanguageId) ?? null;

  if (isLoading) return <WordSkeleton />;

  if (!word) {
    return (
      <div className="container py-8 sm:py-10">
        <EmptyState
          icon={<Languages />}
          title={t('word.notFound')}
          action={
            <Link href="/vocabulary" className={buttonVariants({ variant: 'outline' })}>
              {t('word.backToVocabulary')}
            </Link>
          }
        />
      </div>
    );
  }

  const typeName = nameOf(word.word_type_id);
  const levelName = nameOf(word.level_id);

  const tabs: TabItem<Tab>[] = [
    { value: 'sentences', label: t('word.tabs.sentences'), icon: <MessageSquareText className="h-4 w-4" aria-hidden />, count: sentences.length },
    { value: 'cues', label: t('word.tabs.cues'), icon: <Film className="h-4 w-4" aria-hidden />, count: cues.length },
    ...(hasConjugations ? [{ value: 'conjugations' as const, label: t('word.tabs.conjugations'), icon: <Languages className="h-4 w-4" aria-hidden /> }] : []),
    ...(isAuthenticated ? [{ value: 'submit' as const, label: t('word.tabs.submit'), icon: <Send className="h-4 w-4" aria-hidden /> }] : []),
  ];
  const activeTab = tabs.some((x) => x.value === tab) ? tab : 'sentences';

  return (
    <div className="container py-6 sm:py-8">
      <nav aria-label={t('sentenceDetail.breadcrumb')} className="mb-6 flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/vocabulary" className="shrink-0 hover:text-primary">
          {t('meta.vocabularyTitle')}
        </Link>
        <ChevronRight className="h-4 w-4 shrink-0 rtl:-scale-x-100" aria-hidden />
        <span {...contentProps(code)} className="truncate font-medium text-foreground" aria-current="page">
          {word.target_text}
        </span>
      </nav>

      {/* One grid so that, on phones, the learner's progress and actions come right after the word. */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
          {/* The word */}
          <Card className="min-w-0 p-6 text-center md:p-8 lg:col-span-2">
            {/* The headword is the hero: no avatar, no placeholder. */}
            <h1 {...contentProps(code)} className="break-words text-4xl font-bold tracking-tight sm:text-5xl">
              {word.target_text}
            </h1>

            <PronunciationControls
              kind="word"
              id={word._id}
              text={word.target_text}
              languageCode={code}
              audio={word.audio}
              player={audio}
              className="mt-4"
            />

            {(word.gender || word.plural) && (
              <p className="mt-2 text-muted-foreground">
                {word.gender && (
                  <>
                    {t('word.genderLabel')} <span {...contentProps(code)}>{word.gender}</span>
                  </>
                )}
                {word.gender && word.plural && <span aria-hidden> · </span>}
                {word.plural && (
                  <>
                    {t('list.pluralLabel')} <span {...contentProps(code)}>{word.plural}</span>
                  </>
                )}
              </p>
            )}

            {(typeName || levelName) && (
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {typeName && <Badge variant="muted">{typeName}</Badge>}
                {levelName && (
                  <Badge variant="outline" dir="ltr">
                    {levelName}
                  </Badge>
                )}
              </div>
            )}

            {/* Translations: revealed on demand, the word stays first. */}
            <div className="mt-6 flex justify-center">
              {translations === null ? (
                <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" aria-label={t('word.loadingTranslations')} />
              ) : (
                <TranslationReveal
                  translations={translations}
                  align="center"
                  defaultOpen={isAuthenticated}
                  renderItemActions={
                    isAuthenticated && id
                      ? (tr) => {
                          const row = tr as WordTranslation;
                          return (
                            <FlagTranslationButton
                              target={row.link ? { kind: 'word_link', id: String(row._id), entry_id: id } : { kind: 'word_gloss', id, entry_id: String(row._id) }}
                            />
                          );
                        }
                      : undefined
                  }
                />
              )}
            </div>

            {/* Pictures and clips illustrate the meaning, so they come after it (only when there are some). */}
            <MediaStrip media={word.images ?? []} title={word.target_text} languageCode={code} className="mx-auto mt-6 w-fit max-w-full" />
          </Card>

        <aside className="space-y-6 lg:col-start-3 lg:row-span-3 lg:row-start-1">
          {isAuthenticated ? (
            <WordStudyCard word={word} languageCode={code} />
          ) : (
            <Card className="p-6 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                <UserPlus className="h-6 w-6" aria-hidden />
              </span>
              <h2 className="mt-3 text-lg font-semibold">{t('word.guestTitle')}</h2>
              <p className="mb-4 mt-1 text-sm text-muted-foreground">{t('word.guestBody')}</p>
              <Link href="/signup" className={buttonVariants({ className: 'w-full' })}>
                {t('sentenceDetail.signUp')}
              </Link>
            </Card>
          )}

          <Card className="p-6">
            <h2 className="mb-4 text-lg font-semibold">{t('word.about')}</h2>
            <dl className="space-y-3 text-sm">
              <AboutRow label={t('list.colType')}>{typeName || t('sentenceDetail.none')}</AboutRow>
              <AboutRow label={t('list.colLevel')}>{levelName ? <span dir="ltr">{levelName}</span> : t('sentenceDetail.none')}</AboutRow>
              <AboutRow label={t('word.tabs.sentences')}>{format.number(sentences.length)}</AboutRow>
              <AboutRow label={t('word.tabs.cues')}>{format.number(cues.length)}</AboutRow>
              {translations && <AboutRow label={t('word.translationCount')}>{format.number(translations.length)}</AboutRow>}
            </dl>
          </Card>
        </aside>

          {insights.length > 0 && (
            <div className="min-w-0 lg:col-span-2">
              <InsightList insights={insights} />
            </div>
          )}

          <Card className="min-w-0 overflow-hidden lg:col-span-2">
            <Tabs value={activeTab} onChange={setTab} items={tabs} label={t('word.tabsLabel')} className="px-3 sm:px-4" />
            <div className="p-3 sm:p-5">
              {activeTab === 'sentences' && <WordSentencesTab sentences={sentences} languageCode={code} />}
              {activeTab === 'cues' && <WordCuesTab cues={cues} languageCode={code} />}
              {activeTab === 'conjugations' && <ConjugationTables word={word} languageAbbreviation={code} />}
              {activeTab === 'submit' && isAuthenticated && <SubmitSentenceTab word={word} targetLanguage={targetLanguage} sourceLanguage={sourceLanguage} />}
            </div>
          </Card>

      </div>
    </div>
  );
};

function AboutRow({ label, children }: { label: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium">{children}</dd>
    </div>
  );
}

function WordSkeleton() {
  return (
    <div className="container py-6 sm:py-8" aria-busy>
      <Skeleton className="mb-6 h-5 w-40" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Skeleton className="h-80 rounded-2xl" />
          <Skeleton className="h-48 rounded-2xl" />
        </div>
        <div className="space-y-6">
          <Skeleton className="h-56 rounded-2xl" />
          <Skeleton className="h-40 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
