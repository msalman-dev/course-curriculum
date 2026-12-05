import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { AppPage } from '@/components/layout/AppPage';
import type { Locale } from '@/i18n/routing';
import { LineView } from '@/views/learn/LineView';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'learn' });
  return { title: t('meta.lines') };
}

export default async function Page({ params, searchParams }: { params: Promise<{ model: string; id: string }>; searchParams: Promise<{ activity?: string }> }) {
  const [{ model, id }, { activity }] = await Promise.all([params, searchParams]);
  if (!['Movie', 'YouTubeVideo', 'NovelChapter'].includes(model) || !/^[0-9a-f]{24}$/i.test(id)) notFound();
  return <AppPage guard="auth"><LineView model={model} id={id} activity={activity} /></AppPage>;
}
