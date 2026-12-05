import type { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

/** The support address shown on the marketing pages (not translated). */
export const SUPPORT_EMAIL = 'support@languacinema.com';

/** The support address as an LTR inline link, safe inside Arabic sentences. */
export function EmailLink({ className }: { className?: string }) {
  return (
    <a href={`mailto:${SUPPORT_EMAIL}`} dir="ltr" className={cn('font-medium text-primary hover:underline', className)}>
      {SUPPORT_EMAIL}
    </a>
  );
}

/** Top banner shared by the marketing pages. */
export function PageHero({
  eyebrow,
  title,
  accent,
  body,
  children,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  body?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b bg-gradient-to-b from-primary/5 to-background">
      <div className="container py-16 text-center sm:py-20">
        {eyebrow && <p className="text-sm font-semibold text-primary">{eyebrow}</p>}
        <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          {title} {accent && <span className="text-primary">{accent}</span>}
        </h1>
        {body && <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">{body}</p>}
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, body, className }: { eyebrow?: string; title: string; body?: string; className?: string }) {
  return (
    <div className={cn('mx-auto max-w-2xl text-center', className)}>
      {eyebrow && <p className="mb-2 text-sm font-semibold text-primary">{eyebrow}</p>}
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      {body && <p className="mt-3 text-muted-foreground">{body}</p>}
    </div>
  );
}

/** Closing call-to-action band. `href` starting with "mailto:" renders a plain anchor. */
export function CtaBand({ title, body, href, button }: { title: string; body?: string; href: string; button: string }) {
  const cls = 'mt-8 inline-flex h-12 items-center rounded-xl bg-white px-6 font-semibold text-primary transition hover:bg-white/90 active:scale-[0.97]';
  return (
    <section className="container pb-20">
      <div className="rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
        <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
        {body && <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/85">{body}</p>}
        {href.startsWith('mailto:') ? (
          <a href={href} className={cls}>
            {button}
          </a>
        ) : (
          <Link href={href} className={cls}>
            {button}
          </Link>
        )}
      </div>
    </section>
  );
}
