'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { useAuth } from '@/contexts/AuthContext';
import { Header } from './Header';
import { Footer } from './Footer';
import { BottomNav } from './BottomNav';
import { SectionNav } from './SectionNav';

/** Header, section bar, page, footer; for learners on small screens also the tab bar (the root's bottom padding keeps the page clear of it). */
export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const t = useTranslations('nav');
  const { isAuthenticated } = useAuth();
  return (
    <div className={isAuthenticated ? 'flex min-h-screen flex-col pb-20 lg:pb-0' : 'flex min-h-screen flex-col'}>
      <a
        href="#main"
        className="sr-only z-[70] rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:start-4 focus:top-3"
      >
        {t('skipToContent')}
      </a>
      <Header />
      <SectionNav />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer compact={isAuthenticated} />
      {isAuthenticated && <BottomNav />}
    </div>
  );
};
