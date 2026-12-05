import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { AppPage } from '@/components/layout/AppPage';
import { Onboarding } from '@/views/Onboarding';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'auth.onboarding' });
  return { title: t('meta.title') };
}

export default function Page() {
  return (
    <AppPage guard="auth">
      <Onboarding />
    </AppPage>
  );
}
