import { useTranslations } from 'next-intl';
import { isFeatureEnabled, type FeatureKey } from '@/lib/features';
import { Check, Clock } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Badge } from '@/components/ui/Badge';
import { EmailLink, PageHero } from '@/components/marketing/Sections';

// What's free today, each shown only while its feature is switched on here.
const INCLUDED: { key: 'course' | 'movies' | 'videos' | 'novels' | 'words' | 'games'; feature: FeatureKey }[] = [
  { key: 'course', feature: 'course' },
  { key: 'movies', feature: 'movies' },
  { key: 'videos', feature: 'youtube' },
  { key: 'novels', feature: 'novels' },
  { key: 'words', feature: 'vocabulary' },
  { key: 'games', feature: 'games' },
];
const FAQ = ['card', 'later', 'schools'] as const;

export function Pricing() {
  const t = useTranslations('marketing');

  return (
    <div>
      <PageHero
        eyebrow={t('pricing.hero.eyebrow')}
        title={t('pricing.hero.title')}
        accent={t('pricing.hero.accent')}
        body={t('pricing.hero.body')}
      />

      <section className="container grid max-w-5xl gap-6 py-16 sm:py-20 md:grid-cols-2 md:items-start">
        {/* What is free today */}
        <div className="rounded-2xl border border-primary bg-primary/5 p-6 ring-1 ring-primary sm:p-8">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-xl font-bold">{t('pricing.included.title')}</h2>
            <span className="text-3xl font-extrabold text-primary">{t('pricing.included.price')}</span>
          </div>
          <ul className="mt-6 space-y-3">
            {INCLUDED.filter((i) => isFeatureEnabled(i.feature)).map(({ key: k }) => (
              <li key={k} className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                <span>{t(`pricing.included.items.${k}`)}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/signup"
            className="mt-8 flex h-11 w-full items-center justify-center rounded-md bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary/90"
          >
            {t('common.startFree')}
          </Link>
        </div>

        {/* Paid plans: honestly not decided */}
        <div className="flex flex-col rounded-2xl border bg-card p-6 shadow-soft sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold">{t('pricing.plans.title')}</h2>
            <Badge variant="secondary">
              <Clock className="h-3.5 w-3.5" />
              {t('pricing.plans.badge')}
            </Badge>
          </div>
          <p className="mt-6 text-muted-foreground">{t('pricing.plans.body')}</p>
        </div>
      </section>

      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="container max-w-3xl">
          <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">{t('pricing.faq.title')}</h2>
          <div className="mt-10 divide-y rounded-xl border bg-card">
            {FAQ.map((k) => (
              <details key={k} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {t(`pricing.faq.items.${k}.q`)}
                  <span className="text-xl text-muted-foreground transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-muted-foreground">{t(`pricing.faq.items.${k}.a`)}</p>
                {k === 'schools' && <EmailLink className="mt-2 inline-block" />}
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
