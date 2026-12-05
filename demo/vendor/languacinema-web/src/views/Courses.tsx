import { useTranslations } from 'next-intl';
import { ArrowRight, BookOpen, CheckCircle2, Clapperboard, Ear, Gamepad2, Languages, Mic, Repeat, Youtube } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { isFeatureEnabled, type FeatureKey } from '@/lib/features';
import { cn } from '@/lib/utils';
import { CtaBand, PageHero, SectionHeading, SUPPORT_EMAIL } from '@/components/marketing/Sections';
import type { CatalogLanguage } from '@/lib/catalog.server';

const LEVEL_CODES = ['A1', 'A2', 'B1', 'B2', 'C1'] as const;

const CHAPTER = [
  { key: 'scenes', icon: Clapperboard },
  { key: 'explain', icon: Languages },
  { key: 'practice', icon: Mic },
  { key: 'checkpoint', icon: CheckCircle2 },
] as const;

const BEYOND: { key: 'movies' | 'videos' | 'novels' | 'review' | 'games'; icon: typeof BookOpen; feature: FeatureKey }[] = [
  { key: 'movies', icon: Clapperboard, feature: 'movies' },
  { key: 'videos', icon: Youtube, feature: 'youtube' },
  { key: 'novels', icon: Ear, feature: 'novels' },
  { key: 'review', icon: Repeat, feature: 'decks' },
  { key: 'games', icon: Gamepad2, feature: 'games' },
];

export function Courses({ catalog }: { catalog: CatalogLanguage[] }) {
  const t = useTranslations('marketing');
  // A level is available when a live language has a course for it.
  const live = catalog.filter((l) => l.status === 'live');
  const LEVELS = LEVEL_CODES.map((code) => ({ code, status: live.some((l) => l.levels.includes(code)) ? ('available' as const) : ('soon' as const) }));
  const beyond = BEYOND.filter((b) => isFeatureEnabled(b.feature));

  return (
    <div>
      <PageHero
        eyebrow={t('courses.hero.eyebrow')}
        title={t('courses.hero.title')}
        accent={t('courses.hero.accent')}
        body={t('courses.hero.body')}
      />

      {/* Levels */}
      <section className="container py-16 sm:py-20">
        <SectionHeading title={t('courses.levels.title')} />
        <ol className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEVELS.map(({ code, status }) => (
            <li
              key={code}
              className={cn(
                'flex flex-col rounded-xl border p-6',
                status === 'available' ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'bg-card shadow-soft'
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-3xl font-extrabold" dir="ltr">
                  {code}
                </p>
                <span
                  className={cn(
                    'rounded-full px-2.5 py-0.5 text-xs font-semibold',
                    status === 'available' && 'bg-success/10 text-success',
                    status === 'soon' && 'bg-muted text-muted-foreground'
                  )}
                >
                  {t(`courses.levels.status.${status}`)}
                </span>
              </div>
              <h3 className="mt-2 font-semibold">{t(`courses.levels.items.${code}.name`)}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{t(`courses.levels.items.${code}.body`)}</p>
              {status === 'available' && (
                <Link
                  href="/signup"
                  className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  {t('courses.levels.start', { level: code })}
                  <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
                </Link>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* Inside a chapter */}
      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="container">
          <SectionHeading title={t('courses.chapter.title')} />
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CHAPTER.map(({ key, icon: Icon }, i) => (
              <li key={key} className="relative rounded-xl border bg-card p-6 shadow-soft">
                <span className="absolute end-5 top-5 text-sm font-bold text-muted-foreground/60">{i + 1}</span>
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-semibold">{t(`courses.chapter.items.${key}.title`)}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t(`courses.chapter.items.${key}.body`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Beyond the course */}
      {beyond.length > 0 && (
        <section className="container py-16 sm:py-20">
          <SectionHeading title={t('courses.beyond.title')} body={t('courses.beyond.body')} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {beyond.map(({ key, icon: Icon }) => (
              <li key={key} className="flex gap-4 rounded-xl border bg-card p-5 shadow-soft">
                <Icon className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold">{t(`features.items.${key}.title`)}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t(`features.items.${key}.body`)}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <CtaBand
        title={t('courses.other.title')}
        body={t('courses.other.body')}
        href={`mailto:${SUPPORT_EMAIL}`}
        button={t('common.emailUs')}
      />
    </div>
  );
}
