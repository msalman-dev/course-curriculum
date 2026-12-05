import { AppPage } from '@/components/layout/AppPage';
import { Dashboard } from '@/views/Dashboard';
import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'dashboard' });
  return { title: t('meta.title') };
}

export default function Page() {
  return (
    <AppPage guard="auth">
      <Dashboard />
    </AppPage>
  );
}
