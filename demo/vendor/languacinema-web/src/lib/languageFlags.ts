// Flag emoji for a language, matching the mobile app (mobile/src/lib/languages.ts).
const FLAGS: Record<string, string> = {
  EN: '🇬🇧',
  AR: '🇸🇦',
  ES: '🇪🇸',
  FR: '🇫🇷',
  DE: '🇩🇪',
  IT: '🇮🇹',
  PT: '🇵🇹',
  TR: '🇹🇷',
  RU: '🇷🇺',
  ZH: '🇨🇳',
  JA: '🇯🇵',
  KO: '🇰🇷',
};

export const flagFor = (abbr?: string | null) => FLAGS[abbr?.toUpperCase() ?? ''] ?? '🌐';
