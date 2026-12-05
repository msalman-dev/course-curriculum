import { getTranslations } from 'next-intl/server';
import { AppPage } from '@/components/layout/AppPage';
import type { Locale } from '@/i18n/routing';
import { LessonRunner } from '@/views/learn/LessonRunner';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'learn' });
  return { title: t('meta.lesson') };
}

export default async function Page({ params, searchParams }: { params: Promise<{ key: string }>; searchParams: Promise<{ from?: string }> }) {
  const [{ key }, { from }] = await Promise.all([params, searchParams]);
  return <AppPage guard="auth"><LessonRunner lessonKey={decodeURIComponent(key)} {...(from ? { from } : {})} /></AppPage>;
}
