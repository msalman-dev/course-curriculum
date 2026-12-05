import { AppPage } from '@/components/layout/AppPage';
import { MovieStudy } from '@/views/MovieStudy';
import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'movies' });
  return { title: t('meta.watchTitle') };
}

export default function Page() {
  return (
    <AppPage guard="auth">
      <MovieStudy />
    </AppPage>
  );
}
