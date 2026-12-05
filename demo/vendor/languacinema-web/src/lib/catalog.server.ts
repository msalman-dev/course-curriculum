/**
 * What the platform offers right now, for public pages rendered on the server: the languages
 * people can learn (with their status) and the levels each one has. Revalidated every 10
 * minutes; when the API can't be reached the pages render without it.
 */
export interface CatalogLanguage {
  code: string; // lower-case ISO 639-1
  status: 'live' | 'beta' | 'coming_soon';
  levels: string[]; // level codes in order, e.g. A1, A2
}

const API_ORIGIN = process.env.API_ORIGIN ?? 'http://localhost:4000';

interface ApiLanguage {
  abbreviation: string;
  learn_status?: string | null;
}
interface ApiTree {
  language_id?: { abbreviation?: string } | string;
  level_id?: { abbreviation?: string; position?: number } | string;
}

async function get<T>(path: string): Promise<T[]> {
  const res = await fetch(`${API_ORIGIN}/api/v1${path}`, { next: { revalidate: 600 } });
  if (!res.ok) return [];
  const body = (await res.json()) as { data?: T[] };
  return body.data ?? [];
}

export async function getCatalog(): Promise<CatalogLanguage[]> {
  try {
    const [languages, trees] = await Promise.all([get<ApiLanguage>('/languages'), get<ApiTree>('/trees')]);
    const levels = new Map<string, Map<string, number>>();
    for (const t of trees) {
      const lang = typeof t.language_id === 'object' ? t.language_id.abbreviation : undefined;
      const level = typeof t.level_id === 'object' ? t.level_id : undefined;
      if (!lang || !level?.abbreviation) continue;
      const key = lang.toLowerCase();
      if (!levels.has(key)) levels.set(key, new Map());
      levels.get(key)!.set(level.abbreviation, level.position ?? 0);
    }
    const order = { live: 0, beta: 1, coming_soon: 2 } as const;
    return languages
      .filter((l): l is ApiLanguage & { learn_status: CatalogLanguage['status'] } => l.learn_status === 'live' || l.learn_status === 'beta' || l.learn_status === 'coming_soon')
      .map((l) => {
        const code = l.abbreviation.toLowerCase();
        const lv = [...(levels.get(code) ?? new Map<string, number>()).entries()].sort((a, b) => a[1] - b[1]).map(([c]) => c);
        return { code, status: l.learn_status, levels: lv };
      })
      .sort((a, b) => order[a.status] - order[b.status]);
  } catch {
    return [];
  }
}
