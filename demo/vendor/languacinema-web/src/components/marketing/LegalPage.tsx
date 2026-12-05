import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { FileWarning } from 'lucide-react';

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
  items?: string[];
}

/** Layout for the Privacy and Terms drafts: title, draft notice, contents and numbered sections. */
export function LegalPage({ title, updated, sections }: { title: string; updated: Date; sections: LegalSection[] }) {
  const t = useTranslations('marketing.legal');

  return (
    <div className="container max-w-3xl py-12 sm:py-16">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {t('updated', { date: updated })}
      </p>

      <div role="note" className="mt-6 flex gap-3 rounded-xl border border-warning/40 bg-warning/15 p-4">
        <FileWarning className="mt-0.5 h-5 w-5 shrink-0 text-warning-foreground" />
        <div className="text-sm">
          <p className="font-semibold">{t('draftTitle')}</p>
          <p className="mt-1 text-foreground/80">{t('draftBody')}</p>
        </div>
      </div>

      <nav aria-label={t('contents')} className="mt-8 rounded-xl border bg-card p-5 shadow-soft">
        <p className="text-sm font-semibold">{t('contents')}</p>
        <ol className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="text-muted-foreground hover:text-primary">
                {i + 1}. {s.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-10 space-y-10">
        {sections.map((s, i) => (
          <section key={s.id} id={s.id} className="scroll-mt-24">
            <h2 className="text-xl font-semibold">
              {i + 1}. {s.title}
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
            {s.items && (
              <ul className="mt-3 list-disc space-y-2 ps-6 leading-relaxed text-muted-foreground">
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
