import path from 'node:path';
// The app's own Tailwind theme (colours, dark mode, animations), so shared classes look identical.
// Static path: keep it in step with LANGUACINEMA_WEB in vite.config.ts if the app moves.
import appConfig from '../../../In-Progress/LanguaCinema/web/tailwind.config.mjs';

const WEB = path.resolve(process.env.LANGUACINEMA_WEB ?? '/home/mahmoud/Documents/In-Progress/LanguaCinema/web');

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
