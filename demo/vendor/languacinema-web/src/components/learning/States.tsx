'use client';

// Loading, empty, unavailable and error states for the learning UI. Server error codes get specific messages.
import React from 'react';
import { useTranslations } from 'next-intl';
import { AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { LearningApiError } from '@/lib/learning/api';

const KNOWN = ['not_found', 'lesson_incomplete', 'stage_incomplete', 'source_empty', 'instance_expired', 'instance_closed', 'attempts_exhausted', 'network', 'unauthorized'] as const;

export function errorKey(error: LearningApiError): (typeof KNOWN)[number] | 'generic' {
  if (error.status === 0) return 'network';
  if (error.status === 401) return 'unauthorized';
  if (error.status === 404 && !error.code) return 'not_found';
  const code = error.code as (typeof KNOWN)[number] | null;
  return code && (KNOWN as readonly string[]).includes(code) ? code : error.status === 404 ? 'not_found' : 'generic';
}

export const ErrorPanel: React.FC<{ error: LearningApiError; onRetry?: () => void }> = ({ error, onRetry }) => {
  const t = useTranslations('learn.errors');
  return (
    <div role="alert" className="flex items-start gap-3 rounded-2xl border border-destructive/20 bg-destructive/5 px-4 py-3" data-error={error.code ?? error.status}>
      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" aria-hidden />
      <div className="min-w-0 space-y-2">
        <p className="text-foreground">{t(errorKey(error))}</p>
        {onRetry && <Button variant="outline" size="sm" onClick={onRetry}>{t('retry')}</Button>}
      </div>
    </div>
  );
};
