import { AppPage } from '@/components/layout/AppPage';
import { NovelChapterRead } from '@/views/NovelChapterRead';
import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'novels' });
  return { title: t('meta.readTitle') };
}

export default function Page() {
  return (
    <AppPage guard="public">
      <NovelChapterRead />
    </AppPage>
  );
}
