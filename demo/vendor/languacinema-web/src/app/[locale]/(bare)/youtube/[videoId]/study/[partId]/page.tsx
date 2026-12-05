import { AppPage } from '@/components/layout/AppPage';
import { YouTubeVideoPartsStudy } from '@/views/YouTubeVideoPartsStudy';
import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'youtube' });
  return { title: t('meta.partStudyTitle') };
}

export default function Page() {
  return (
    <AppPage guard="public">
      <YouTubeVideoPartsStudy />
    </AppPage>
  );
}
