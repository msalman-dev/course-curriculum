'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { type User, type LoginCredentials, type SignupData } from '@/types';
import { api, setUnauthorizedHandler } from '@/lib/api';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
};

const errorMessage = (error: any, fallback: string) =>
  error?.response?.data?.message || error?.message || fallback;

/** Locale prefix of the current URL ('' for the default locale). */
const localePrefix = () => (window.location.pathname.match(/^\/(en)(\/|$)/) ? '/en' : '');

/**
 * The session is an httpOnly cookie set by the API on login/signup, so the client never
 * sees the token. The current user comes from GET /me.
 */
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const userRef = useRef<User | null>(null);
  userRef.current = user;

  useEffect(() => {
    // The API sets a readable `lc_session` hint next to the httpOnly token; without it the
    // visitor is signed out and there's nothing to fetch.
    if (!document.cookie.split('; ').some((c) => c.startsWith('lc_session='))) {
      setIsLoading(false);
      return;
    }
    let cancelled = false;
    api
      .getCurrentUser()
      .then((response) => {
        if (!cancelled && response.success && response.data) setUser(response.data);
      })
      .catch((error) => {
        // The session cookies point at no valid account: clear them, or the proxy keeps
        // sending this visitor to pages that need a session. (API unreachable: keep them.)
        const status = error?.response?.status;
        if (status === 401 || status === 404) void api.logout().catch(() => {});
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // A 401 while signed in means the session expired: clear the cookie, then go to login.
  useEffect(() => {
    setUnauthorizedHandler(() => {
      if (!userRef.current) return;
      setUser(null);
      const next = window.location.pathname.replace(/^\/en(?=\/|$)/, '') + window.location.search;
      void api
        .logout()
        .catch(() => {})
        .finally(() => {
          window.location.href = `${localePrefix()}/login?next=${encodeURIComponent(next)}`;
        });
    });
    return () => setUnauthorizedHandler(null);
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    try {
      const response = await api.login(credentials);
      if (!response.success || !response.data) throw new Error(response.message || 'Login failed');
      setUser(response.data.user);
    } catch (error: any) {
      throw new Error(errorMessage(error, 'Login failed'));
    }
  }, []);

  const signup = useCallback(async (data: SignupData) => {
    try {
      const response = await api.signup(data);
      if (!response.success || !response.data) throw new Error(response.message || 'Signup failed');
      setUser(response.data.user);
    } catch (error: any) {
      throw new Error(errorMessage(error, 'Signup failed'));
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.logout();
    } finally {
      setUser(null);
    }
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const response = await api.getCurrentUser();
      if (response.success && response.data) setUser(response.data);
    } catch {
      // Keep the current user; a 401 is handled by the unauthorized handler.
    }
  }, []);

  const value = useMemo<AuthContextType>(
    () => ({ user, isAuthenticated: !!user, isLoading, login, signup, logout, refreshUser }),
    [user, isLoading, login, signup, logout, refreshUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
