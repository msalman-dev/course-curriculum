// Answer patterns for authored speaking / typing screens (lc-lesson schema, review §4.4).
//
//   (Hi|Hello)   one of the alternatives
//   [please]     optional part
//   {name}       a personal name: 1–3 words, never a common word such as "fine"
//   {place}      a city, country or other place: 1–4 words, optionally after "the" ("Egypt",
//                "Rio de Janeiro", "the UK"). Any place is accepted; there is no list of places.
//   {language}   a language: 1–4 words ("Arabic", "Brazilian Portuguese", "Arabic and English").
//                Any language is accepted; there is no list of languages.
//   {age}        an age: digits 1–120 ("25") or spoken words ("twenty five", "thirty-one").
//   {phone}      6–15 phone digits, grouped any way ("0100 123 4567", "+20 100 123 4567"), or
//                spoken digit by digit ("oh eight two, three one six"; "zero" or "oh" for 0).
//                No country format is assumed and the number needn't be real.
//   {email}      an email ("maya@example.com"), also spoken as "maya at example dot com",
//                which is captured as "maya@example.com".
//
// Matching is word-based and ignores case, punctuation and extra spaces. Input is Unicode-NFC
// normalised, so a decomposed "u + ¨" equals "ü". Contractions are expanded on both sides
// (I'm = I am) unless `contractionSensitive` is set.
//
// Language: `options.language` (default "en") picks the rules: contraction table, the words that
// can never fill a slot, spoken numbers, digits and email symbols. English behaviour is unchanged
// when no language is given. German ("de") also accepts ae/oe/ue/ss for ä/ö/ü/ß in a second pass:
// the answer is accepted and `spelling` lists the corrections to show the learner.
//
// Dependency-free (apart from the shared contentLanguage module). Single source in
// @languacinema/learning; server, web and mobile re-export it.

import type { ContentLanguage } from './contentLanguage';

export const SLOT_NAMES = ['name', 'place', 'language', 'age', 'phone', 'email'] as const;
export type SlotName = (typeof SLOT_NAMES)[number];

export type PatternNode =
  | { kind: 'word'; value: string }
  | { kind: 'slot'; name: SlotName }
  | { kind: 'alt'; options: PatternNode[][] }
  | { kind: 'opt'; body: PatternNode[] };

export interface MatchOptions {
  contractionSensitive?: boolean;
  /** Content language; picks the matching rules. Defaults to English. */
  language?: ContentLanguage;
}

/** A word the learner spelled with a fallback ("Tschuess") and how it is written ("Tschüss"). */
export interface SpellingFix {
  typed: string;
  correct: string;
}

export type Slots = Partial<Record<SlotName, string>>;

export interface NearMissSpec {
  pattern: string;
  feedback: string;
}

export interface AnswerSpec {
  accepted: string[];
  near_misses: NearMissSpec[];
}

export type AnswerResult =
  | { result: 'accepted'; index: number; slots: Slots; spelling?: SpellingFix[] }
  | { result: 'near_miss'; index: number; feedback: string; slots: Slots; spelling?: SpellingFix[] }
  | { result: 'no_match' };

export class PatternSyntaxError extends Error {
  readonly source: string;

  constructor(message: string, source: string) {
    super(`${message} in pattern "${source}"`);
    this.name = 'PatternSyntaxError';
    this.source = source;
  }
}

// ---------------------------------------------------------------------------------------------
// Per-language rules. English is the original behaviour; every English table is unchanged.

interface LanguageRules {
  /** Expanded on both sides of a match ("I'm" = "I am"). */
  contractions: Record<string, string>;
  notAName: Set<string>;
  notAPlace: Set<string>;
  /** Articles that may start a place ("the UK"; "der Türkei", "die Schweiz"). */
  placeArticles: Set<string>;
  /** Linking words inside place names; a place never ends with one. */
  placeLinks: Set<string>;
  notALanguage: Set<string>;
  /** Words that join languages; a language never starts or ends with one. */
  languageLinks: Set<string>;
  readAge: (span: Word[]) => number | null;
  /** Digits spoken one by one in a phone number ("oh", "zwo"). */
  spokenDigits: Record<string, string>;
  /** Symbols spoken in an email address ("at", "dot"; "ät", "Punkt"). */
  spokenEmailWords: Record<string, string>;
  /** Spelling fallback for words typed without special letters (German ae/oe/ue/ss), or null. */
  fold: ((word: string) => string) | null;
  samples: Record<SlotName, string>;
  altSamples: Record<SlotName, string>;
}

// Both sides of a match are expanded, so "I don't" and "I do not" are the same answer. The
// apostrophe-less spellings are here because speech recognition and quick typing drop them.
const CONTRACTIONS: Record<string, string> = {
  "i'm": 'i am',
  im: 'i am',
  "you're": 'you are',
  "what's": 'what is',
  "it's": 'it is',
  "that's": 'that is',
  "he's": 'he is',
  "she's": 'she is',
  "we're": 'we are',
  "they're": 'they are',
  "don't": 'do not',
  dont: 'do not',
  "doesn't": 'does not',
  doesnt: 'does not',
  "isn't": 'is not',
  isnt: 'is not',
  "aren't": 'are not',
  arent: 'are not',
  "can't": 'can not',
  cant: 'can not',
  cannot: 'can not',
};

// Words that can never fill a {name} slot, so "Hi, I'm fine" is not read as a name.
const NOT_A_NAME = new Set([
  'a', 'am', 'an', 'and', 'are', 'bye', 'fine', 'friend', 'from', 'good', 'goodbye', 'great',
  'happy', 'hello', 'hey', 'hi', 'i', 'is', 'later', 'meet', 'my', 'name', 'nice', 'no', 'not',
  'ok', 'okay', 'please', 'see', 'sorry', 'thank', 'thanks', 'the', 'there', 'this', 'to', 'too',
  'well', 'what', 'yes', 'you', 'your',
]);

// Words that can never be part of a {place}, so "I'm from here" or "Egypt, nice to meet you" are
// not read as places.
const NOT_A_PLACE = new Set([
  'am', 'are', 'bye', 'fine', 'friend', 'from', 'good', 'goodbye', 'great', 'hello', 'here', 'hey',
  'hi', 'how', 'i', 'is', 'it', 'later', 'me', 'meet', 'my', 'name', 'nice', 'no', 'not', 'ok',
  'okay', 'please', 'see', 'sorry', 'thank', 'thanks', 'that', 'this', 'to', 'too', 'well', 'what',
  'where', 'yes', 'you', 'your',
]);

// Linking words inside place names ("Rio de Janeiro", "Bosnia and Herzegovina"); a place never ends with one.
const PLACE_LINKS = new Set(['and', 'da', 'de', 'del', 'do', 'of', 'on', 'upon']);

// Words that can never be part of a {language}, so "I speak you", "I speak a little English" or
// "English, nice to meet you" are not read as languages.
const NOT_A_LANGUAGE = new Set([
  'a', 'am', 'an', 'are', 'bit', 'bye', 'fine', 'friend', 'from', 'good', 'goodbye', 'great', 'hello',
  'here', 'hey', 'hi', 'how', 'i', 'in', 'is', 'it', 'later', 'little', 'live', 'me', 'meet', 'my',
  'name', 'nice', 'no', 'not', 'ok', 'okay', 'please', 'see', 'some', 'sorry', 'speak', 'thank',
  'thanks', 'that', 'the', 'this', 'to', 'too', 'very', 'well', 'what', 'where', 'yes', 'you', 'your',
]);

// Words that join languages ("Arabic and English"); a language never starts or ends with one.
const LANGUAGE_LINKS = new Set(['and', 'or']);

/** Value used for each slot when the validator expands a pattern into concrete answers. */
export const SLOT_SAMPLES: Record<SlotName, string> = { name: 'Karim', place: 'Egypt', language: 'Arabic', age: '25', phone: '0100 123 4567', email: 'maya@example.com' };

/** A second set of slot values, for checks that must not depend on one particular sample. */
export const ALT_SLOT_SAMPLES: Record<SlotName, string> = { name: 'Noor', place: 'Japan', language: 'Spanish', age: '18', phone: '555 0100', email: 'leo@example.com' };

// Spoken numbers for {age}: units, teens and tens combine as "twenty five" or "thirty-one".
const NUMBER_WORDS: Record<string, number> = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17,
  eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70,
  eighty: 80, ninety: 90, hundred: 100,
};
const MAX_AGE = 120;
const ageInRange = (n: number): number | null => (n >= 1 && n <= MAX_AGE ? n : null);

/** The age a span states, in digits or words, or null when it isn't one. */
function readAge(span: Word[]): number | null {
  const first = span[0];
  if (span.length === 1 && first && /^\d{1,3}$/.test(first.norm)) return ageInRange(Number(first.norm));
  const parts = span.flatMap((w) => w.norm.split('-')).filter(Boolean);
  if (!parts.length || parts.length > 2 || !parts.every((p) => p in NUMBER_WORDS)) return null;
  const numbers = parts.map((p) => NUMBER_WORDS[p] as number);
  if (numbers.length === 1) return ageInRange(numbers[0] as number);
  const [tens, units] = numbers as [number, number];
  if (tens < 20 || tens % 10 !== 0 || units < 1 || units > 9) return null;
  return ageInRange(tens + units);
}

// Speech recognition may write a number digit by digit: "oh eight two, three one six".
// Single digits only: no "double", "hundred" or other number-building words.
const SPOKEN_DIGITS: Record<string, string> = {
  zero: '0', oh: '0', o: '0', one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9',
};

// Speech recognition spells out the symbols: "maya at example dot com".
const SPOKEN_EMAIL_WORDS: Record<string, string> = { at: '@', dot: '.', dash: '-', hyphen: '-', underscore: '_' };

const ENGLISH: LanguageRules = {
  contractions: CONTRACTIONS,
  notAName: NOT_A_NAME,
  notAPlace: NOT_A_PLACE,
  placeArticles: new Set(['the']),
  placeLinks: PLACE_LINKS,
  notALanguage: NOT_A_LANGUAGE,
  languageLinks: LANGUAGE_LINKS,
  readAge,
  spokenDigits: SPOKEN_DIGITS,
  spokenEmailWords: SPOKEN_EMAIL_WORDS,
  fold: null,
  samples: SLOT_SAMPLES,
  altSamples: ALT_SLOT_SAMPLES,
};

// --- German -----------------------------------------------------------------------------------

/** ä/ö/ü/ß written as ae/oe/ue/ss, the usual fallback without a German keyboard. */
const foldGerman = (word: string): string =>
  word.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');

// No English expansions: German "im" is "in dem", never "I am". Only the two contractions an A1
// learner meets ("Wie geht's?", "Gibt's…?") equal their full forms, with or without apostrophe.
const GERMAN_CONTRACTIONS: Record<string, string> = {
  "geht's": 'geht es',
  gehts: 'geht es',
  "gibt's": 'gibt es',
  gibts: 'gibt es',
};

// Function words, greetings and common A1 answers that are never a name ("Ich bin müde").
const GERMAN_COMMON = [
  'aber', 'abend', 'auch', 'auf', 'aus', 'bin', 'bist', 'bitte', 'da', 'danke', 'das', 'dein', 'deine',
  'dem', 'den', 'der', 'die', 'dir', 'du', 'ein', 'eine', 'entschuldigung', 'er', 'es', 'freut', 'frau',
  'geht', 'gern', 'gut', 'guten', 'hallo', 'heiße', 'heisse', 'heißt', 'heisst', 'herr', 'hier', 'ich',
  'ihnen', 'ihr', 'in', 'ist', 'ja', 'komme', 'kommst', 'mein', 'meine', 'mich', 'mir', 'morgen',
  'müde', 'muede', 'name', 'nein', 'nicht', 'noch', 'nur', 'oder', 'okay', 'ok', 'schön', 'schoen',
  'sehr', 'sie', 'sind', 'so', 'super', 'tag', 'toll', 'tschüss', 'tschuess', 'und', 'von', 'wie',
  'wiedersehen', 'wo', 'woher', 'wohne', 'wohnst', 'zu',
];
const GERMAN_NOT_A_NAME = new Set(GERMAN_COMMON);
const GERMAN_NOT_A_PLACE = new Set([...GERMAN_COMMON.filter((w) => !['der', 'die', 'dem', 'den', 'am', 'an'].includes(w)), 'dort', 'komme', 'kommen', 'wohnen']);
const GERMAN_NOT_A_LANGUAGE = new Set([...GERMAN_COMMON.filter((w) => w !== 'und' && w !== 'oder'), 'bisschen', 'etwas', 'kein', 'keine', 'spreche', 'sprichst', 'sprechen', 'wenig', 'viel']);

// Spoken German numbers for {age}: "fünfundzwanzig", "einundzwanzig", also typed with ae/oe/ue/ss.
const GERMAN_UNITS: Record<string, number> = { ein: 1, eins: 1, zwei: 2, zwo: 2, drei: 3, vier: 4, fuenf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9 };
const GERMAN_NUMBER_WORDS: Record<string, number> = {
  null: 0, eins: 1, zwei: 2, zwo: 2, drei: 3, vier: 4, fuenf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10,
  elf: 11, zwoelf: 12, dreizehn: 13, vierzehn: 14, fuenfzehn: 15, sechzehn: 16, siebzehn: 17, achtzehn: 18, neunzehn: 19,
  zwanzig: 20, dreissig: 30, vierzig: 40, fuenfzig: 50, sechzig: 60, siebzig: 70, achtzig: 80, neunzig: 90,
  hundert: 100, einhundert: 100,
};
const GERMAN_TENS: Record<string, number> = { zwanzig: 20, dreissig: 30, vierzig: 40, fuenfzig: 50, sechzig: 60, siebzig: 70, achtzig: 80, neunzig: 90 };

/** A German number word 0–100 ("fünfundzwanzig"), folded to ae/oe/ue/ss spelling first. */
function readGermanNumber(word: string): number | null {
  const w = foldGerman(word);
  if (w in GERMAN_NUMBER_WORDS) return GERMAN_NUMBER_WORDS[w] as number;
  const compound = /^(.+)und(.+)$/.exec(w);
  if (!compound) return null;
  const units = GERMAN_UNITS[compound[1] as string];
  const tens = GERMAN_TENS[compound[2] as string];
  return units !== undefined && tens !== undefined && compound[1] !== 'eins' ? tens + units : null;
}

/** An age in digits or as one German number word ("25", "fünfundzwanzig"). */
function readGermanAge(span: Word[]): number | null {
  const first = span[0];
  if (span.length !== 1 || !first) return null;
  if (/^\d{1,3}$/.test(first.norm)) return ageInRange(Number(first.norm));
  const n = readGermanNumber(first.norm);
  return n === null ? null : ageInRange(n);
}

// "null eins sieben sechs …"; "zwo" is the usual spoken form of 2 on the phone.
const GERMAN_SPOKEN_DIGITS: Record<string, string> = {
  null: '0', eins: '1', zwei: '2', zwo: '2', drei: '3', vier: '4', fünf: '5', fuenf: '5', sechs: '6', sieben: '7', acht: '8', neun: '9',
};

// "lena ät beispiel punkt de"; recognisers write the at sign as "at", "ät" or "ett".
const GERMAN_SPOKEN_EMAIL_WORDS: Record<string, string> = {
  at: '@', ät: '@', aet: '@', ett: '@', punkt: '.', bindestrich: '-', minus: '-', strich: '-', unterstrich: '_',
};

const GERMAN: LanguageRules = {
  contractions: GERMAN_CONTRACTIONS,
  notAName: GERMAN_NOT_A_NAME,
  notAPlace: GERMAN_NOT_A_PLACE,
  placeArticles: new Set(['der', 'die', 'dem', 'den']),
  placeLinks: new Set(['am', 'an', 'der', 'da', 'de', 'del', 'do', 'und']),
  notALanguage: GERMAN_NOT_A_LANGUAGE,
  languageLinks: new Set(['und', 'oder']),
  readAge: readGermanAge,
  spokenDigits: GERMAN_SPOKEN_DIGITS,
  spokenEmailWords: GERMAN_SPOKEN_EMAIL_WORDS,
  fold: foldGerman,
  samples: { name: 'Lena', place: 'Berlin', language: 'Deutsch', age: '25', phone: '0176 123 4567', email: 'lena@example.de' },
  altSamples: { name: 'Jonas', place: 'Wien', language: 'Englisch', age: '18', phone: '030 1234', email: 'jonas@example.de' },
};

const RULES: Record<ContentLanguage, LanguageRules> = { en: ENGLISH, de: GERMAN };

function rulesFor(options: MatchOptions): LanguageRules {
  return RULES[options.language ?? 'en'];
}

/** Slot sample values for a language (the validator fills slots with these). */
export function slotSamples(language: ContentLanguage = 'en'): { samples: Record<SlotName, string>; alt: Record<SlotName, string> } {
  return { samples: RULES[language].samples, alt: RULES[language].altSamples };
}

// ---------------------------------------------------------------------------------------------

interface Word {
  norm: string;
  raw: string;
}

const PUNCTUATION = /[,!?;:"“”«»„…()[\]{}]/g; // full stops are handled per word, see toWords

function toWords(text: string, rules: LanguageRules, expandContractions: boolean): Word[] {
  const words: Word[] = [];
  const cleaned = text.normalize('NFC').replace(/[’‘`]/g, "'").replace(PUNCTUATION, ' ');
  for (const token of cleaned.split(/\s+/)) {
    // Strip dots and apostrophes at the edges ("Maya." → "Maya") but keep them inside a word,
    // so "maya@example.com" and "U.S." stay in one piece.
    const raw = token.replace(/^[.']+|[.']+$/g, '');
    if (!raw) continue;
    const norm = raw.toLowerCase();
    const expanded = expandContractions ? rules.contractions[norm] : undefined;
    if (expanded) {
      for (const part of expanded.split(' ')) words.push({ norm: part, raw });
    } else {
      words.push({ norm, raw });
    }
  }
  return words;
}

/** Normalised form of a learner answer, as the matcher sees it. */
export function normalizeAnswer(text: string, options: MatchOptions = {}): string {
  return toWords(text, rulesFor(options), !options.contractionSensitive)
    .map((w) => w.norm)
    .join(' ');
}

export function parsePattern(source: string, options: MatchOptions = {}): PatternNode[] {
  const expand = !options.contractionSensitive;
  const rules = rulesFor(options);
  let i = 0;

  const expect = (ch: string): void => {
    if (source.charAt(i) !== ch) throw new PatternSyntaxError(`Missing "${ch}"`, source);
    i++;
  };

  const parseSeq = (stopChars: string): PatternNode[] => {
    const nodes: PatternNode[] = [];
    let text = '';
    const flush = (): void => {
      for (const w of toWords(text, rules, expand)) nodes.push({ kind: 'word', value: w.norm });
      text = '';
    };

    while (i < source.length) {
      const ch = source.charAt(i);
      if (stopChars.includes(ch)) break;
      if (ch === '(') {
        flush();
        i++;
        nodes.push(parseAlt());
      } else if (ch === '[') {
        flush();
        i++;
        const body = parseSeq(']');
        expect(']');
        if (!body.length) throw new PatternSyntaxError('Empty optional part "[]"', source);
        nodes.push({ kind: 'opt', body });
      } else if (ch === '{') {
        flush();
        const end = source.indexOf('}', i);
        if (end < 0) throw new PatternSyntaxError('Missing "}"', source);
        const name = source.slice(i + 1, end);
        if (!(SLOT_NAMES as readonly string[]).includes(name)) {
          throw new PatternSyntaxError(`Unknown slot "{${name}}" (allowed: ${SLOT_NAMES.map((s) => `{${s}}`).join(', ')})`, source);
        }
        nodes.push({ kind: 'slot', name: name as SlotName });
        i = end + 1;
      } else if (ch === ')' || ch === ']' || ch === '|' || ch === '}') {
        throw new PatternSyntaxError(`Unexpected "${ch}" at position ${i}`, source);
      } else {
        text += ch;
        i++;
      }
    }
    flush();
    return nodes;
  };

  const parseAlt = (): PatternNode => {
    const options: PatternNode[][] = [];
    for (;;) {
      const option = parseSeq('|)');
      if (!option.length) throw new PatternSyntaxError('Empty alternative', source);
      options.push(option);
      const ch = source.charAt(i);
      i++;
      if (ch === ')') break;
      if (ch !== '|') throw new PatternSyntaxError('Missing ")"', source);
    }
    if (options.length < 2) {
      throw new PatternSyntaxError('"(...)" needs at least two alternatives; use "[...]" for an optional part', source);
    }
    return { kind: 'alt', options };
  };

  const nodes = parseSeq('');
  if (!nodes.length) throw new PatternSyntaxError('Pattern is empty', source);
  return nodes;
}

const isLetterWord = (w: Word): boolean => /^\p{L}[\p{L}'.-]*$/u.test(w.norm);

/** 1–4 place words after an optional leading article, not ending in a linking word. */
function isPlace(span: Word[], rules: LanguageRules): boolean {
  const body = span[0] && rules.placeArticles.has(span[0].norm) ? span.slice(1) : span;
  const last = body[body.length - 1];
  if (!last || body.length > 4 || rules.placeLinks.has(last.norm)) return false;
  return body.every((w) => isLetterWord(w) && !rules.placeArticles.has(w.norm) && !rules.notAPlace.has(w.norm)) || isLinkedPlace(body, rules);
}

/** A place with a linking article inside ("Halle an der Saale"); never starts or ends with a link. */
function isLinkedPlace(body: Word[], rules: LanguageRules): boolean {
  const first = body[0];
  const last = body[body.length - 1];
  if (!first || !last || rules.placeLinks.has(first.norm) || rules.placeLinks.has(last.norm)) return false;
  return body.every((w) => isLetterWord(w) && (rules.placeLinks.has(w.norm) || !(rules.notAPlace.has(w.norm) || rules.placeArticles.has(w.norm))));
}

/** 1–4 language words; linking words only between languages. */
function isLanguage(span: Word[], rules: LanguageRules): boolean {
  const first = span[0];
  const last = span[span.length - 1];
  if (!first || !last || span.length > 4 || rules.languageLinks.has(first.norm) || rules.languageLinks.has(last.norm)) return false;
  return span.every((w) => isLetterWord(w) && !rules.notALanguage.has(w.norm));
}

// A phone token: digits, optionally hyphen-grouped, with "+" allowed on the first one.
const PHONE_TOKEN = /^\+?\d[\d-]*$/;

/** The digits one token stands for ("082", "0100-123", "oh", "oh-eight-two"), or null. */
function phoneTokenDigits(norm: string, rules: LanguageRules): string | null {
  if (PHONE_TOKEN.test(norm)) return norm.replace(/\D/g, '');
  const spoken = norm.split('-').map((part) => rules.spokenDigits[part]);
  return spoken.every((d) => d !== undefined) ? spoken.join('') : null;
}

/** The digits of a phone number span, or null when it isn't one (6–15 digits; needn't be real). */
function readPhone(span: Word[], rules: LanguageRules): string | null {
  if (span.slice(1).some((w) => w.norm.startsWith('+'))) return null;
  let digits = '';
  for (const word of span) {
    const part = phoneTokenDigits(word.norm, rules);
    if (part === null) return null;
    digits += part;
  }
  return digits.length >= 6 && digits.length <= 15 ? digits : null;
}

/**
 * A typed number is kept as written; a spoken one becomes digits in threes ("082 316 750"),
 * so a character can say it back and the audio check, which only allows digits, accepts it.
 */
function capturePhone(span: Word[], rules: LanguageRules): string {
  if (span.every((w) => PHONE_TOKEN.test(w.norm))) return span.map((w) => w.raw).join(' ');
  return (readPhone(span, rules) as string).replace(/(\d{3})(?=\d)/g, '$1 ');
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// A piece of an address between those spoken symbols.
const EMAIL_CHUNK = /^[\p{L}\d][\p{L}\d._%+-]*$/u;

/**
 * The email a span states, written normally, or null when it isn't one. A spoken address must
 * alternate piece/symbol/piece ("maya at example dot com") with exactly one "at", so ordinary
 * words around an address are never glued into one ("my email address maya@example.com").
 */
function readEmail(span: Word[], rules: LanguageRules): string | null {
  const only = span[0];
  if (span.length === 1) return only && EMAIL.test(only.raw) ? only.raw : null;
  let expectChunk = true;
  let ats = 0;
  let written = '';
  for (const word of span) {
    const symbol = rules.spokenEmailWords[word.norm];
    if (expectChunk) {
      if (symbol || !EMAIL_CHUNK.test(word.norm) || word.raw.includes('@')) return null;
      written += word.raw;
    } else {
      if (!symbol) return null;
      if (symbol === '@') ats++;
      written += symbol;
    }
    expectChunk = !expectChunk;
  }
  if (expectChunk || ats !== 1) return null; // must end on a piece and say "at" exactly once
  return EMAIL.test(written) ? written : null;
}

interface SlotRule {
  maxWords: number;
  fits: (span: Word[], rules: LanguageRules) => boolean;
  capture?: (span: Word[], rules: LanguageRules) => string;
}

/** How many words each slot may take, and which spans of words fill it. */
const SLOT_RULES: Record<SlotName, SlotRule> = {
  name: { maxWords: 3, fits: (span, rules) => span.every((w) => isLetterWord(w) && !rules.notAName.has(w.norm)) },
  place: { maxWords: 5, fits: isPlace },
  language: { maxWords: 4, fits: isLanguage },
  age: { maxWords: 2, fits: (span, rules) => rules.readAge(span) !== null },
  // Up to 15 words: a number spoken digit by digit is one word per digit.
  phone: { maxWords: 15, fits: (span, rules) => readPhone(span, rules) !== null, capture: capturePhone },
  // Captured in normal email form, whatever form it was said in.
  email: { maxWords: 12, fits: (span, rules) => readEmail(span, rules) !== null, capture: (span, rules) => readEmail(span, rules) as string },
};

interface MatchState {
  slots: Slots;
  /** Words accepted only through the spelling fallback (folded pass). */
  fixes: SpellingFix[];
}

/** The pattern word written with the learner's capitalisation ("Tschuess" + "tschüss" → "Tschüss"). */
function correctCase(typed: string, correct: string): string {
  return typed.charAt(0) === typed.charAt(0).toUpperCase() && typed.charAt(0) !== typed.charAt(0).toLowerCase()
    ? correct.charAt(0).toUpperCase() + correct.slice(1)
    : correct;
}

function matchNodes(nodes: PatternNode[], words: Word[], wi: number, state: MatchState, rules: LanguageRules, fold: boolean): MatchState | null {
  const [node, ...rest] = nodes;
  if (!node) return wi === words.length ? state : null;

  if (node.kind === 'word') {
    const word = words[wi];
    if (!word) return null;
    if (word.norm === node.value) return matchNodes(rest, words, wi + 1, state, rules, fold);
    if (fold && rules.fold && rules.fold(word.norm) === rules.fold(node.value)) {
      const fixes = [...state.fixes, { typed: word.raw, correct: correctCase(word.raw, node.value) }];
      return matchNodes(rest, words, wi + 1, { ...state, fixes }, rules, fold);
    }
    return null;
  }
  if (node.kind === 'slot') {
    const rule = SLOT_RULES[node.name];
    for (let len = 1; len <= rule.maxWords && wi + len <= words.length; len++) {
      const span = words.slice(wi, wi + len);
      if (!rule.fits(span, rules)) continue; // a longer span can still fit ("Rio de" → "Rio de Janeiro")
      const value = rule.capture ? rule.capture(span, rules) : span.map((w) => w.raw).join(' ');
      const found = matchNodes(rest, words, wi + len, { ...state, slots: { ...state.slots, [node.name]: value } }, rules, fold);
      if (found) return found;
    }
    return null;
  }
  if (node.kind === 'alt') {
    for (const option of node.options) {
      const found = matchNodes([...option, ...rest], words, wi, state, rules, fold);
      if (found) return found;
    }
    return null;
  }
  return matchNodes([...node.body, ...rest], words, wi, state, rules, fold) ?? matchNodes(rest, words, wi, state, rules, fold);
}

function matchState(pattern: string, input: string, options: MatchOptions, fold: boolean): MatchState | null {
  const rules = rulesFor(options);
  const nodes = parsePattern(pattern, options);
  return matchNodes(nodes, toWords(input, rules, !options.contractionSensitive), 0, { slots: {}, fixes: [] }, rules, fold);
}

/** Slots captured when `input` matches `pattern`, or null when it doesn't. Exact spelling only. */
export function matchPattern(pattern: string, input: string, options: MatchOptions = {}): Slots | null {
  return matchState(pattern, input, options, false)?.slots ?? null;
}

/**
 * Accepted patterns win over near misses; the first match in authored order is returned. In a
 * language with a spelling fallback (German), an answer that only matches with ae/oe/ue/ss for
 * ä/ö/ü/ß still counts, and `spelling` lists the words to show in their German spelling.
 */
export function classifyAnswer(input: string, spec: AnswerSpec, options: MatchOptions = {}): AnswerResult {
  const passes = rulesFor(options).fold ? [false, true] : [false];
  for (const fold of passes) {
    for (const [index, pattern] of spec.accepted.entries()) {
      const state = matchState(pattern, input, options, fold);
      if (state) return { result: 'accepted', index, slots: state.slots, ...(state.fixes.length ? { spelling: state.fixes } : {}) };
    }
  }
  for (const fold of passes) {
    for (const [index, nearMiss] of spec.near_misses.entries()) {
      const state = matchState(nearMiss.pattern, input, options, fold);
      if (state) return { result: 'near_miss', index, feedback: nearMiss.feedback, slots: state.slots, ...(state.fixes.length ? { spelling: state.fixes } : {}) };
    }
  }
  return { result: 'no_match' };
}

/** The learner's text with fallback spellings replaced ("Tschuess!" → "Tschüss!"), for chat bubbles. */
export function withSpelling(text: string, fixes: SpellingFix[] | undefined): string {
  let out = text.normalize('NFC');
  for (const fix of fixes ?? []) out = out.replace(fix.typed, fix.correct);
  return out;
}

/** Learner-facing note for words accepted through the spelling fallback: "In German: **Tschüss**." */
export function spellingNote(fixes: SpellingFix[] | undefined): string | null {
  if (!fixes?.length) return null;
  const unique = [...new Set(fixes.map((f) => f.correct))];
  return `In German this is spelled ${unique.map((w) => `**${w}**`).join(', ')}.`;
}

/**
 * Model answers shown in feedback: bold text ending in . ! or ? ("Try: **I'm from Egypt.**").
 * A bold frame ending in an ellipsis ("Use **I'm from...**") is not an answer.
 */
export function modelAnswers(feedback: string): string[] {
  return [...feedback.matchAll(/\*\*([^*]*[^*.…][.!?])\*\*/g)].map((m) => m[1] as string);
}

/** Concrete answers a pattern accepts (slots filled from `samples`), capped at `limit`. Used by the validator. */
export function expandPattern(source: string, options: MatchOptions = {}, limit = 64, samples: Record<SlotName, string> = rulesFor(options).samples): string[] {
  const expandSeq = (seq: PatternNode[]): string[][] => {
    let acc: string[][] = [[]];
    for (const node of seq) {
      let variants: string[][];
      if (node.kind === 'word') variants = [[node.value]];
      else if (node.kind === 'slot') variants = [[samples[node.name]]];
      else if (node.kind === 'alt') variants = node.options.flatMap(expandSeq);
      else variants = [[], ...expandSeq(node.body)];
      acc = acc.flatMap((prefix) => variants.map((v) => [...prefix, ...v])).slice(0, limit);
    }
    return acc;
  };
  return expandSeq(parsePattern(source, options)).map((words) => words.join(' '));
}
