import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/config';

export default function robots(): MetadataRoute.Robots {
  const production = process.env.NEXT_PUBLIC_APP_ENV === 'production';
  return production
    ? {
        rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/dashboard', '/settings', '/profile', '/lesson/', '/decks'] },
        sitemap: `${SITE_URL}/sitemap.xml`,
      }
    : // Staging and development builds are never indexed.
      { rules: { userAgent: '*', disallow: '/' } };
}
