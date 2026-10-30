/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useCallback, useContext, useMemo } from 'react';

// Minimal stand-in for next-intl, enough for the course-player components: the same hooks
// (useTranslations, useFormatter, useLocale) over the app's own message files. Supports
// {name} values, {count, plural, …} / {x, select, …} and t.rich() tags (<code>…</code>).

type Messages = Record<string, unknown>;
type Values = Record<string, unknown>;
type RichValues = Record<string, string | number | ((chunks: React.ReactNode) => React.ReactNode)>;

interface IntlValue {
  locale: string;
  messages: Messages;
}

const IntlContext = createContext<IntlValue>({ locale: 'en', messages: {} });

export const IntlProvider: React.FC<React.PropsWithChildren<IntlValue>> = ({ locale, messages, children }) => {
  const value = useMemo(() => ({ locale, messages }), [locale, messages]);
  return <IntlContext.Provider value={value}>{children}</IntlContext.Provider>;
};

// Some app code uses the next-intl client provider name.
export const NextIntlClientProvider = IntlProvider;

const lookup = (messages: Messages, path: string): unknown =>
  path.split('.').reduce<unknown>((node, key) => (node && typeof node === 'object' ? (node as Messages)[key] : undefined), messages);

/** Splits "a {b} c" into literal text and top-level {…} groups. */
function topLevelGroups(text: string): { literal: boolean; text: string }[] {
  const out: { literal: boolean; text: string }[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '{') {
      if (depth === 0) {
        if (i > start) out.push({ literal: true, text: text.slice(start, i) });
        start = i + 1;
      }
      depth++;
    } else if (c === '}') {
      depth--;
      if (depth === 0) {
        out.push({ literal: false, text: text.slice(start, i) });
        start = i + 1;
      }
    }
  }
  if (start < text.length) out.push({ literal: true, text: text.slice(start) });
  return out;
}

/** Parses "one {# replay} other {# replays}" into { one: '# replay', other: '# replays' }. */
function branches(body: string): Record<string, string> {
  const out: Record<string, string> = {};
  const re = /\s*(=?[\w-]+)\s*\{/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(body))) {
    let depth = 1;
    let i = re.lastIndex;
    for (; i < body.length && depth; i++) {
      if (body[i] === '{') depth++;
      else if (body[i] === '}') depth--;
    }
    out[m[1] as string] = body.slice(re.lastIndex, i - 1);
    re.lastIndex = i;
  }
  return out;
}

function formatMessage(text: string, values: Values, locale: string, count?: number): string {
  return topLevelGroups(text)
    .map((part) => {
      if (part.literal) return count === undefined ? part.text : part.text.replace(/#/g, String(count));
      const [name, kind, ...rest] = part.text.split(',');
      const key = (name ?? '').trim();
      const value = values[key];
      if (!kind) return value === undefined ? `{${key}}` : String(value);
      const options = branches(rest.join(','));
      if (kind.trim() === 'plural') {
        const n = Number(value);
        const exact = options[`=${n}`];
        const rule = new Intl.PluralRules(locale).select(n);
        return formatMessage(exact ?? options[rule] ?? options.other ?? '', values, locale, n);
      }
      if (kind.trim() === 'select') return formatMessage(options[String(value)] ?? options.other ?? '', values, locale, count);
      return String(value ?? '');
    })
    .join('');
}

/** Turns <tag>…</tag> spans into React elements from the tag functions in `values`. */
function richParts(text: string, values: Values): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /<(\w+)>(.*?)<\/\1>/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const render = values[m[1] as string];
    out.push(typeof render === 'function' ? <React.Fragment key={key++}>{(render as (c: React.ReactNode) => React.ReactNode)(m[2])}</React.Fragment> : m[2]);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

type Translate = ((key: string, values?: Values) => string) & {
  rich: (key: string, values?: RichValues) => React.ReactNode;
  has: (key: string) => boolean;
  raw: (key: string) => unknown;
};

export function useTranslations(namespace?: string): Translate {
  const { messages, locale } = useContext(IntlContext);
  const full = useCallback((key: string) => (namespace ? `${namespace}.${key}` : key), [namespace]);
  return useMemo(() => {
    const message = (key: string): string => {
      const found = lookup(messages, full(key));
      return typeof found === 'string' ? found : full(key);
    };
    const plainValues = (values: Values = {}): Values =>
      Object.fromEntries(Object.entries(values).filter(([, v]) => typeof v !== 'function'));
    const t = ((key: string, values?: Values) => formatMessage(message(key), plainValues(values), locale)) as Translate;
    t.rich = (key, values = {}) => <>{richParts(formatMessage(message(key), plainValues(values), locale), values)}</>;
    t.has = (key) => typeof lookup(messages, full(key)) === 'string';
    t.raw = (key) => lookup(messages, full(key));
    return t;
  }, [messages, locale, full]);
}

export function useFormatter() {
  const { locale } = useContext(IntlContext);
  return useMemo(
    () => ({
      list: (items: string[], options?: { type?: 'conjunction' | 'disjunction' | 'unit' }) =>
        new Intl.ListFormat(locale, { style: 'long', type: options?.type ?? 'conjunction' }).format(items),
      number: (value: number, options?: Intl.NumberFormatOptions) => new Intl.NumberFormat(locale, options).format(value),
      dateTime: (value: Date | number, options?: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, options).format(value),
    }),
    [locale]
  );
}

export function useLocale(): string {
  return useContext(IntlContext).locale;
}
