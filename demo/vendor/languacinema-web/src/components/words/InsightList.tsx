'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Lightbulb } from 'lucide-react';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { InsightBody, INSIGHT_LEGACY_CLASS } from '@/components/study/InsightSections';
import { Badge } from '@/components/ui/Badge';
import type { Insight } from '@/types';

export const populatedInsights = (insights: readonly (string | Insight)[] | undefined): Insight[] =>
  (insights ?? []).filter((i): i is Insight => typeof i === 'object' && i !== null && '_id' in i);

/** Notes attached to a word or a sentence (grammar, usage, culture), in the learner's language when written in it. */
export function InsightList({ insights, headingLevel = 'h2' }: { insights: Insight[]; headingLevel?: 'h2' | 'h3' }) {
  const t = useTranslations('vocabulary.word');
  const { sourceLanguageId } = useLanguagePrefs();
  if (insights.length === 0) return null;
  const Heading = headingLevel;
  return (
    <section>
      <div className="mb-3 flex items-center gap-2">
        <Lightbulb className="h-5 w-5 text-reward-ink" aria-hidden />
        <Heading className="text-lg font-semibold">{t('insights')}</Heading>
        <Badge variant="reward">{insights.length}</Badge>
      </div>
      <div className="space-y-3">
        {insights.map((insight) => (
          <article key={insight._id} className="rounded-2xl border border-reward/25 bg-reward/5 p-4">
            {insight.title && (
              <h3 dir="auto" className="mb-2 font-semibold text-start">
                {insight.title}
              </h3>
            )}
            <InsightBody insight={insight} sourceLanguageId={sourceLanguageId} legacyClassName={`${INSIGHT_LEGACY_CLASS} text-foreground/80`} />
          </article>
        ))}
      </div>
    </section>
  );
}
