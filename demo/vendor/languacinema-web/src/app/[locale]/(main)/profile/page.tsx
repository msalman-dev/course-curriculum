import { AppPage } from '@/components/layout/AppPage';
import { Profile } from '@/views/Profile';
import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'dashboard' });
  return { title: t('meta.profileTitle') };
}

export default function Page() {
  return (
    <AppPage guard="auth">
      <Profile />
    </AppPage>
  );
}
