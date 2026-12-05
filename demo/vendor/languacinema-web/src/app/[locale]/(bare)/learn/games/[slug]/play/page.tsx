import { getTranslations } from 'next-intl/server';
import { AppPage } from '@/components/layout/AppPage';
import type { Locale } from '@/i18n/routing';
import { GamePlayer } from '@/components/learning/players/GamePlayer';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'learn' });
  return { title: t('meta.game') };
}

export default async function Page({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ source?: string }> }) {
  const [{ slug }, { source }] = await Promise.all([params, searchParams]);
  return <AppPage guard="auth"><GamePlayer slug={slug} {...(source ? { source } : {})} backHref={`/learn/games/${slug}`} /></AppPage>;
}
