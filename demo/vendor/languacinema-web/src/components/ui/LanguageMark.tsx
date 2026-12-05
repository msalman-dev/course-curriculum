import type React from 'react';
import { cn } from '@/lib/utils';

// Languages are shown by their code, not a country flag: a flag names a country (English is
// not Britain, Arabic is not one country), and flag emoji don't render on Windows.
const HUES = [243, 158, 18, 204, 330, 42, 268, 190];

const hueFor = (code: string) => HUES[[...code].reduce((s, c) => s + c.charCodeAt(0), 0) % HUES.length];

export function LanguageMark({ code, className, size = 'default' }: { code?: string | null; className?: string; size?: 'sm' | 'default' | 'lg' }) {
  const c = (code ?? '').slice(0, 2).toUpperCase() || '··';
  const hue = hueFor(c);
  return (
    <span
      aria-hidden
      dir="ltr"
      className={cn(
        'inline-grid shrink-0 place-items-center rounded-md font-bold tracking-wide',
        size === 'sm' && 'h-5 w-6 text-[10px]',
        size === 'default' && 'h-6 w-7 text-[11px]',
        size === 'lg' && 'h-10 w-11 rounded-lg text-sm',
        'bg-[hsl(var(--lm-h)_80%_50%/0.14)] text-[hsl(var(--lm-h)_70%_40%)] dark:text-[hsl(var(--lm-h)_85%_74%)]',
        className
      )}
      style={{ '--lm-h': hue } as React.CSSProperties}
    >
      {c}
    </span>
  );
}
