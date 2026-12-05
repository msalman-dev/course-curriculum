import { useTranslations } from 'next-intl';
import { AlertTriangle, Lightbulb, Newspaper, Sparkles } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { PageHero, SectionHeading } from '@/components/marketing/Sections';

const TOPICS = [
  { key: 'tips', icon: Lightbulb },
  { key: 'mistakes', icon: AlertTriangle },
  { key: 'updates', icon: Sparkles },
] as const;

export function Blog() {
  const t = useTranslations('marketing');

  return (
    <div>
      <PageHero
        eyebrow={t('blog.hero.eyebrow')}
        title={t('blog.hero.title')}
        accent={t('blog.hero.accent')}
        body={t('blog.hero.body')}
      />

      {/* No posts yet: an honest empty state */}
      <section className="container py-16 sm:py-20">
        <div className="mx-auto max-w-xl rounded-2xl border border-dashed bg-card p-8 text-center sm:p-10">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Newspaper className="h-7 w-7" />
          </span>
          <h2 className="mt-5 text-2xl font-bold">{t('blog.empty.title')}</h2>
          <p className="mt-3 text-muted-foreground">{t('blog.empty.body')}</p>
          <Link
            href="/signup"
            className="mt-6 inline-flex h-11 items-center justify-center rounded-md bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary/90"
          >
            {t('common.startFree')}
          </Link>
        </div>
      </section>

      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="container">
          <SectionHeading title={t('blog.topics.title')} />
          <ul className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-3">
            {TOPICS.map(({ key, icon: Icon }) => (
              <li key={key} className="rounded-xl border bg-card p-6 shadow-soft">
                <Icon className="h-6 w-6 text-primary" />
                <h3 className="mt-3 font-semibold">{t(`blog.topics.items.${key}.title`)}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t(`blog.topics.items.${key}.body`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
