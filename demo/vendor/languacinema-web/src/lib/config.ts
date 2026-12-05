/**
 * The browser reaches the API and media on the same origin: `/api/v1/*` and `/uploads/*`
 * are routed to the API server (Next rewrites in development, the reverse proxy in production).
 */
export const API_BASE_URL = '/api/v1';

/** Prefix for server-relative media paths such as `/uploads/tts/x.mp3`. Empty = same origin. */
export const SERVER_URL = process.env.NEXT_PUBLIC_MEDIA_ORIGIN ?? '';

/** Full URL for a server-relative media path; absolute URLs pass through. */
export function mediaUrl(path?: string | null): string {
  if (!path) return '';
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  return `${SERVER_URL}${path.startsWith('/') ? '' : '/'}${path}`;
}

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
