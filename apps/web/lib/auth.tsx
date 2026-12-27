'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  apiFetch,
  clearToken,
  getToken,
  registerUnauthorizedHandler,
  setToken,
} from './api';
import type { AuthMe, Role } from './types';

interface AuthContextValue {
  user: AuthMe | null;
  loading: boolean;
  login: (phone: string, password: string) => Promise<void>;
  register: (input: {
    fullName: string;
    phone: string;
    email?: string;
    password: string;
  }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function roleHomePath(role: Role): string {
  switch (role) {
    case 'PATIENT':
      return '/patient';
    case 'STAFF':
      return '/staff';
    case 'ADMIN':
      return '/admin';
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<AuthMe | null>(null);
  const [loading, setLoading] = useState(true);

  const handleUnauthorized = useCallback(() => {
    clearToken();
    setUser(null);
    router.replace('/login');
  }, [router]);

  useEffect(() => {
    registerUnauthorizedHandler(handleUnauthorized);
  }, [handleUnauthorized]);

  useEffect(() => {
    let cancelled = false;
    const token = getToken();
    if (!token) {
      Promise.resolve().then(() => {
        if (!cancelled) {
          setUser(null);
          setLoading(false);
        }
      });
      return () => {
        cancelled = true;
      };
    }
    apiFetch<AuthMe>('/auth/me')
      .then((me) => {
        if (!cancelled) setUser(me);
      })
      .catch(() => {
        clearToken();
        if (!cancelled) setUser(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(
    async (phone: string, password: string) => {
      const { accessToken } = await apiFetch<{ accessToken: string }>('/auth/login', {
        method: 'POST',
        auth: false,
        body: JSON.stringify({ phone, password }),
      });
      setToken(accessToken);
      const me = await apiFetch<AuthMe>('/auth/me');
      setUser(me);
      router.push(roleHomePath(me.role));
    },
    [router],
  );

  const register = useCallback(
    async (input: { fullName: string; phone: string; email?: string; password: string }) => {
      const payload = {
        fullName: input.fullName,
        phone: input.phone,
        password: input.password,
        ...(input.email?.trim() ? { email: input.email.trim() } : {}),
      };
      const { accessToken } = await apiFetch<{ accessToken: string }>('/auth/register', {
        method: 'POST',
        auth: false,
        body: JSON.stringify(payload),
      });
      setToken(accessToken);
      const me = await apiFetch<AuthMe>('/auth/me');
      setUser(me);
      router.push(roleHomePath(me.role));
    },
    [router],
  );

  const logout = useCallback(() => {
    clearToken();
    setUser(null);
    router.push('/login');
  }, [router]);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
