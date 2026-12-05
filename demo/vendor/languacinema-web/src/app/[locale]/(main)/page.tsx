import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { getCatalog } from '@/lib/catalog.server';
import { Landing } from '@/views/Landing';

export const revalidate = 600;

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale as Locale);
  return <Landing catalog={await getCatalog()} />;
}
