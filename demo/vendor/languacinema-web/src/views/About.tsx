import { useTranslations } from 'next-intl';
import { BookOpen, CheckCircle2, Clapperboard, Languages, ListOrdered } from 'lucide-react';
import { isFeatureEnabled } from '@/lib/features';
import { CtaBand, PageHero, SectionHeading, SUPPORT_EMAIL } from '@/components/marketing/Sections';

const VALUES = [
  { key: 'real', icon: Clapperboard },
  { key: 'clear', icon: ListOrdered },
  { key: 'yourLanguage', icon: Languages },
  { key: 'honest', icon: CheckCircle2 },
] as const;

export function About() {
  const t = useTranslations('marketing');
  const contactEnabled = isFeatureEnabled('contact');

  return (
    <div>
      <PageHero
        eyebrow={t('about.hero.eyebrow')}
        title={t('about.hero.title')}
        accent={t('about.hero.accent')}
        body={t('about.hero.body')}
      />

      <section className="container max-w-3xl py-16 sm:py-20">
        <h2 className="flex items-center gap-3 text-2xl font-bold tracking-tight sm:text-3xl">
          <BookOpen className="h-7 w-7 shrink-0 text-primary" />
          {t('about.story.title')}
        </h2>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
          <p>{t('about.story.p1')}</p>
          <p>{t('about.story.p2')}</p>
          <p>{t('about.story.p3')}</p>
        </div>
      </section>

      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="container">
          <SectionHeading title={t('about.values.title')} />
          <ul className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ key, icon: Icon }) => (
              <li key={key} className="rounded-xl border bg-card p-6 text-center shadow-soft">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-semibold">{t(`about.values.items.${key}.title`)}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t(`about.values.items.${key}.body`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-16 sm:pt-20">
        <CtaBand
          title={t('about.contact.title')}
          body={t('about.contact.body')}
          href={contactEnabled ? '/contact' : `mailto:${SUPPORT_EMAIL}`}
          button={contactEnabled ? t('common.contactUs') : t('common.emailUs')}
        />
      </div>
    </div>
  );
}
