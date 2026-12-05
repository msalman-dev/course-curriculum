import { getTranslations } from 'next-intl/server';
import { AppPage } from '@/components/layout/AppPage';
import type { Locale } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import { DeckDetailView } from '@/views/learn/DecksView';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations({ locale: (await params).locale as Locale, namespace: 'learn' });
  return { title: t('meta.deck') };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f]{24}$/i.test(id)) notFound();
  return <AppPage guard="auth"><DeckDetailView deckId={id} /></AppPage>;
}
