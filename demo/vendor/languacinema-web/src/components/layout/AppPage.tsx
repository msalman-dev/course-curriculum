'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { PageSpinner } from '@/components/ui/Spinner';
import { ProtectedRoute } from './ProtectedRoute';

type Guard = 'auth' | 'guest' | 'public';


/**
 * Wraps an interactive learner page: renders on the client only (the views fetch data in
 * the browser and use browser APIs while rendering) and applies the page's auth guard.
 */
export function AppPage({ guard = 'public', children }: { guard?: Guard; children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <PageSpinner />;
  if (guard === 'public') return <>{children}</>;
  return <ProtectedRoute requireAuth={guard === 'auth'}>{children}</ProtectedRoute>;
}
