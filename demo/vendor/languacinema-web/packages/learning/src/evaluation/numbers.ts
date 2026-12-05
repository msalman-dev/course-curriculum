// Digits = number words, for engine-generated prompts and speech only (§8.2, §8.4). Authored content
// keeps literal numbers (§8.5a). Numbers 0–9999 are written out; longer digit runs stay digits.
import type { ContentLanguage } from '../shared/contentLanguage';

const EN_ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const EN_TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const DE_ONES = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const DE_TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];

function en(n: number): string {
  if (n < 20) return EN_ONES[n]!;
  if (n < 100) return EN_TENS[Math.floor(n / 10)]! + (n % 10 ? ` ${EN_ONES[n % 10]}` : '');
  if (n < 1000) return `${EN_ONES[Math.floor(n / 100)]} hundred${n % 100 ? ` ${en(n % 100)}` : ''}`;
  return `${en(Math.floor(n / 1000))} thousand${n % 1000 ? ` ${en(n % 1000)}` : ''}`;
}

function de(n: number): string {
  if (n === 1) return 'eins';
  if (n < 20) return DE_ONES[n]!;
  if (n < 100) return (n % 10 ? `${n % 10 === 1 ? 'ein' : DE_ONES[n % 10]}und` : '') + DE_TENS[Math.floor(n / 10)]!;
  const unit = (k: number) => (k === 1 ? 'ein' : de(k));
  if (n < 1000) return `${unit(Math.floor(n / 100))}hundert${n % 100 ? de(n % 100) : ''}`;
  return `${unit(Math.floor(n / 1000))}tausend${n % 1000 ? de(n % 1000) : ''}`;
}

export function numberWords(n: number, language: ContentLanguage): string {
  return language === 'de' ? de(n) : en(n);
}

/** Replaces digit runs (0–9999) with words: "3 cats" → "three cats", "21" → "einundzwanzig". */
export function digitsToWords(text: string, language: ContentLanguage): string {
  return text.replace(/\d+/g, (d) => (d.length <= 4 && !(d.length > 1 && d.startsWith('0')) ? numberWords(Number(d), language) : d));
}
