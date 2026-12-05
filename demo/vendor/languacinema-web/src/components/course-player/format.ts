/**
 * A learner's captured name as characters say it back. Speech recognition and quick typing often
 * give "mahmoud", so the first letter is capitalised; a name that already contains a capital
 * ("McKenzie", "de Souza") is kept exactly as the learner wrote it.
 */
export const displayLearnerName = (name: string): string =>
  /\p{Lu}/u.test(name) ? name : name.replace(/\p{L}/u, (letter) => letter.toUpperCase());

// Place names learners say or type in lower case that are always written in capitals.
const PLACE_ACRONYMS = new Set(['uk', 'us', 'usa', 'uae', 'ksa']);
// Linking words that stay lower case inside a place name.
const PLACE_LINK_WORDS = new Set(['and', 'da', 'de', 'del', 'do', 'of', 'on', 'the', 'upon']);

/**
 * A learner's captured place as characters say it back. A place that already contains a capital
 * ("New York", "the UK") is kept exactly as written. An all-lower-case one (speech recognition,
 * quick typing) gets a capital on each word, except linking words after the first:
 * "rio de janeiro" → "Rio de Janeiro", "the uk" → "the UK", "guinea-bissau" → "Guinea-Bissau".
 */
export const displayLearnerPlace = (place: string): string =>
  /\p{Lu}/u.test(place)
    ? place
    : place
        .split(' ')
        .map((word, i) => {
          if (PLACE_ACRONYMS.has(word)) return word.toUpperCase();
          if (PLACE_LINK_WORDS.has(word) && (i > 0 || word === 'the')) return word;
          return word.replace(/(^|-)(\p{L})/gu, (_, dash: string, letter: string) => dash + letter.toUpperCase());
        })
        .join(' ');

/**
 * A learner's captured language as characters say it back. English always writes language names
 * with capitals, so an all-lower-case one gets a capital on each word except "and"/"or":
 * "arabic" → "Arabic", "arabic and english" → "Arabic and English". A language that already
 * contains a capital is kept as written.
 */
export const displayLearnerLanguage = (language: string): string =>
  /\p{Lu}/u.test(language)
    ? language
    : language
        .split(' ')
        .map((word) =>
          word === 'and' || word === 'or' ? word : word.replace(/(^|-)(\p{L})/gu, (_, dash: string, letter: string) => dash + letter.toUpperCase())
        )
        .join(' ');

/** Display name for a course character id ("maya" → "Maya"). */
export const speakerName = (speaker: string): string => speaker.charAt(0).toUpperCase() + speaker.slice(1);

/** Wraps the first occurrence of each highlight span in **bold** markers for <RichText>. */
export const highlightSpans = (text: string, spans: string[] | undefined): string =>
  (spans ?? []).reduce((acc, span) => acc.replace(span, `**${span}**`), text);
