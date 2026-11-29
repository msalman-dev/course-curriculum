/*
 * Preview-side short-answer guard (owner decision, 29 Nov 2026). Shared by the preview player
 * (demo/app/src/proposed-screens) and the answer-test runner (tools/validate_with_app.ts).
 *
 * The app's matcher expands I'm → I am and you're → you are BEFORE matching, so the incorrect bare
 * short answers "Yes, I'm." and "Yes, you're." match "Yes, I am." / "Yes, you are.". English never
 * ends an affirmative short answer with a contraction, so the preview checks the raw answer first:
 * a bare "Yes, <pronoun>'<be>" (nothing after the contraction) is rejected with targeted feedback.
 *
 *   rejected: Yes, I'm. · yes i'm · Yes, I’m! · Yes, you're. · Yeah, you’re · Yes, I'm. And you?
 *   kept:     Yes, I am. · Yes, you are. · No, I'm not. · Yes, I'm a student. · Yes, I'm Mia.
 *
 * Complete sentences with contractions are never touched. Speech: a recogniser may write "yes I'm"
 * or "yes I am" for the same sound; the guard only sees the written transcript, so a spoken full form
 * transcribed as a contraction would be rejected too, and the reverse can't be detected.
 * The app's own matcher is unchanged; a production guard is in the app backlog (ENGINE_IMPROVEMENTS 9f).
 */
const FULL: Record<string, string> = { "i'm": 'I am', "you're": 'you are', "we're": 'we are', "they're": 'they are', "he's": 'he is', "she's": 'she is', "it's": 'it is' };
// "Yes, I'm" ending the answer, or ending its first sentence ("Yes, I'm. And you?", "Yes, I'm, and
// you?"); never "Yes, I'm Mia." or "Yes, I'm a student." (a complement follows the contraction).
const BARE = /^\s*(yes|yeah)\s*[,.]?\s*(i'm|you're|we're|they're|he's|she's|it's)\s*(?:[.!?;]+.*|,?\s+and\b.*|,\s*)?$/i;

/** The correct full short answer when `input` is a bare contracted affirmative short answer, else null. */
export function shortAnswerGuard(input: string): { full: string } | null {
  const text = String(input).normalize('NFC').replace(/[’‘`´]/g, "'");
  const m = text.match(BARE);
  if (!m) return null;
  return { full: `Yes, ${FULL[m[2].toLowerCase()]}.` };
}
