import { redirect } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

export default async function Page({ params }: { params: Promise<{ locale: string; gameSlug: string; topicId: string }> }) {
  const { locale, gameSlug, topicId } = await params;
  redirect({ href: `/games/${gameSlug}`, locale: locale as Locale });
}
