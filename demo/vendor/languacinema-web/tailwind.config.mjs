/** @type {import('tailwindcss').Config} */
const token = (name) => `hsl(var(--${name}) / <alpha-value>)`;
const pair = (name) => ({ DEFAULT: token(name), foreground: token(`${name}-foreground`) });

export default {
  content: ['./src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    container: { center: true, padding: '1rem', screens: { '2xl': '1280px' } },
    extend: {
      fontFamily: {
        sans: ['var(--font-latin)', 'var(--font-arabic)', 'system-ui', 'sans-serif'],
      },
      colors: {
        border: token('border'),
        input: token('input'),
        ring: token('ring'),
        background: token('background'),
        foreground: token('foreground'),
        primary: pair('primary'),
        secondary: pair('secondary'),
        destructive: pair('destructive'),
        success: pair('success'),
        warning: { ...pair('warning'), ink: token('warning-ink') },
        info: pair('info'),
        reward: { ...pair('reward'), ink: token('reward-ink') },
        streak: pair('streak'),
        muted: pair('muted'),
        accent: pair('accent'),
        card: pair('card'),
        popover: pair('popover'),
        cinema: { DEFAULT: token('cinema'), foreground: token('cinema-foreground'), muted: token('cinema-muted') },
      },
      borderRadius: {
        '2xl': 'calc(var(--radius) + 8px)',
        xl: 'calc(var(--radius) + 4px)',
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        soft: '0 1px 2px hsl(var(--shadow-color) / 0.05), 0 4px 16px hsl(var(--shadow-color) / 0.06)',
        lift: '0 2px 4px hsl(var(--shadow-color) / 0.06), 0 12px 32px hsl(var(--shadow-color) / 0.12)',
        glow: '0 8px 28px hsl(var(--primary) / 0.35)',
      },
      transitionTimingFunction: {
        out: 'var(--ease-out)',
        spring: 'var(--ease-spring)',
      },
      keyframes: {
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(8px)' }, '100%': { opacity: '1', transform: 'none' } },
        'scale-in': { '0%': { opacity: '0', transform: 'scale(0.94)' }, '100%': { opacity: '1', transform: 'none' } },
        'slide-up': { '0%': { transform: 'translateY(100%)' }, '100%': { transform: 'none' } },
        // A correct answer: a small springy pop.
        pop: { '0%': { transform: 'scale(1)' }, '40%': { transform: 'scale(1.06)' }, '100%': { transform: 'scale(1)' } },
        // "Not yet": a gentle sideways nudge (not an error shake).
        nudge: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-5px)' },
          '40%': { transform: 'translateX(4px)' },
          '60%': { transform: 'translateX(-3px)' },
          '80%': { transform: 'translateX(2px)' },
        },
        'bounce-in': {
          '0%': { opacity: '0', transform: 'scale(0.6)' },
          '60%': { opacity: '1', transform: 'scale(1.08)' },
          '100%': { transform: 'scale(1)' },
        },
        'float-up': { '0%': { opacity: '0', transform: 'translateY(4px)' }, '20%': { opacity: '1' }, '100%': { opacity: '0', transform: 'translateY(-28px)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        'flame': { '0%, 100%': { transform: 'scale(1) rotate(-2deg)' }, '50%': { transform: 'scale(1.08) rotate(2deg)' } },
        'toast-in': { '0%': { opacity: '0', transform: 'translateY(-8px) scale(0.98)' }, '100%': { opacity: '1', transform: 'none' } },
      },
      animation: {
        'fade-in': 'fade-in 0.25s var(--ease-out) both',
        'fade-up': 'fade-up 0.45s var(--ease-out) both',
        'scale-in': 'scale-in 0.22s var(--ease-out) both',
        'slide-up': 'slide-up 0.3s var(--ease-out) both',
        pop: 'pop 0.35s var(--ease-spring)',
        nudge: 'nudge 0.4s ease-in-out',
        'bounce-in': 'bounce-in 0.5s var(--ease-spring) both',
        'float-up': 'float-up 1.1s var(--ease-out) forwards',
        shimmer: 'shimmer 2.2s linear infinite',
        flame: 'flame 1.6s ease-in-out infinite',
        'toast-in': 'toast-in 0.25s var(--ease-out) both',
      },
    },
  },
  plugins: [],
};
