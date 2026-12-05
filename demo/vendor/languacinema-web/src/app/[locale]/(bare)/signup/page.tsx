import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { AppPage } from '@/components/layout/AppPage';
import { Signup } from '@/views/Signup';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'auth.signup' });
  return { title: t('meta.title') };
}

export default function Page() {
  return (
    <AppPage guard="guest">
      <Signup />
    </AppPage>
  );
}
