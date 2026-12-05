import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * The top of every app page: optional icon and eyebrow, the h1, a short description and
 * actions on the end side. Pages put it first inside `<div className="container py-8 sm:py-10">`.
 */
export function PageHeader({
  title,
  description,
  eyebrow,
  icon,
  actions,
  className,
  children,
}: {
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  icon?: ReactNode;
  actions?: ReactNode;
  className?: string;
  /** Extra content under the description (filters, tabs). */
  children?: ReactNode;
}) {
  return (
    <header className={cn('mb-8', className)}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          {icon && (
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary [&_svg]:h-6 [&_svg]:w-6" aria-hidden>
              {icon}
            </span>
          )}
          <div className="min-w-0">
            {eyebrow && <p className="text-sm font-semibold text-primary">{eyebrow}</p>}
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
            {description && <p className="mt-1.5 max-w-2xl text-muted-foreground">{description}</p>}
          </div>
        </div>
        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
      </div>
      {children && <div className="mt-6">{children}</div>}
    </header>
  );
}

/** A titled block inside a page. */
export function Section({
  title,
  description,
  action,
  className,
  children,
}: {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={cn('mt-10 first:mt-0', className)}>
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
          {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
