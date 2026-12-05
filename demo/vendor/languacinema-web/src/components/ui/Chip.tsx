'use client';

import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** A filter chip that toggles (aria-pressed). */
export function Chip({
  selected,
  className,
  children,
  icon,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean; icon?: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        'inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 [&_svg]:h-4 [&_svg]:w-4',
        selected
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-card text-foreground hover:border-primary/40 hover:bg-accent',
        className
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}

/** A keyboard key hint, shown only where there is a keyboard (hidden on touch-only screens). */
export function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        'hidden min-w-[1.5rem] items-center justify-center rounded-md border border-b-2 bg-muted px-1.5 font-sans text-[11px] font-semibold text-muted-foreground sm:inline-flex',
        className
      )}
    >
      {children}
    </kbd>
  );
}
