import { redirect } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

export default async function Page({ params }: { params: Promise<{ locale: string; movieId: string }> }) {
  const { locale, movieId } = await params;
  redirect({ href: `/movies/${movieId}/watch`, locale: locale as Locale });
}
