import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const TONES = {
  primary: 'bg-primary/10 text-primary',
  success: 'bg-success/10 text-success',
  reward: 'bg-reward/15 text-reward-ink',
  streak: 'bg-streak/10 text-streak',
  info: 'bg-info/10 text-info',
  muted: 'bg-muted text-muted-foreground',
} as const;

export type StatTone = keyof typeof TONES;

/** A number with its label. The same stat uses the same tone everywhere (streak = streak, XP = reward …). */
export function StatTile({
  icon,
  label,
  value,
  hint,
  tone = 'primary',
  className,
}: {
  icon: ReactNode;
  label: ReactNode;
  value: ReactNode;
  hint?: ReactNode;
  tone?: StatTone;
  className?: string;
}) {
  return (
    <div className={cn('flex items-center gap-3 rounded-2xl border bg-card p-4 shadow-soft', className)}>
      <span className={cn('grid h-11 w-11 shrink-0 place-items-center rounded-xl [&_svg]:h-5 [&_svg]:w-5', TONES[tone])} aria-hidden>
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-xl font-bold leading-tight tabular-nums">{value}</p>
        <p className="truncate text-sm text-muted-foreground">{label}</p>
        {hint && <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>}
      </div>
    </div>
  );
}

export const statToneClass = (tone: StatTone) => TONES[tone];
