import { api } from '@/lib/api';

// One synthesised practice line at a time across the lesson: a new line stops the previous one.
let current: HTMLAudioElement | null = null;

/** Play a TTS file served by the API (characters' practice lines only). */
export function playLessonAudio(url: string): void {
  playLessonSequence([url]);
}

/** Play several lines one after another (a reply, then the next question); a new call interrupts. */
export function playLessonSequence(urls: string[]): void {
  current?.pause();
  const [first, ...rest] = urls;
  if (!first) return;
  const audio = new Audio(api.getFullAudioUrl(first));
  current = audio;
  audio.onended = () => { if (current === audio) playLessonSequence(rest); };
  // Autoplay can be blocked until the learner interacts; the replay buttons are the fallback.
  void audio.play().catch(() => undefined);
}
