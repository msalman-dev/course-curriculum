'use client';

import React from 'react';
import { useTranslations } from 'next-intl';

/**
 * What a contributor agrees to before sending a recording, and the checkbox that accepts this
 * version of the terms. The wording is a placeholder until the terms pass legal review.
 */
export function ContributorTerms({ version, accepted, onAccepted }: { version: string; accepted: boolean; onAccepted: (accepted: boolean) => void }) {
  const t = useTranslations('vocabulary.contribute.terms');
  return (
    <div className="space-y-3">
      <ul className="list-disc space-y-1.5 ps-5 text-sm text-muted-foreground">
        <li>{t('reviewed')}</li>
        <li>{t('published')}</li>
        <li>{t('withdraw')}</li>
        <li>{t('adult')}</li>
      </ul>
      <label className="flex items-start gap-3 rounded-xl border p-3 text-sm">
        <input type="checkbox" checked={accepted} onChange={(e) => onAccepted(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-primary" />
        <span>{t('accept', { version })}</span>
      </label>
    </div>
  );
}
