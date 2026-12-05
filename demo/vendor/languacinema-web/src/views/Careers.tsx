import { useTranslations } from 'next-intl';
import { Briefcase } from 'lucide-react';
import { CtaBand, PageHero, SUPPORT_EMAIL } from '@/components/marketing/Sections';

export function Careers() {
  const t = useTranslations('marketing');

  return (
    <div>
      <PageHero
        eyebrow={t('careers.hero.eyebrow')}
        title={t('careers.hero.title')}
        accent={t('careers.hero.accent')}
        body={t('careers.hero.body')}
      />

      <section className="container max-w-3xl py-16 sm:py-20">
        <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">{t('careers.openings.title')}</h2>
        <div className="mt-8 rounded-2xl border border-dashed bg-card p-8 text-center sm:p-10">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Briefcase className="h-7 w-7" />
          </span>
          <h3 className="mt-5 text-xl font-semibold">{t('careers.openings.emptyTitle')}</h3>
          <p className="mt-2 text-muted-foreground">{t('careers.openings.emptyBody')}</p>
        </div>
      </section>

      <CtaBand
        title={t('careers.interest.title')}
        body={t('careers.interest.body')}
        href={`mailto:${SUPPORT_EMAIL}`}
        button={t('common.emailUs')}
      />
    </div>
  );
}
