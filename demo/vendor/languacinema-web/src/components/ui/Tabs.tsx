'use client';

import { useId, useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface TabItem<T extends string> {
  value: T;
  label: ReactNode;
  icon?: ReactNode;
  /** Small count shown after the label. */
  count?: number;
}

/**
 * Underlined tabs (role="tablist") with arrow-key navigation. Render the panel yourself with
 * `tabPanelProps(value)` so it is labelled by its tab.
 */
export function Tabs<T extends string>({
  value,
  onChange,
  items,
  label,
  className,
}: {
  value: T;
  onChange: (value: T) => void;
  items: TabItem<T>[];
  label: string;
  className?: string;
}) {
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const focusAt = (i: number) => {
    const n = (i + items.length) % items.length;
    const item = items[n];
    if (!item) return;
    onChange(item.value);
    refs.current[n]?.focus();
  };
  return (
    <div role="tablist" aria-label={label} className={cn('scrollbar-none flex gap-1 overflow-x-auto border-b', className)}>
      {items.map((item, i) => {
        const selected = item.value === value;
        return (
          <button
            key={item.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            id={`${base}-tab-${item.value}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={`${base}-panel-${item.value}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(item.value)}
            onKeyDown={(e) => {
              const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
              if (e.key === 'ArrowRight') focusAt(i + (rtl ? -1 : 1));
              else if (e.key === 'ArrowLeft') focusAt(i + (rtl ? 1 : -1));
              else if (e.key === 'Home') focusAt(0);
              else if (e.key === 'End') focusAt(items.length - 1);
              else return;
              e.preventDefault();
            }}
            className={cn(
              'relative -mb-px inline-flex shrink-0 items-center gap-2 border-b-2 px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
              selected ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
            )}
          >
            {item.icon}
            {item.label}
            {item.count != null && (
              <span className={cn('rounded-full px-1.5 text-xs tabular-nums', selected ? 'bg-primary/10 text-primary' : 'bg-muted')}>{item.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
