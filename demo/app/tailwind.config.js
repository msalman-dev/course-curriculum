import path from 'node:path';
// The app's own Tailwind theme (colours, dark mode, animations), so shared classes look identical.
// From the pinned app snapshot (demo/tools/pin_app_web.sh); keep in step with WEB in vite.config.ts.
import appConfig from '../vendor/languacinema-web/tailwind.config.mjs';

const WEB = path.resolve(process.env.LANGUACINEMA_WEB ?? new URL('../vendor/languacinema-web', import.meta.url).pathname);

/** @type {import('tailwindcss').Config} */
export default {
  ...appConfig,
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
    `${WEB}/src/components/course-player/**/*.{ts,tsx}`,
    `${WEB}/src/components/feedback/**/*.{ts,tsx}`,
    `${WEB}/src/components/ui/**/*.{ts,tsx}`,
    `${WEB}/src/contexts/**/*.{ts,tsx}`,
  ],
};
