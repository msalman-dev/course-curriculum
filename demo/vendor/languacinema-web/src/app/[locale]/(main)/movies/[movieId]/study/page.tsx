import { AppPage } from '@/components/layout/AppPage';
import { MovieParts } from '@/views/MovieParts';
import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'movies' });
  return { title: t('meta.partsTitle') };
}

export default function Page() {
  return (
    <AppPage guard="auth">
      <MovieParts />
    </AppPage>
  );
}
