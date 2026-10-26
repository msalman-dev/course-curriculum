// The preview has no server. The player path never calls the API (audio goes through the
// LessonAudio shim, see vite.config.ts); this stub makes any accidental call fail loudly instead
// of reaching the network. The two typed members mirror what the app's LessonAudio.tsx uses, so
// the app source still type-checks against the stub.
const unavailable = (): never => {
  throw new Error('The curriculum preview has no API server.');
};

interface PreviewApi {
  getLessonScreenAudio: (screenDocId: string, audio: unknown, slow: boolean) => Promise<{ success: boolean; data?: { audioUrl: string } }>;
  getFullAudioUrl: (url: string) => string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [name: string]: (...args: any[]) => any;
}

export const api: PreviewApi = new Proxy({} as PreviewApi, { get: () => unavailable });
export default api;
