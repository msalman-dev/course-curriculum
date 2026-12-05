import type { Locale } from './routing';

/** Message namespaces; each is one JSON file per locale in /messages/<locale>/. */
export const NAMESPACES = ['common', 'nav', 'footer', 'meta', 'notFound', 'landing', 'marketing', 'auth', 'dashboard', 'course', 'lesson', 'vocabulary', 'decks', 'movies', 'youtube', 'novels', 'study', 'games', 'settings', 'progress', 'learn'] as const;

export async function loadMessages(locale: Locale) {
  const entries = await Promise.all(
    NAMESPACES.map(async (ns) => [ns, (await import(`../../messages/${locale}/${ns}.json`)).default] as const)
  );
  return Object.fromEntries(entries);
}
