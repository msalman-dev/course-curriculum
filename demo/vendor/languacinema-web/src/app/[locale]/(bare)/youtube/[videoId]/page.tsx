import { redirect } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

export default async function Page({ params }: { params: Promise<{ locale: string; videoId: string }> }) {
  const { locale, videoId } = await params;
  redirect({ href: `/youtube/${videoId}/watch`, locale: locale as Locale });
}
