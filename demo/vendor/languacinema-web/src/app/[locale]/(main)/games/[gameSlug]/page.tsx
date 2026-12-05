import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { AppPage } from '@/components/layout/AppPage';
import { GameDetail } from '@/views/GameDetail';

// Known games are named in messages (games.catalog); others get a readable name from the slug.
const prettify = (slug: string) => slug.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

export async function generateMetadata({ params }: { params: Promise<{ locale: string; gameSlug: string }> }) {
  const { locale, gameSlug } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'games' });
  const key = `catalog.${gameSlug}.title` as 'catalog.word-match.title';
  const nameOf = (slug: string) => (t.has(key) ? t(key) : prettify(slug));
  return { title: t('meta.detailTitle', { name: nameOf(gameSlug) }) };
}

export default function Page() {
  return (
    <AppPage guard="auth">
      <GameDetail />
    </AppPage>
  );
}
