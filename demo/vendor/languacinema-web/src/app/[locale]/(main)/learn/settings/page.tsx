import { getTranslations } from 'next-intl/server';
import { AppPage } from '@/components/layout/AppPage';
import type { Locale } from '@/i18n/routing';
import { LearnSettingsView } from '@/views/learn/LearnSettingsView';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'learn' });
  return { title: t('meta.settings') };
}

export default function Page() {
  return <AppPage guard="auth"><LearnSettingsView /></AppPage>;
}
