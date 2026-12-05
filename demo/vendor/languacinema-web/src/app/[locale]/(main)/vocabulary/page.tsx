import { AppPage } from '@/components/layout/AppPage';
import { Vocabulary } from '@/views/Vocabulary';
import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'vocabulary' });
  return { title: t('meta.vocabularyTitle') };
}

export default function Page() {
  return (
    <AppPage guard="public">
      <Vocabulary />
    </AppPage>
  );
}
