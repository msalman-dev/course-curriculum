import { getTranslations } from 'next-intl/server';
import { AppPage } from '@/components/layout/AppPage';
import type { Locale } from '@/i18n/routing';
import { CourseView } from '@/views/learn/CourseView';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'learn' });
  return { title: t('meta.course') };
}

export default async function Page({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  return <AppPage guard="auth"><CourseView courseKey={decodeURIComponent(key)} /></AppPage>;
}
