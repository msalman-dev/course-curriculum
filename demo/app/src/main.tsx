import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { ExperienceProvider } from '@/contexts/ExperienceContext';
import { App } from './shell/App';
import { LocaleProvider } from './shell/locale';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LocaleProvider>
      {/* The app's sounds, haptics, confetti and display preferences (theme, motion, text size). */}
      <ExperienceProvider>
        <App />
      </ExperienceProvider>
    </LocaleProvider>
  </React.StrictMode>
);
