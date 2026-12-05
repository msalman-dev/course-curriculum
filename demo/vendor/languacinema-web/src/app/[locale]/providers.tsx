'use client';

import { useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from '@/contexts/AuthContext';
import { ExperienceProvider } from '@/contexts/ExperienceContext';
import { LanguagePreferencesProvider } from '@/contexts/LanguagePreferencesContext';
import { RewardsProvider } from '@/contexts/RewardsContext';
import { ToastProvider } from '@/contexts/ToastContext';
import { ToastContainer } from '@/components/common/Toast';
import { queryClientOptions } from '@/lib/queryClient';

export function Providers({ children }: { children: ReactNode }) {
  // One client per browser session (a module-level client would be shared across server requests).
  const [queryClient] = useState(() => new QueryClient(queryClientOptions));
  return (
    <QueryClientProvider client={queryClient}>
      <ExperienceProvider>
        <AuthProvider>
          <LanguagePreferencesProvider>
            <ToastProvider>
              <RewardsProvider>{children}</RewardsProvider>
              {/* Renders every success and error message the app shows (not mounted since the Next.js port). */}
              <ToastContainer />
            </ToastProvider>
          </LanguagePreferencesProvider>
        </AuthProvider>
      </ExperienceProvider>
    </QueryClientProvider>
  );
}
