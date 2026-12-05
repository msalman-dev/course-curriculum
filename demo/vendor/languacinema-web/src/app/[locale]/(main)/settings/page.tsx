import { AppPage } from '@/components/layout/AppPage';
import { Settings } from '@/views/Settings';
import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'settings' });
  return { title: t('meta.title') };
}

export default function Page() {
  return (
    <AppPage guard="auth">
      <Settings />
    </AppPage>
  );
}
