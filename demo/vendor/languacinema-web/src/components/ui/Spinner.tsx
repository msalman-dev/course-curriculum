'use client';

import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

export function Spinner({ className, label }: { className?: string; label?: string }) {
  const t = useTranslations('common');
  return (
    <span role="status" className={cn('inline-flex items-center gap-3 text-sm text-muted-foreground', className)}>
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" aria-hidden />
      <span className={label ? undefined : 'sr-only'}>{label ?? t('loading')}</span>
    </span>
  );
}

/** Centered spinner for a page or panel that is loading. */
export function PageSpinner({ label }: { label?: string }) {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <Spinner label={label} />
    </div>
  );
}
