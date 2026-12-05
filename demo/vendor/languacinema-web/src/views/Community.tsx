import { useTranslations } from 'next-intl';
import { Layers, MessageCircle, MessagesSquare, Trophy, Users } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Badge } from '@/components/ui/Badge';
import { isFeatureEnabled } from '@/lib/features';
import { EmailLink, PageHero, SectionHeading } from '@/components/marketing/Sections';

const PLANNED = [
  { key: 'groups', icon: Users },
  { key: 'practice', icon: MessagesSquare },
  { key: 'challenges', icon: Trophy },
] as const;

export function Community() {
  const t = useTranslations('marketing');
  const decksEnabled = isFeatureEnabled('decks');

  return (
    <div>
      <PageHero
        eyebrow={t('community.hero.eyebrow')}
        title={t('community.hero.title')}
        accent={t('community.hero.accent')}
        body={t('community.hero.body')}
      />

      {/* Available today */}
      <section className="container py-16 sm:py-20">
        <SectionHeading title={t('community.today.title')} />
        <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
          {decksEnabled && (
            <div className="flex flex-col rounded-xl border bg-card p-6 shadow-soft">
              <Layers className="h-7 w-7 text-primary" />
              <h3 className="mt-4 text-lg font-semibold">{t('community.today.share.title')}</h3>
              <p className="mt-2 flex-1 text-muted-foreground">{t('community.today.share.body')}</p>
              <Link
                href="/shared-decks"
                className="mt-5 inline-flex h-10 items-center justify-center self-start rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                {t('community.today.share.button')}
              </Link>
            </div>
          )}
          <div className="flex flex-col rounded-xl border bg-card p-6 shadow-soft">
            <MessageCircle className="h-7 w-7 text-primary" />
            <h3 className="mt-4 text-lg font-semibold">{t('community.today.ideas.title')}</h3>
            <p className="mt-2 flex-1 text-muted-foreground">{t('community.today.ideas.body')}</p>
            <EmailLink className="mt-5" />
          </div>
        </div>
      </section>

      {/* Planned */}
      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="container">
          <SectionHeading title={t('community.planned.title')} />
          <ul className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-3">
            {PLANNED.map(({ key, icon: Icon }) => (
              <li key={key} className="rounded-xl border bg-card p-6 shadow-soft">
                <div className="flex items-center justify-between gap-3">
                  <Icon className="h-6 w-6 text-primary" />
                  <Badge variant="secondary">{t('common.comingSoon')}</Badge>
                </div>
                <h3 className="mt-4 font-semibold">{t(`community.planned.items.${key}.title`)}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t(`community.planned.items.${key}.body`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
