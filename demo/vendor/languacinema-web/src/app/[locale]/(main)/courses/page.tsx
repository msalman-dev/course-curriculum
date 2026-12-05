import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { getCatalog } from '@/lib/catalog.server';
import { Courses } from '@/views/Courses';

export const revalidate = 600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'marketing.courses' });
  return { title: t('meta.title'), description: t('meta.description') };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale as Locale);
  return <Courses catalog={await getCatalog()} />;
}
