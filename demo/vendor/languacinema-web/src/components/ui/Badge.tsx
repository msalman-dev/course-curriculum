import type { HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const badgeVariants = cva('inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold [&_svg]:h-3 [&_svg]:w-3', {
  variants: {
    variant: {
      default: 'bg-primary/10 text-primary',
      secondary: 'bg-secondary text-secondary-foreground',
      success: 'bg-success/10 text-success',
      warning: 'bg-warning/15 text-warning-ink',
      destructive: 'bg-destructive/10 text-destructive',
      info: 'bg-info/10 text-info',
      reward: 'bg-reward/15 text-reward-ink',
      streak: 'bg-streak/10 text-streak',
      outline: 'border text-foreground',
      muted: 'bg-muted text-muted-foreground',
      dark: 'bg-white/10 text-white ring-1 ring-inset ring-white/20',
    },
  },
  defaultVariants: { variant: 'default' },
});

export function Badge({
  className,
  variant,
  ...props
}: HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
