import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import { Inter, IBM_Plex_Sans_Arabic } from 'next/font/google';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { localeDirection, routing } from '@/i18n/routing';
import { SITE_URL } from '@/lib/config';
import { preferencesBootScript } from '@/lib/experience/preferences';
import { Providers } from './providers';
import '../globals.css';

// Latin, Cyrillic and Greek cover most target and interface languages; others fall back to system fonts.
const inter = Inter({ subsets: ['latin', 'latin-ext', 'cyrillic', 'greek'], variable: '--font-latin', display: 'swap' });
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
});

const OG_LOCALES: Record<string, string> = { ar: 'ar_SA' };
const ogLocale = (locale: string): string => {
  if (OG_LOCALES[locale]) return OG_LOCALES[locale];
  try {
    const max = new Intl.Locale(locale).maximize();
    return max.region ? `${max.language}_${max.region}` : locale;
  } catch {
    return locale;
  }
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const requested = (await params).locale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t('title'), template: `%s · LanguaCinema` },
    description: t('description'),
    applicationName: 'LanguaCinema',
    alternates: {
      canonical: locale === routing.defaultLocale ? '/' : `/${locale}`,
      languages: Object.fromEntries(routing.locales.map((l) => [l, l === routing.defaultLocale ? '/' : `/${l}`])),
    },
    openGraph: {
      type: 'website',
      siteName: 'LanguaCinema',
      title: t('title'),
      description: t('description'),
      // OpenGraph wants a language_TERRITORY tag; the browser's likely-subtags data supplies the territory.
      locale: ogLocale(locale),
    },
    icons: { icon: '/favicon.svg' },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f8fc' },
    { media: '(prefers-color-scheme: dark)', color: '#0c0d18' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} dir={localeDirection(locale)} className={`${inter.variable} ${arabic.variable}`} suppressHydrationWarning>
      <head>
        {/* Theme, motion and text size before first paint (see lib/experience/preferences.ts). */}
        <Script id="lc-preferences" strategy="beforeInteractive">
          {preferencesBootScript}
        </Script>
      </head>
      <body className="min-h-screen font-sans antialiased">
        <NextIntlClientProvider>
          <Providers>{children}</Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
