import { cn } from '@/lib/utils';

/** Play-button mark + wordmark. The wordmark stays Latin in both locales (it's the brand). */
export function Logo({ className, showWordmark = true }: { className?: string; showWordmark?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)} dir="ltr">
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="8" className="fill-primary" />
        <path d="M12.5 9.5v13l10.5-6.5z" fill="white" />
      </svg>
      {showWordmark && (
        <span className="text-lg font-bold tracking-tight">
          Langua<span className="text-primary">Cinema</span>
        </span>
      )}
    </span>
  );
}
