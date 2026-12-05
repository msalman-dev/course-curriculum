import { cva } from 'class-variance-authority';

/**
 * The one button style. Links that look like buttons use `buttonVariants()` on the link:
 *   <Link href="/x" className={buttonVariants({ size: 'lg' })}>…</Link>
 */
export const buttonVariants = cva(
  'inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-semibold transition-[background-color,color,box-shadow,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground shadow-sm shadow-primary/25 hover:bg-primary/90',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/70',
        outline: 'border border-input bg-card text-foreground hover:bg-accent hover:text-accent-foreground',
        ghost: 'text-foreground hover:bg-accent hover:text-accent-foreground',
        soft: 'bg-primary/10 text-primary hover:bg-primary/15',
        success: 'bg-success text-success-foreground shadow-sm shadow-success/25 hover:bg-success/90',
        reward: 'bg-reward text-reward-foreground shadow-sm shadow-reward/30 hover:bg-reward/90',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        /** On dark cinema surfaces. */
        inverse: 'bg-white/10 text-white ring-1 ring-inset ring-white/20 hover:bg-white/15',
        link: 'text-primary underline-offset-4 hover:underline active:scale-100',
      },
      size: {
        sm: 'h-9 rounded-lg px-3 text-sm',
        default: 'h-10 rounded-lg px-4 text-sm',
        lg: 'h-12 rounded-xl px-6 text-base',
        /** The single call to action at the bottom of a learning screen. */
        xl: 'h-14 w-full rounded-2xl px-6 text-lg',
        icon: 'h-10 w-10 rounded-lg',
        'icon-sm': 'h-8 w-8 rounded-md',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  }
);
