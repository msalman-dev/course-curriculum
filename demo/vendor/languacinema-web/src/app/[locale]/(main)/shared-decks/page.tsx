import { AppPage } from '@/components/layout/AppPage';
import { SharedDecks } from '@/views/SharedDecks';
import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'decks' });
  return { title: t('meta.sharedTitle') };
}

export default function Page() {
  return (
    <AppPage guard="auth">
      <SharedDecks />
    </AppPage>
  );
}
