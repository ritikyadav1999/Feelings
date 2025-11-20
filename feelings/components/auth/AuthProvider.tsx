"use client";

import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";

type UserProfile = {
  name: string;
  email: string;
  bio?: string;
  joinedAt: string;
  avatarColor: string;
  stats?: {
    storiesShared: number;
    confessions: number;
    adviceGiven: number;
    savedMoments: number;
  };
};

type AuthContextValue = {
  user: UserProfile | null;
  login: (payload: Partial<UserProfile> & { email: string; name?: string }) => void;
  logout: () => void;
  isBootstrapping: boolean;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const STORAGE_KEY = "feelings-auth-user";

const palette = ["#F472B6", "#FB7185", "#F97316", "#FBBF24", "#34D399", "#38BDF8", "#A78BFA", "#F43F5E"];

const randomItem = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)];

function createProfile(payload: Partial<UserProfile> & { email: string; name?: string }): UserProfile {
  const baseName = payload.name?.trim() || payload.email.split("@")[0];
  return {
    name: baseName.charAt(0).toUpperCase() + baseName.slice(1),
    email: payload.email,
    bio: payload.bio ?? "Romantic explorer, collecting little moments and heartfelt words.",
    joinedAt: payload.joinedAt ?? new Date().toISOString(),
    avatarColor: payload.avatarColor ?? randomItem(palette),
    stats: {
      storiesShared: payload.stats?.storiesShared ?? Math.floor(Math.random() * 12) + 3,
      confessions: payload.stats?.confessions ?? Math.floor(Math.random() * 8) + 1,
      adviceGiven: payload.stats?.adviceGiven ?? Math.floor(Math.random() * 5) + 1,
      savedMoments: payload.stats?.savedMoments ?? Math.floor(Math.random() * 20) + 10,
    },
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setUser(JSON.parse(raw));
      }
    } catch (error) {
      console.warn("Failed to parse stored auth user", error);
    } finally {
      setIsBootstrapping(false);
    }
  }, []);

  const login = (payload: Partial<UserProfile> & { email: string; name?: string }) => {
    const profile = createProfile(payload);
    setUser(profile);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const value = useMemo<AuthContextValue>(() => ({ user, login, logout, isBootstrapping }), [user, isBootstrapping]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}

