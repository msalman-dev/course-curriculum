'use client';

import React, { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { BookOpen, Headphones, Repeat, Rocket, Search, UserCog, X } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { isFeatureEnabled } from '@/lib/features';
import { EmailLink, PageHero, SUPPORT_EMAIL } from '@/components/marketing/Sections';

type Question = 'signup' | 'level' | 'free' | 'course' | 'movies' | 'speaking' | 'decks' | 'games' | 'password' | 'devices' | 'interface';

const TOPICS: { key: 'start' | 'learning' | 'review' | 'account'; icon: typeof BookOpen; questions: Question[] }[] = [
  { key: 'start', icon: Rocket, questions: ['signup', 'level', 'free'] },
  { key: 'learning', icon: BookOpen, questions: ['course', 'movies', 'speaking'] },
  { key: 'review', icon: Repeat, questions: ['decks', 'games'] },
  { key: 'account', icon: UserCog, questions: ['password', 'devices', 'interface'] },
];

export const Help: React.FC = () => {
  const t = useTranslations('marketing');
  const [searchQuery, setSearchQuery] = useState('');
  const contactEnabled = isFeatureEnabled('contact');

  // Search filters the questions (and their answers) of every topic.
  const topics = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase();
    return TOPICS.map((topic) => ({
      ...topic,
      questions: topic.questions.filter(
        (k) => !q || `${t(`help.faq.${k}.q`)} ${t(`help.faq.${k}.a`)}`.toLocaleLowerCase().includes(q)
      ),
    })).filter((topic) => topic.questions.length > 0);
  }, [searchQuery, t]);

  return (
    <div>
      <PageHero eyebrow={t('help.hero.eyebrow')} title={t('help.hero.title')} accent={t('help.hero.accent')}>
        <div className="relative mx-auto mt-8 max-w-xl">
          <Search className="absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label={t('help.hero.searchLabel')}
            placeholder={t('help.hero.searchPlaceholder')}
            className="w-full rounded-xl border bg-background py-4 pe-4 ps-12 text-lg shadow-soft focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </PageHero>

      <section className="container max-w-5xl py-16 sm:py-20">
        {topics.length === 0 ? (
          <div className="mx-auto max-w-md rounded-2xl border border-dashed bg-card p-8 text-center">
            <p className="text-muted-foreground">{t('help.noResults', { query: searchQuery.trim() })}</p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-4 inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent"
            >
              <X className="h-4 w-4" />
              {t('help.clear')}
            </button>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            {topics.map(({ key, icon: Icon, questions }) => (
              <div key={key}>
                <h2 className="flex items-center gap-3 text-lg font-semibold">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  {t(`help.topics.${key}`)}
                </h2>
                <div className="mt-4 divide-y rounded-xl border bg-card shadow-soft">
                  {questions.map((k) => (
                    <details key={k} className="group p-4" open={!!searchQuery.trim()}>
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                        {t(`help.faq.${k}.q`)}
                        <span className="text-xl text-muted-foreground transition group-open:rotate-45">+</span>
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t(`help.faq.${k}.a`)}</p>
                      {k === 'password' && <EmailLink className="mt-2 inline-block text-sm" />}
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="container pb-20 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Headphones className="h-7 w-7" />
        </span>
        <h2 className="mt-5 text-2xl font-bold">{t('help.support.title')}</h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">{t('help.support.body')}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="inline-flex h-11 items-center rounded-md bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary/90"
          >
            {t('common.emailUs')}
          </a>
          {contactEnabled && (
            <Link href="/contact" className="inline-flex h-11 items-center rounded-md border px-6 font-semibold hover:bg-accent">
              {t('common.contactUs')}
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};
