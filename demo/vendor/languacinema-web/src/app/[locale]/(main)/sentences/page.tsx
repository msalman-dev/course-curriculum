import { AppPage } from '@/components/layout/AppPage';
import { Sentences } from '@/views/Sentences';
import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'vocabulary' });
  return { title: t('meta.sentencesTitle') };
}

export default function Page() {
  return (
    <AppPage guard="public">
      <Sentences />
    </AppPage>
  );
}
