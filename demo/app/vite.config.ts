import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// The preview renders the REAL LanguaCinema course-player components, imported straight from the
// app's web source (read-only). Only three things are swapped for local shims:
//   next-intl        → src/shims/next-intl.tsx (same hooks, messages bundled from the app)
//   LessonAudio      → src/shims/LessonAudio.tsx (browser voice or pre-generated clips, no API)
//   @/lib/api        → src/shims/api.ts (never reached by the player; guards against network code)
//   course-player/ui → src/shims/course-ui.tsx (the app's file, with a RichText that also takes the
//                      proposed localized nodes; 'course-player-ui-original' is the real file)

const here = path.dirname(fileURLToPath(import.meta.url));
// The app's web source: the pinned snapshot in demo/vendor/languacinema-web (demo/tools/pin_app_web.sh)
// when present, because the live app replaced this course player with its learning engine (Nov 2026).
const PINNED = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../vendor/languacinema-web');
export const WEB = path.resolve(process.env.LANGUACINEMA_WEB ?? (fs.existsSync(PINNED) ? PINNED : '/home/mahmoud/Documents/In-Progress/LanguaCinema/web'));
const local = (p: string) => path.resolve(here, p);

// @languacinema/learning/<subpath> → the shared package's source in the snapshot, from its own exports map.
const LEARNING = path.join(WEB, 'packages/learning');
const learningAliases = fs.existsSync(path.join(LEARNING, 'package.json'))
  ? Object.entries(JSON.parse(fs.readFileSync(path.join(LEARNING, 'package.json'), 'utf8')).exports as Record<string, string | { default?: string }>)
      .filter(([sub]) => sub !== './package.json')
      .map(([sub, target]) => ({
        find: new RegExp(`^@languacinema/learning${sub === '.' ? '' : sub.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`),
        replacement: path.join(LEARNING, typeof target === 'string' ? target : (target.default ?? '')),
      }))
  : [];
const mod = (name: string) => path.resolve(here, 'node_modules', name);

/** Redirects every import of course-player/LessonAudio (relative or aliased) to the shim. */
const lessonAudioShim = (): Plugin => ({
  name: 'lessonaudio-shim',
  enforce: 'pre',
  resolveId(source, importer) {
    if (!/(^|\/)LessonAudio$/.test(source)) return null;
    const fromApp = source.startsWith(WEB) || (importer && importer.startsWith(WEB));
    return fromApp ? local('src/shims/LessonAudio.tsx') : null;
  },
});

/** Routes the app's imports of course-player/ui to the shim (which re-exports the real file). */
const UI_FILE = path.join(WEB, 'src/components/course-player/ui.tsx');
const UI_SHIM = local('src/shims/course-ui.tsx');
const courseUiShim = (): Plugin => ({
  name: 'course-ui-shim',
  enforce: 'pre',
  async resolveId(source, importer, options) {
    if (source === 'course-player-ui-original') return UI_FILE;
    if (!importer || importer === UI_SHIM || !/(^|\/)ui(\.tsx)?$/.test(source)) return null;
    const resolved = await this.resolve(source, importer, { ...options, skipSelf: true });
    return resolved?.id === UI_FILE ? UI_SHIM : null;
  },
});

export default defineConfig({
  root: here,
  base: './',
  plugins: [lessonAudioShim(), courseUiShim(), react(), viteSingleFile()],
  resolve: {
    alias: [
      ...learningAliases,
      { find: /^next-intl$/, replacement: local('src/shims/next-intl.tsx') },
      { find: /^@\/lib\/api$/, replacement: local('src/shims/api.ts') },
      { find: /^@\/components\/course-player\/LessonAudio$/, replacement: local('src/shims/LessonAudio.tsx') },
      { find: /^@\/(.*)$/, replacement: `${WEB}/src/$1` },
      // One copy of each runtime library, even for files that live in the app repo.
      { find: /^react$/, replacement: mod('react') },
      { find: /^react\/(.*)$/, replacement: `${mod('react')}/$1` },
      { find: /^react-dom$/, replacement: mod('react-dom') },
      { find: /^react-dom\/(.*)$/, replacement: `${mod('react-dom')}/$1` },
      { find: /^lucide-react$/, replacement: mod('lucide-react') },
      { find: /^clsx$/, replacement: mod('clsx') },
      { find: /^tailwind-merge$/, replacement: mod('tailwind-merge') },
      { find: /^class-variance-authority$/, replacement: mod('class-variance-authority') },
    ],
    dedupe: ['react', 'react-dom', 'lucide-react', 'clsx', 'tailwind-merge'],
  },
  define: { 'import.meta.env.LANGUACINEMA_WEB': JSON.stringify(WEB) },
  server: { fs: { allow: [here, WEB, path.resolve(here, '../..')] } },
  build: {
    outDir: local('dist'),
    emptyOutDir: true,
    chunkSizeWarningLimit: 20000,
    assetsInlineLimit: 100_000_000,
  },
  logLevel: 'warn',
});
