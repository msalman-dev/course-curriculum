'use client';

import { forwardRef } from 'react';
import { useTranslations } from 'next-intl';
import { Loader2, Search, X } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { cn } from '@/lib/utils';

/** A search box: icon, a clear button once there is text, and a spinner while results load. */
export const SearchField = forwardRef<
  HTMLInputElement,
  { value: string; onChange: (value: string) => void; label: string; busy?: boolean; className?: string }
>(({ value, onChange, label, busy, className }, ref) => {
  const t = useTranslations('vocabulary.list');
  return (
    <div className={cn('relative', className)}>
      <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
      <Input
        ref={ref}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={label}
        aria-label={label}
        aria-busy={busy || undefined}
        dir={value ? 'auto' : undefined}
        enterKeyHint="search"
        autoComplete="off"
        className="h-11 pe-10 ps-10 [&::-webkit-search-cancel-button]:hidden"
      />
      <span className="absolute end-1.5 top-1/2 -translate-y-1/2">
        {busy ? (
          <Loader2 className="me-1.5 h-4 w-4 animate-spin text-muted-foreground" aria-hidden />
        ) : value ? (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label={t('clearSearch')}
            className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        ) : null}
      </span>
    </div>
  );
});
SearchField.displayName = 'SearchField';
