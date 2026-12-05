import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** What a list shows when it has nothing: what this is, why it's empty, and the one thing to do next. */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
  compact,
}: {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center rounded-2xl border border-dashed bg-card/50 text-center',
        compact ? 'px-6 py-8' : 'px-6 py-14',
        className
      )}
    >
      {icon && (
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary [&_svg]:h-7 [&_svg]:w-7" aria-hidden>
          {icon}
        </span>
      )}
      <h2 className={cn('font-semibold', icon && 'mt-4', compact ? 'text-base' : 'text-lg')}>{title}</h2>
      {description && <p className="mt-1.5 max-w-md text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
