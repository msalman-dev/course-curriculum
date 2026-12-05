import { BookA, Clapperboard, Home, Layers, Map as MapIcon, Sparkles, Tag, type LucideIcon } from 'lucide-react';
import type { FeatureKey } from '@/lib/features';
import { isFeatureEnabled, isPathEnabled } from '@/lib/features';

/**
 * Information architecture. Learners get five destinations (header on desktop, tab bar on
 * phones); the grouped ones have a section bar across their pages (SECTIONS).
 */
export type NavLabel = 'home' | 'course' | 'watch' | 'practice' | 'words' | 'videos' | 'novels' | 'features' | 'pricing' | 'levels';
export type SectionKey = 'watch' | 'practice' | 'words';

export interface NavItem {
  href: string;
  label: NavLabel;
  icon: LucideIcon;
  /** Path prefixes that make this item current. */
  match: string[];
  section?: SectionKey;
}

export interface SectionLink {
  href: string;
  /** Key in the `nav` namespace. */
  label: 'movies' | 'videos' | 'novels' | 'decks' | 'games' | 'sharedDecks' | 'words' | 'sentences';
  feature: FeatureKey;
  /** Only shown to signed-in learners. */
  learnerOnly?: boolean;
}

export const SECTIONS: Record<SectionKey, SectionLink[]> = {
  watch: [
    { href: '/movies', label: 'movies', feature: 'movies', learnerOnly: true },
    { href: '/youtube', label: 'videos', feature: 'youtube' },
    { href: '/novels', label: 'novels', feature: 'novels' },
  ],
  practice: [
    { href: '/decks', label: 'decks', feature: 'decks', learnerOnly: true },
    { href: '/games', label: 'games', feature: 'games', learnerOnly: true },
    { href: '/shared-decks', label: 'sharedDecks', feature: 'decks', learnerOnly: true },
  ],
  words: [
    { href: '/vocabulary', label: 'words', feature: 'vocabulary' },
    { href: '/sentences', label: 'sentences', feature: 'vocabulary' },
  ],
};

export const sectionLinks = (section: SectionKey, signedIn: boolean) =>
  SECTIONS[section].filter((l) => isFeatureEnabled(l.feature) && (signedIn || !l.learnerOnly));

/** A section's item, pointing at its first page available to this visitor. */
function sectionItem(section: SectionKey, label: NavLabel, icon: LucideIcon, signedIn: boolean, extraMatch: string[] = []): NavItem | null {
  const links = sectionLinks(section, signedIn);
  const first = links[0];
  if (!first) return null;
  return { href: first.href, label, icon, section, match: [...links.map((l) => l.href), ...extraMatch] };
}

/** Navigation for the current visitor, without links to features switched off here. */
export function navItems(signedIn: boolean): NavItem[] {
  const items: (NavItem | null)[] = signedIn
    ? [
        { href: '/dashboard', label: 'home', icon: Home, match: ['/dashboard'] },
        isFeatureEnabled('course') ? { href: '/stories', label: 'course', icon: MapIcon, match: ['/stories', '/lesson'] } : null,
        sectionItem('watch', 'watch', Clapperboard, true, ['/parts']),
        sectionItem('practice', 'practice', Layers, true),
        sectionItem('words', 'words', BookA, true),
      ]
    : [
        { href: '/courses', label: 'levels', icon: MapIcon, match: ['/courses'] },
        sectionItem('watch', 'watch', Clapperboard, false, ['/parts']),
        sectionItem('words', 'words', BookA, false),
        { href: '/features', label: 'features', icon: Sparkles, match: ['/features'] },
        isPathEnabled('/pricing') ? { href: '/pricing', label: 'pricing', icon: Tag, match: ['/pricing'] } : null,
      ];
  return items.filter((i): i is NavItem => i !== null);
}

export const isCurrent = (item: { match: string[] }, pathname: string) =>
  item.match.some((m) => pathname === m || pathname.startsWith(m + '/'));

/** The section a list page belongs to (only the section's own pages show the section bar). */
export function sectionOf(pathname: string): SectionKey | null {
  for (const [key, links] of Object.entries(SECTIONS) as [SectionKey, SectionLink[]][]) {
    if (links.some((l) => l.href === pathname)) return key;
  }
  return null;
}
