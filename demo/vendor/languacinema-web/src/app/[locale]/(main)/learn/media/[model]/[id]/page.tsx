import { getTranslations } from 'next-intl/server';
import { AppPage } from '@/components/layout/AppPage';
import type { Locale } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import { MediaLessonsView } from '@/views/learn/MediaLessonsView';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'learn' });
  return { title: t('meta.media') };
}

export default async function Page({ params }: { params: Promise<{ model: string; id: string }> }) {
  const { model, id } = await params;
  if (!['Movie', 'YouTubeVideo', 'NovelChapter'].includes(model) || !/^[0-9a-f]{24}$/i.test(id)) notFound();
  return <AppPage guard="auth"><MediaLessonsView model={model} id={id} /></AppPage>;
}
