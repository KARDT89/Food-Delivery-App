import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type AuthContextType = {
  isAuthenticated: boolean;
  hasOnboarded: boolean;
  user: { name: string; email: string; avatar: string } | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  completeOnboarding: () => Promise<void>;
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_KEY = '@foodapp_auth';
const ONBOARD_KEY = '@foodapp_onboarded';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const [user, setUser] = useState<AuthContextType['user']>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [authData, onboarded] = await Promise.all([
          AsyncStorage.getItem(AUTH_KEY),
          AsyncStorage.getItem(ONBOARD_KEY),
        ]);
        if (authData) {
          const parsed = JSON.parse(authData);
          setIsAuthenticated(true);
          setUser(parsed.user);
        }
        if (onboarded === 'true') {
          setHasOnboarded(true);
        }
      } catch (e) {
        // silently fail
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock auth — any non-empty creds work
    if (!email.trim() || !password.trim()) return false;
    const userData = {
      name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
      email,
      avatar: email.charAt(0).toUpperCase(),
    };
    await AsyncStorage.setItem(AUTH_KEY, JSON.stringify({ user: userData }));
    setUser(userData);
    setIsAuthenticated(true);
    return true;
  };

  const logout = async () => {
    await AsyncStorage.removeItem(AUTH_KEY);
    setIsAuthenticated(false);
    setUser(null);
  };

  const completeOnboarding = async () => {
    await AsyncStorage.setItem(ONBOARD_KEY, 'true');
    setHasOnboarded(true);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, hasOnboarded, user, login, logout, completeOnboarding, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
