import { cn } from '@/lib/utils';

const TONES = {
  primary: 'bg-primary',
  success: 'bg-success',
  reward: 'bg-reward',
  streak: 'bg-streak',
  warning: 'bg-warning',
} as const;

export type ProgressTone = keyof typeof TONES;

/** A horizontal progress bar. `value` is 0–100. */
export function ProgressBar({
  value,
  label,
  tone = 'primary',
  size = 'default',
  className,
}: {
  value: number;
  label: string;
  tone?: ProgressTone;
  size?: 'sm' | 'default' | 'lg';
  className?: string;
}) {
  const v = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={v}
      className={cn('overflow-hidden rounded-full bg-muted', size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-3' : 'h-2', className)}
    >
      <div
        className={cn('h-full rounded-full transition-[width] duration-500 ease-out', TONES[tone])}
        style={{ width: `${v}%` }}
      />
    </div>
  );
}

const STROKES = {
  primary: 'stroke-primary',
  success: 'stroke-success',
  reward: 'stroke-reward',
  streak: 'stroke-streak',
  warning: 'stroke-warning',
} as const;

/** A circular progress ring with optional content in the middle. `value` is 0–100. */
export function ProgressRing({
  value,
  label,
  size = 96,
  stroke = 9,
  tone = 'primary',
  className,
  children,
}: {
  value: number;
  label: string;
  size?: number;
  stroke?: number;
  tone?: ProgressTone;
  className?: string;
  children?: React.ReactNode;
}) {
  const v = Math.max(0, Math.min(100, Math.round(value)));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={v}
      className={cn('relative inline-grid shrink-0 place-items-center', className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-muted" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v / 100)}
          className={cn('transition-[stroke-dashoffset] duration-700 ease-out', STROKES[tone])}
        />
      </svg>
      {children && <div className="absolute inset-0 grid place-items-center text-center">{children}</div>}
    </div>
  );
}
