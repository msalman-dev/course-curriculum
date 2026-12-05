import { AppPage } from '@/components/layout/AppPage';
import { LessonStudy } from '@/views/LessonStudy';
import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'lesson' });
  return { title: t('meta.title') };
}

export default function Page() {
  return (
    <AppPage guard="auth">
      <LessonStudy />
    </AppPage>
  );
}
