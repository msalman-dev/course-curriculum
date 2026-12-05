import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { SITE_URL } from '@/lib/config';
import { isPathEnabled } from '@/lib/features';

// Public, indexable pages. Learner pages are behind sign-in and stay out of the index.
const PAGES = ['/', '/features', '/courses', '/pricing', '/about', '/help', '/privacy', '/terms', '/vocabulary', '/youtube', '/novels'];

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (locale: string, path: string) =>
    `${SITE_URL}${locale === routing.defaultLocale ? '' : `/${locale}`}${path === '/' ? '' : path}` || SITE_URL;
  return PAGES.filter(isPathEnabled).map((path) => ({
    url: url(routing.defaultLocale, path),
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : 0.6,
    alternates: { languages: Object.fromEntries(routing.locales.map((l) => [l, url(l, path)])) },
  }));
}
