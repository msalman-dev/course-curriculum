'use client';

import { useFormatter, useTranslations } from 'next-intl';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

/** A compact page list: 1 … 4 5 6 … 35. */
export const pageNumbers = (current: number, total: number): (number | '…')[] => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | '…')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push('…');
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push('…');
  pages.push(total);
  return pages;
};

const btn =
  'inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-sm font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40';

export function Pagination({ page, totalPages, onChange, className }: { page: number; totalPages: number; onChange: (page: number) => void; className?: string }) {
  const t = useTranslations('vocabulary.pagination');
  const format = useFormatter();
  if (totalPages <= 1) return null;
  return (
    <nav aria-label={t('label')} className={cn('flex items-center gap-1', className)}>
      <button type="button" className={cn(btn, 'hover:bg-accent')} disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label={t('previous')}>
        <ChevronLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
      </button>
      {/* Phones get "3 / 12"; wider screens the page list. */}
      <span className="px-2 text-sm text-muted-foreground tabular-nums sm:hidden">
        {t('pageOf', { current: page, total: totalPages })}
      </span>
      <span className="hidden items-center gap-1 sm:flex">
        {pageNumbers(page, totalPages).map((p, i) =>
          p === '…' ? (
            <span key={`gap-${i}`} className="px-1 text-muted-foreground" aria-hidden>
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onChange(p)}
              aria-current={p === page ? 'page' : undefined}
              aria-label={t('page', { page: p })}
              className={cn(btn, p === page ? 'bg-primary text-primary-foreground' : 'hover:bg-accent')}
            >
              {format.number(p)}
            </button>
          )
        )}
      </span>
      <button type="button" className={cn(btn, 'hover:bg-accent')} disabled={page >= totalPages} onClick={() => onChange(page + 1)} aria-label={t('next')}>
        <ChevronRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
      </button>
    </nav>
  );
}
