// Exact field matching for fictional practice forms; shared by renderer and CI.
export type FormKind = 'name' | 'age' | 'phone' | 'email' | 'address';
export function formNormalize(kind: FormKind, input: string): string | null {
  const s = input.replace(/[٠-٩۰-۹]/g, c => String(c.charCodeAt(0) - (c.charCodeAt(0) >= 0x6f0 ? 0x6f0 : 0x660))).trim();
  if (!s) return null;
  if (kind === 'phone') return /^[0-9\s-]+$/.test(s) ? s.replace(/[\s-]/g, '') : null;
  if (kind === 'age') return /^[0-9]+$/.test(s) ? s : null;
  if (kind === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? s.toLowerCase() : null;
  return s.toLowerCase().replace(/,/g, ' ').replace(/\s+/g, ' ').replace(/\.$/, '').trim();
}
export function formMatches(kind: FormKind, input: string, expected: string): boolean {
  const got = formNormalize(kind, input), want = formNormalize(kind, expected);
  return got !== null && want !== null && got === want;
}
