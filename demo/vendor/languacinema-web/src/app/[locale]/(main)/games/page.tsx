import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { AppPage } from '@/components/layout/AppPage';
import { Games } from '@/views/Games';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'games' });
  return { title: t('meta.title') };
}

export default function Page() {
  return (
    <AppPage guard="auth">
      <Games />
    </AppPage>
  );
}
