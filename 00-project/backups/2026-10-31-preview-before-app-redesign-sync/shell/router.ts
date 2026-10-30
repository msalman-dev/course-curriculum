import { useEffect, useState } from 'react';

// Hash routes, so the single-file preview works from file://.
//   #/                 course page            #/level/B1        course page at a level
//   #/chapter/B1-C04   course page at a chapter   #/B1-C04-L02   lesson player
//   #/fixture/<name>   smoke-test fixture lessons (not linked from the course)
export type Route =
  | { page: 'course'; level?: string; chapter?: string }
  | { page: 'lesson'; lessonId: string }
  | { page: 'fixture'; name: string };

export function parseHash(hash: string): Route {
  const h = decodeURIComponent(hash.replace(/^#\/?/, ''));
  if (/^(A1|A2|B1|B2|C1)-C\d{2}-L\d{2}$/.test(h)) return { page: 'lesson', lessonId: h };
  const [kind, value] = h.split('/');
  if (kind === 'level' && value) return { page: 'course', level: value };
  if (kind === 'chapter' && value) return { page: 'course', chapter: value, level: value.slice(0, 2) };
  if (/^(A1|A2|B1|B2|C1)-C\d{2}$/.test(h)) return { page: 'course', chapter: h, level: h.slice(0, 2) };
  if (kind === 'fixture' && value) return { page: 'fixture', name: value };
  return { page: 'course' };
}

export const go = (path: string) => {
  window.location.hash = path;
};

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
