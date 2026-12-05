'use client';

import React from 'react';
import { Navigate, useLocation } from '@/lib/router';
import { useAuth } from '@/contexts/AuthContext';
import { PageSpinner } from '@/components/ui/Spinner';

interface ProtectedRouteProps {
  children: React.ReactNode;
  /** true: signed-in learners only. false: signed-out visitors only (login, signup). */
  requireAuth?: boolean;
}

/**
 * Client-side counterpart of the redirects in src/proxy.ts, for when the session ends
 * while a page is open.
 */
export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requireAuth = true }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const { pathname, search } = useLocation();

  if (isLoading) {
    return <PageSpinner />;
  }

  if (requireAuth && !isAuthenticated) {
    return <Navigate to={`/login?next=${encodeURIComponent(pathname + search)}`} replace />;
  }

  if (!requireAuth && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};
