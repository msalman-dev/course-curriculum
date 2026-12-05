import { useTranslations } from 'next-intl';
import { BookOpen, Brain, Clapperboard, Ear, Gamepad2, Languages, Mic, Repeat, Youtube } from 'lucide-react';
import { CtaBand, PageHero } from '@/components/marketing/Sections';

const ITEMS = [
  { key: 'course', icon: BookOpen },
  { key: 'movies', icon: Clapperboard },
  { key: 'videos', icon: Youtube },
  { key: 'novels', icon: Ear },
  { key: 'words', icon: Brain },
  { key: 'review', icon: Repeat },
  { key: 'games', icon: Gamepad2 },
  { key: 'speaking', icon: Mic },
  { key: 'yourLanguage', icon: Languages },
] as const;

export function Features() {
  const t = useTranslations('marketing');

  return (
    <div>
      <PageHero
        eyebrow={t('features.hero.eyebrow')}
        title={t('features.hero.title')}
        accent={t('features.hero.accent')}
        body={t('features.hero.body')}
      />

      <section className="container py-16 sm:py-20">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map(({ key, icon: Icon }) => (
            <li key={key} className="rounded-xl border bg-card p-6 shadow-soft">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-6 w-6" />
              </span>
              <h2 className="mt-4 text-lg font-semibold">{t(`features.items.${key}.title`)}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{t(`features.items.${key}.body`)}</p>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand title={t('features.cta.title')} body={t('features.cta.body')} href="/signup" button={t('common.startFree')} />
    </div>
  );
}
