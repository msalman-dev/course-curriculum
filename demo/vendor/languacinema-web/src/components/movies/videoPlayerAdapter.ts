import { api } from '@/lib/api';
import { SERVER_URL } from '@/lib/config';

// Imperative player interface shared by the movie study pages. It mirrors the
// subset of the YouTube IFrame player API those pages rely on, so the study
// pages can drive an HTML5 <video> element with identical call sites.
export interface ClipPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  getCurrentTime: () => number;
  getPlayerState: () => number;
  setPlaybackRate: (rate: number) => void;
  destroy: () => void;
}

// YouTube PlayerState numeric equivalents used by the study pages.
export const CLIP_PLAYER_STATE = { PLAYING: 1, PAUSED: 2, ENDED: 0 } as const;

/**
 * Wrap a native media element in the ClipPlayer (YT-compatible) interface.
 * Takes HTMLMediaElement, so it drives an <audio> element (novel chapter
 * narration) exactly as it does a <video> one.
 */
export const createVideoClipPlayer = (video: HTMLMediaElement): ClipPlayer => ({
  playVideo: () => { void video.play().catch(() => { /* ignore autoplay rejection */ }); },
  pauseVideo: () => video.pause(),
  seekTo: (seconds: number) => { try { video.currentTime = seconds; } catch { /* not ready */ } },
  mute: () => { video.muted = true; },
  unMute: () => { video.muted = false; },
  isMuted: () => video.muted,
  getCurrentTime: () => video.currentTime || 0,
  getPlayerState: () => (video.paused ? CLIP_PLAYER_STATE.PAUSED : CLIP_PLAYER_STATE.PLAYING),
  setPlaybackRate: (rate: number) => { video.playbackRate = rate; },
  destroy: () => { /* nothing to tear down for a native element */ },
});

const serverBase = () => SERVER_URL;
const fullUrl = (u?: string | null): string => {
  if (!u) return '';
  return u.startsWith('http') ? u : `${serverBase()}${u}`;
};

/**
 * Resolve a playable video URL for a movie: movie → media_id → media.url,
 * prefixed with the server base. Returns null when no media is available.
 */
export const resolveMovieVideoUrl = async (movieId: string): Promise<string | null> => {
  try {
    const res = await api.getMovieById(movieId);
    const media = res.success ? (res.data?.media_id as unknown as string | { _id: string; url?: string | null } | null) : null;
    if (!media) return null;
    // The movie comes with its file populated; its `url` is set when the file is public.
    if (typeof media === 'object' && media.url) return fullUrl(media.url);
    const mediaId = typeof media === 'string' ? media : media._id;
    const access = await api.getMediaAccess(mediaId);
    if (access.success && access.data?.url) return fullUrl(access.data.url);
  } catch (err) {
    console.error('Error resolving movie video URL:', err);
  }
  return null;
};
