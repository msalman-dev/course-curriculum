'use client';

// Learning settings (/learn/settings): daily limits, promotion of lesson items into review, and the time zone
// that defines the learner's study day.
import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/Button';
import { Field, Input } from '@/components/ui/Input';
import { PageHeader } from '@/components/ui/PageHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { Switch } from '@/components/ui/Switch';
import { ErrorPanel } from '@/components/learning/States';
import { asLearningError, learningApi, type LearningApiError } from '@/lib/learning/api';
import type { LearningSettings } from '@/lib/learning/types';
import { learnKeys, useLearnSettings } from './useLearnData';

export function LearnSettingsView() {
  const t = useTranslations('learn.settings');
  const q = useLearnSettings();
  if (q.isLoading) return <div className="container py-8"><Skeleton className="h-64 rounded-2xl" /></div>;
  if (q.error || !q.data) return <div className="container py-8"><ErrorPanel error={asLearningError(q.error)} onRetry={() => void q.refetch()} /></div>;
  return <SettingsForm initial={q.data} title={t('title')} />;
}

function SettingsForm({ initial, title }: { initial: LearningSettings; title: string }) {
  const t = useTranslations('learn.settings');
  const queryClient = useQueryClient();
  const [s, setS] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<LearningApiError | null>(null);
  const num = (v: string, max: number) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));
  const save = async () => {
    setSaving(true);
    setError(null);
    setSaved(false);
    try {
      const next = await learningApi.updateSettings(s);
      queryClient.setQueryData(learnKeys.settings, next);
      setS(next);
      setSaved(true);
    } catch (err) {
      setError(asLearningError(err));
    } finally {
      setSaving(false);
    }
  };
  return (
    <div className="container max-w-xl py-8 sm:py-10">
      <PageHeader title={title} description={t('subtitle')} />
      <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); void save(); }}>
        <Field label={t('newPerDay')} hint={t('newPerDayHint')}>
          {(p) => <Input {...p} type="number" min={0} max={1000} value={s.new_per_day} onChange={(e) => setS({ ...s, new_per_day: num(e.target.value, 1000) })} />}
        </Field>
        <Field label={t('reviewsPerDay')} hint={t('reviewsPerDayHint')}>
          {(p) => <Input {...p} type="number" min={0} max={10000} value={s.reviews_per_day} onChange={(e) => setS({ ...s, reviews_per_day: num(e.target.value, 10000) })} />}
        </Field>
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-border p-4">
          <span>
            <span className="block font-medium text-foreground">{t('autoPromotion')}</span>
            <span className="text-sm text-muted-foreground">{t('autoPromotionHint')}</span>
          </span>
          <Switch checked={s.auto_promotion} onCheckedChange={(v: boolean) => setS({ ...s, auto_promotion: v })} aria-label={t('autoPromotion')} />
        </div>
        <Field label={t('promotionPerLesson')} hint={t('promotionPerLessonHint')}>
          {(p) => <Input {...p} type="number" min={0} max={100} value={s.promotion_per_lesson} onChange={(e) => setS({ ...s, promotion_per_lesson: num(e.target.value, 100) })} />}
        </Field>
        <Field label={t('timezone')} hint={t('timezoneHint')}>
          {(p) => <Input {...p} value={s.timezone} onChange={(e) => setS({ ...s, timezone: e.target.value })} dir="ltr" />}
        </Field>
        {error && <ErrorPanel error={error} />}
        {saved && <p role="status" className="text-sm text-success">{t('saved')}</p>}
        <Button type="submit" size="lg" loading={saving}>{t('save')}</Button>
      </form>
    </div>
  );
}
